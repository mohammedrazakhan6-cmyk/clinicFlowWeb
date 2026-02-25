import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const WalkInModal = ({ isOpen, onClose, onConfirm, nextSlot, slots = [] }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [selectedSlot, setSelectedSlot] = useState(nextSlot || '');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen && nextSlot) {
            setSelectedSlot(nextSlot);
        }
    }, [isOpen, nextSlot]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedSlot) return alert("Please select a time slot.");

        setLoading(true);
        await onConfirm({
            name,
            phone,
            age: parseInt(age),
            gender,
            time: selectedSlot
        });
        setLoading(false);
        onClose();
        setName('');
        setPhone('');
        setAge('');
        setGender('');
    };

    const availableSlots = slots.filter(s => !s.appointment && !s.isDisabled && !s.isPast);

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div className="card w-full max-w-md p-6" style={{ position: 'relative', animation: 'fadeIn 0.3s ease-out' }}>
                <button onClick={onClose} style={{ position: 'absolute', top: '16px', right: '16px', border: 'none', background: 'transparent', cursor: 'pointer' }}>
                    <X size={20} className="text-secondary" />
                </button>

                <h2 className="m-b-1 text-xl font-bold">Register Walk-In</h2>
                <p className="m-b-6 text-sm text-secondary">Assign a patient to an available time slot.</p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-2 gap-4">
                        <div>
                            <label className="text-xs font-bold text-secondary uppercase m-b-2 block">Full Name</label>
                            <input type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. John Doe" required />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-secondary uppercase m-b-2 block">Phone Number</label>
                            <input type="text" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" required />
                        </div>
                    </div>

                    <div className="grid grid-2 gap-4">
                        <div>
                            <label className="text-xs font-bold text-secondary uppercase m-b-2 block">Age</label>
                            <input type="number" className="input" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" required />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-secondary uppercase m-b-2 block">Gender</label>
                            <select className="input" value={gender} onChange={(e) => setGender(e.target.value)}>
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-secondary uppercase m-b-2 block">Select Time Slot</label>
                        <select
                            className="input"
                            style={{ border: '2px solid var(--primary-100)', backgroundColor: 'var(--primary-50)' }}
                            value={selectedSlot}
                            onChange={(e) => setSelectedSlot(e.target.value)}
                            required
                        >
                            <option value="">Choose a slot...</option>
                            {availableSlots.map((s) => {
                                const slotValue = `${s.date}|${s.time}`;
                                return (
                                    <option key={slotValue} value={slotValue}>
                                        {s.label} {slotValue === nextSlot ? '(Earliest)' : ''}
                                    </option>
                                );
                            })}
                        </select>
                        {!availableSlots.length && (
                            <p className="text-xs text-error-500 m-t-1">No available slots for today.</p>
                        )}
                    </div>

                    <div className="flex gap-3 m-t-2">
                        <button type="button" onClick={onClose} className="btn btn-outline flex-1">Cancel</button>
                        <button type="submit" className="btn btn-primary flex-1" disabled={loading || !selectedSlot}>
                            {loading ? 'Processing...' : 'Confirm Registration'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default WalkInModal;
