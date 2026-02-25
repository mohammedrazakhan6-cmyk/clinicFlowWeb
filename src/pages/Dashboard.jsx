import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Metrics from '../components/Metrics';
import QueueList from '../components/QueueList';
import TimeSlotView from '../components/TimeSlotView';
import WalkInModal from '../components/WalkInModal';
import { MetricSkeleton, QueueSkeleton, SlotSkeleton } from '../components/Skeletons';
import { Plus, UserPlus } from 'lucide-react';

const Dashboard = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [appointments, setAppointments] = useState([]);
    const [doctorSettings, setDoctorSettings] = useState(null);
    const [metrics, setMetrics] = useState({ totalPatients: 0, waitingCount: 0, inConsultation: 0, completedToday: 0, averageWait: 0 });
    const [slots, setSlots] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [nextSlot, setNextSlot] = useState(null);

    useEffect(() => {
        fetchInitialData();

        // Realtime subscription
        const channel = supabase
            .channel('dashboard-realtime')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'appointments' }, () => {
                fetchAppointments();
            })
            .on('postgres_changes', { event: '*', schema: 'public', table: 'doctor_settings' }, () => {
                fetchDoctorSettings();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchInitialData = async () => {
        setLoading(true);
        await Promise.all([fetchDoctorSettings(), fetchAppointments()]);
        setLoading(false);
    };

    const fetchDoctorSettings = async () => {
        const { data, error } = await supabase.from('doctor_settings').select('*').single();
        if (!error) {
            setDoctorSettings(data);
            if (appointments.length > 0) updateDashboardData(appointments, data);
        }
    };

    const fetchAppointments = async () => {
        // Fetch for today and tomorrow
        const today = new Date();
        const localToday = today.toLocaleDateString('en-CA');
        const nextDate = new Date(today);
        nextDate.setDate(today.getDate() + 1);
        const localTomorrow = nextDate.toLocaleDateString('en-CA');

        const { data, error } = await supabase
            .from('appointments')
            .select('*, users!patient_id(name, phone), walk_ins(name, phone)')
            .in('date', [localToday, localTomorrow])
            .order('queue_order', { ascending: true });

        if (!error) {
            // Keep the main 'appointments' state just for today's dashboard
            const todayApts = data.filter(a => a.date === localToday);
            setAppointments(todayApts);

            // Pass the FULL dataset to generate multi-day slots
            updateDashboardData(data, doctorSettings);
        }
    };

    const updateDashboardData = (allApts, settings) => {
        const config = settings || { start_time: '09:00:00', end_time: '18:00:00', slot_duration: 15, max_patients: 50, is_available: true };

        const now = new Date();
        const localToday = now.toLocaleDateString('en-CA');
        const nextDate = new Date(now);
        nextDate.setDate(now.getDate() + 1);
        const localTomorrow = nextDate.toLocaleDateString('en-CA');

        // Dashboard ONLY calculates metrics for current day's live queue
        const todayApts = allApts.filter(a => a.date === localToday);

        const waiting = todayApts.filter(a => a.status === 'waiting');
        const consultation = todayApts.filter(a => a.status === 'in_consultation');
        const completed = todayApts.filter(a => a.status === 'completed');
        const priority = todayApts.filter(a => a.status === 'priority');

        let totalWaitTime = 0;
        [...waiting, ...priority].forEach(a => {
            if (a.time) {
                const parts = a.time.split(':');
                if (parts.length >= 2) {
                    const [h, m] = parts;
                    const scheduled = new Date();
                    scheduled.setHours(parseInt(h), parseInt(m), 0, 0);
                    const wait = Math.max(0, (now - scheduled) / (1000 * 60));
                    totalWaitTime += wait;
                }
            }
        });

        setMetrics({
            totalPatients: todayApts.length,
            waitingCount: waiting.length + priority.length,
            inConsultation: consultation.length,
            completedToday: completed.length,
            averageWait: (waiting.length + priority.length) > 0 ? Math.round(totalWaitTime / (waiting.length + priority.length)) : 0,
        });

        // Generate Slots for the next 24 Hours
        const generatedSlots = [];
        const [startH, startM] = config.start_time.split(':').map(Number);
        const [endH, endM] = config.end_time.split(':').map(Number);
        const totalEndMinutes = endH * 60 + endM;

        const currentH = now.getHours();
        const currentM = now.getMinutes();
        const currentTotalMinutes = currentH * 60 + currentM;

        // 1. Today's Slots
        let iterMinutes = startH * 60 + startM;
        while (iterMinutes < totalEndMinutes) {
            const h = Math.floor(iterMinutes / 60);
            const m = iterMinutes % 60;
            const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
            const apt = allApts.find(a => a.date === localToday && a.time && a.time.startsWith(timeStr));

            const isPast = (iterMinutes + 10) < currentTotalMinutes;

            generatedSlots.push({
                date: localToday,
                time: timeStr,
                appointment: apt,
                isPast: isPast,
                isDisabled: !config.is_available,
                label: `Today, ${timeStr}`
            });
            iterMinutes += (config.slot_duration || 15);
        }

        // 2. Tomorrow's Slots (Up to exactly 24 hours from now)
        let tmrwIterMinutes = startH * 60 + startM;
        const tmrwEndMinutes = Math.min(totalEndMinutes, currentTotalMinutes + (config.slot_duration || 15));

        while (tmrwIterMinutes < tmrwEndMinutes) {
            const h = Math.floor(tmrwIterMinutes / 60);
            const m = tmrwIterMinutes % 60;
            const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
            const apt = allApts.find(a => a.date === localTomorrow && a.time && a.time.startsWith(timeStr));

            generatedSlots.push({
                date: localTomorrow,
                time: timeStr,
                appointment: apt,
                isPast: false,
                isDisabled: !config.is_available,
                label: `Tomorrow, ${timeStr}`
            });
            tmrwIterMinutes += (config.slot_duration || 15);
        }

        setSlots(generatedSlots);

        const next = generatedSlots.find(s => !s.appointment && !s.isPast && !s.isDisabled && todayApts.length < config.max_patients);
        setNextSlot(next ? `${next.date}|${next.time}` : null);
    };

    const handleAction = async (type, apt) => {
        if (type === 'view') {
            navigate(`/patient/${apt.patient_id || apt.walk_in_id}`);
            return;
        }

        if (!confirm(`Are you sure you want to ${type} this appointment?`)) return;

        let updates = {};
        if (type === 'priority') {
            updates = { status: 'priority', queue_order: 1 };
        } else if (type === 'consult') {
            updates = { status: 'in_consultation' };
        } else if (type === 'complete') {
            updates = { status: 'completed' };
        } else if (type === 'cancel') {
            updates = { status: 'cancelled' };
        }

        const { error } = await supabase.from('appointments').update(updates).eq('id', apt.id);
        if (error) alert(error.message);
    };

    const handleReorder = async (apt, direction) => {
        const sorted = [...appointments].sort((a, b) => a.queue_order - b.queue_order);
        const idx = sorted.findIndex(a => a.id === apt.id);
        const swapIdx = direction === 'up' ? idx - 1 : idx + 1;

        if (swapIdx >= 0 && swapIdx < sorted.length) {
            const target = sorted[swapIdx];
            const { error } = await supabase.rpc('swap_queue_order', {
                row1_id: apt.id,
                row2_id: target.id
            });
            if (error) {
                // Fallback for demo if RPC doesn't exist yet
                await supabase.from('appointments').update({ queue_order: target.queue_order }).eq('id', apt.id);
                await supabase.from('appointments').update({ queue_order: apt.queue_order }).eq('id', target.id);
            }
        }
    };

    const handleConfirmWalkIn = async (patientData) => {
        try {
            console.log('Registering user...', patientData);

            // Get the current authenticated doctor_id to satisfy RLS!
            const { data: { session }, error: authError } = await supabase.auth.getSession();
            if (authError || !session?.user) throw new Error("Authentication error. Cannot identify clinic.");
            const doctorId = session.user.id;

            const { data: newUser, error: userError } = await supabase
                .from('walk_ins')
                .insert([{
                    name: patientData.name,
                    phone: patientData.phone,
                    age: patientData.age,
                    gender: patientData.gender,
                    doctor_id: doctorId
                }])
                .select()
                .single();

            if (userError) {
                console.error('Walk-in registration error:', userError);
                throw userError;
            }

            console.log('User registered:', newUser);

            const token = appointments.length + 1;
            const tokenStr = `T-${token.toString().padStart(2, '0')}`;

            // Expected format from modal: YYYY-MM-DD|HH:MM
            const [selectedDate, selectedTime] = patientData.time.split('|');

            const { error: aptError } = await supabase
                .from('appointments')
                .insert([{
                    walk_in_id: newUser.id,
                    doctor_id: doctorId,
                    date: selectedDate,
                    time: selectedTime,
                    status: 'waiting',
                    token: token,
                    queue_order: token
                }]);

            if (aptError) {
                console.error('Appointment registration error:', aptError);
                throw aptError;
            }

            console.log('Appointment registered successfully');
            alert('Walk-in successfully added.');
            setIsModalOpen(false);
            await fetchAppointments(); // Refresh data manually just in case realtime is slow
        } catch (err) {
            console.error('Walk-in registration caught error:', err);
            alert(err.message || "An unexpected error occurred during registration.");
        }
    };

    if (loading) {
        return (
            <div>
                <MetricSkeleton />
                <QueueSkeleton />
                <SlotSkeleton />
            </div>
        );
    }

    return (
        <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
            <div className="dashboard-header">
                <div>
                    <h2 className="text-2xl font-bold text-dark">Dashboard Overview</h2>
                    <p className="text-secondary">Real-time status of your clinic's queue today.</p>
                </div>
                <div className="flex gap-4">
                    <button className="btn btn-primary flex items-center gap-2" style={{ padding: '12px 24px' }} onClick={() => setIsModalOpen(true)}>
                        <UserPlus size={18} />
                        Register Walk-In
                    </button>
                </div>
            </div>

            <Metrics metrics={metrics} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '32px', alignItems: 'start' }}>
                <div className="flex flex-col gap-6">
                    <QueueList
                        appointments={appointments}
                        onAction={handleAction}
                        onReorder={handleReorder}
                    />
                </div>
                <TimeSlotView slots={slots} />
            </div>


            <WalkInModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleConfirmWalkIn}
                nextSlot={nextSlot}
                slots={slots}
            />
        </div>
    );
};

export default Dashboard;
