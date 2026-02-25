import React from 'react';
import { Calendar } from 'lucide-react';

const TimeSlotView = ({ slots }) => {
    return (
        <div className="card" style={{ padding: '24px', height: '400px', display: 'flex', flexDirection: 'column' }}>
            <div className="flex justify-between items-center m-b-8 shrink-0">
                <div className="flex items-center gap-2">
                    <Calendar size={20} className="text-primary-500" />
                    <h3 className="text-lg font-bold">Daily Schedule</h3>
                </div>
                <div className="flex items-center gap-2">
                    <span className="badge badge-waiting" style={{ fontSize: '10px' }}>{slots.filter(s => s.appointment).length} Booked</span>
                    <span className="text-xs font-bold text-secondary uppercase bg-neutral-50 px-2 py-1 rounded">Today</span>
                </div>
            </div>

            <div
                style={{
                    flex: 1,
                    overflowY: 'auto',
                    paddingRight: '12px'
                }}
            >
                <div className="timeline-container">
                    {slots.map((slot, index) => {
                        const isBooked = !!slot.appointment;
                        const isPast = slot.isPast;
                        const isDisabled = slot.isDisabled;

                        return (
                            <div
                                key={index}
                                className={`timeline-item ${isBooked ? 'booked' : ''} ${!isPast && !isBooked && !isDisabled ? 'current' : ''}`}
                            >
                                <span className="time-label">{slot.time}</span>

                                <div className={`slot-card ${isBooked ? 'booked' : ''} ${isPast ? 'past' : ''}`}>
                                    <div className="flex flex-col gap-1">
                                        {isBooked ? (
                                            <>
                                                <span className="font-bold text-dark">{slot.appointment.users?.name || slot.appointment.walk_ins?.name}</span>
                                                <span className="text-xs text-secondary">{slot.appointment.users?.phone || slot.appointment.walk_ins?.phone}</span>
                                            </>
                                        ) : (
                                            <span className="text-sm font-medium" style={{ color: isDisabled ? 'var(--neutral-400)' : 'var(--neutral-500)' }}>
                                                {isDisabled ? 'Doctor Unavailable' : 'Available Slot'}
                                            </span>
                                        )}
                                    </div>

                                    {isBooked && (
                                        <div className="flex items-center gap-2">
                                            <span className="badge" style={{ backgroundColor: 'var(--primary-100)', color: 'var(--primary-700)', fontSize: '10px' }}>
                                                {slot.appointment.token_number}
                                            </span>
                                        </div>
                                    )}

                                    {!isBooked && !isDisabled && !isPast && (
                                        <span className="text-xs font-bold text-primary-500 uppercase">Next Open</span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default TimeSlotView;
