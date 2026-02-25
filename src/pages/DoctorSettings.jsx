import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Save, Clock, Users, Power } from 'lucide-react';

const DoctorSettings = () => {
    const [settings, setSettings] = useState({
        start_time: '09:00',
        end_time: '17:00',
        slot_duration: 15,
        max_patients: 50,
        is_available: true
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        const { data, error } = await supabase.from('doctor_settings').select('*').single();
        if (data) {
            // Remove seconds from time strings for input compatibility
            setSettings({
                ...data,
                start_time: data.start_time.slice(0, 5),
                end_time: data.end_time.slice(0, 5)
            });
        }
        setLoading(false);
    };

    const handleSave = async () => {
        setSaving(true);
        const { error } = await supabase
            .from('doctor_settings')
            .upsert({ ...settings, updated_at: new Date() });

        if (!error) alert('Settings updated successfully.');
        else alert(error.message);
        setSaving(false);
    };

    if (loading) return <div className="p-8 text-center">Loading settings...</div>;

    return (
        <div className="card max-w-2xl mx-auto">
            <div className="flex justify-between items-center m-b-8">
                <h2 className="text-xl font-bold">Manage Doctor Schedule</h2>
                <button
                    onClick={() => setSettings({ ...settings, is_available: !settings.is_available })}
                    className={`btn ${settings.is_available ? 'btn-success' : 'btn-error'} flex items-center gap-2`}
                >
                    <Power size={18} />
                    {settings.is_available ? 'Available' : 'Unavailable'}
                </button>
            </div>

            <div className="grid grid-2 gap-6 m-b-8">
                <div>
                    <label className="text-label m-b-2 block flex items-center gap-2"><Clock size={16} /> Start Time</label>
                    <input
                        type="time"
                        className="input"
                        value={settings.start_time}
                        onChange={(e) => setSettings({ ...settings, start_time: e.target.value })}
                    />
                </div>
                <div>
                    <label className="text-label m-b-2 block flex items-center gap-2"><Clock size={16} /> End Time</label>
                    <input
                        type="time"
                        className="input"
                        value={settings.end_time}
                        onChange={(e) => setSettings({ ...settings, end_time: e.target.value })}
                    />
                </div>
                <div>
                    <label className="text-label m-b-2 block flex items-center gap-2"><Clock size={16} /> Slot Duration (min)</label>
                    <input
                        type="number"
                        className="input"
                        value={settings.slot_duration}
                        onChange={(e) => setSettings({ ...settings, slot_duration: parseInt(e.target.value) })}
                    />
                </div>
                <div>
                    <label className="text-label m-b-2 block flex items-center gap-2"><Users size={16} /> Max Patients/Day</label>
                    <input
                        type="number"
                        className="input"
                        value={settings.max_patients}
                        onChange={(e) => setSettings({ ...settings, max_patients: parseInt(e.target.value) })}
                    />
                </div>
            </div>

            <button
                className="btn btn-primary w-full flex items-center justify-center gap-2"
                onClick={handleSave}
                disabled={saving}
            >
                <Save size={18} />
                {saving ? 'Saving...' : 'Save Settings'}
            </button>
        </div>
    );
};

export default DoctorSettings;
