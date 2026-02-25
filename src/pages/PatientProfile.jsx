import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { User, Phone, Mail, Calendar, History, ClipboardList, Save } from 'lucide-react';

const PatientProfile = () => {
    const { id } = useParams();
    const [patient, setPatient] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [notes, setNotes] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (id) fetchPatientData();
    }, [id]);

    const fetchPatientData = async () => {
        setLoading(true);
        // Fetch patient info
        let { data: userData } = await supabase.from('users').select('*').eq('id', id).maybeSingle();

        if (!userData) {
            const { data: walkInData } = await supabase.from('walk_ins').select('*').eq('id', id).maybeSingle();
            if (walkInData) userData = { ...walkInData, role: 'Walk-In' };
        }

        if (userData) setPatient(userData);

        // Fetch visit history
        const { data: historyData } = await supabase
            .from('appointments')
            .select('*')
            .or(`patient_id.eq.${id},walk_in_id.eq.${id}`)
            .order('date', { ascending: false });

        if (historyData) {
            setHistory(historyData);
            // Pre-fill notes with the most recent appointment if it's today
            const today = new Date().toLocaleDateString('en-CA');
            const todayApt = historyData.find(a => a.date === today);
            if (todayApt) setNotes(todayApt.notes || '');
        }
        setLoading(false);
    };

    const handleSaveNotes = async () => {
        setSaving(true);
        const today = new Date().toLocaleDateString('en-CA');
        const todayApt = history.find(a => a.date === today);

        if (todayApt) {
            const { error } = await supabase
                .from('appointments')
                .update({ notes })
                .eq('id', todayApt.id);
            if (!error) alert('Notes saved.');
        } else {
            alert('No appointment found for today to attach notes.');
        }
        setSaving(false);
    };

    if (loading) return <div className="p-8 text-center text-secondary">Loading patient profile...</div>;
    if (!patient) return <div className="p-8 text-center text-error">Patient not found.</div>;

    return (
        <div className="grid grid-3 gap-6">
            {/* Left: Patient Info */}
            <div className="card col-span-1">
                <div className="flex flex-col items-center m-b-8">
                    <div className="p-6 rounded-full bg-primary-50 text-primary-500 m-b-4">
                        <User size={48} />
                    </div>
                    <h2 className="text-xl font-bold">{patient.name}</h2>
                    <span className="badge badge-priority m-t-2">{patient.role.toUpperCase()}</span>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3 text-secondary">
                        <Phone size={18} />
                        <span>{patient.phone || 'No phone'}</span>
                    </div>
                    <div className="flex items-center gap-3 text-secondary">
                        <Mail size={18} />
                        <span>{patient.email || 'No email'}</span>
                    </div>
                    <div className="flex items-center gap-3 text-secondary">
                        <Calendar size={18} />
                        <span>{patient.age ? `${patient.age} years old` : 'Age unknown'} • {patient.gender || 'Unknown gender'}</span>
                    </div>
                    <hr className="m-y-2 border-neutral-100" />
                    <div className="flex justify-between text-sm">
                        <span className="text-secondary">Total Visits</span>
                        <span className="font-bold">{history.length}</span>
                    </div>
                </div>
            </div>

            {/* Right: History & Notes */}
            <div className="col-span-2 flex flex-col gap-6">
                <div className="card">
                    <div className="flex items-center gap-2 m-b-4">
                        <ClipboardList size={20} className="text-primary-500" />
                        <h3 className="text-lg font-bold">Consultation Notes (Today)</h3>
                    </div>
                    <textarea
                        className="input w-full"
                        rows="6"
                        placeholder="Add medical notes, observations, or prescriptions..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        style={{ resize: 'none' }}
                    ></textarea>
                    <button
                        className="btn btn-primary m-t-4 flex items-center gap-2"
                        onClick={handleSaveNotes}
                        disabled={saving}
                    >
                        <Save size={18} />
                        {saving ? 'Saving...' : 'Save Notes'}
                    </button>
                </div>

                <div className="card">
                    <div className="flex items-center gap-2 m-b-4">
                        <History size={20} className="text-primary-500" />
                        <h3 className="text-lg font-bold">Visit History</h3>
                    </div>
                    <div className="flex flex-col gap-3">
                        {history.length === 0 ? (
                            <p className="text-secondary text-center py-4">No previous visits.</p>
                        ) : (
                            history.map(apt => (
                                <div key={apt.id} className="p-4 rounded-lg border hover:bg-neutral-50">
                                    <div className="flex justify-between items-center m-b-2">
                                        <span className="font-bold text-dark">{new Date(apt.date).toLocaleDateString()}</span>
                                        <span className={`badge badge-${apt.status}`}>{apt.status}</span>
                                    </div>
                                    <p className="text-sm text-secondary line-clamp-2">{apt.notes || 'No notes for this visit.'}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientProfile;
