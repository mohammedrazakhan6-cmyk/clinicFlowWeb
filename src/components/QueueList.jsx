import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Check, X, User, Star, PlayCircle, MoreHorizontal } from 'lucide-react';

const StatusBadge = ({ status }) => {
    const styles = {
        waiting: { bg: 'var(--warning-50)', color: 'var(--warning-700)', label: 'Waiting' },
        priority: { bg: 'var(--error-50)', color: 'var(--error-700)', label: 'Priority' },
        in_consultation: { bg: 'var(--info-50)', color: 'var(--info-700)', label: 'Consulting' },
        completed: { bg: 'var(--success-50)', color: 'var(--success-700)', label: 'Completed' },
        cancelled: { bg: 'var(--neutral-100)', color: 'var(--neutral-600)', label: 'Cancelled' },
    };
    const style = styles[status] || styles.waiting;
    return <span className="badge" style={{ backgroundColor: style.bg, color: style.color }}>{style.label}</span>;
};

const QueueList = ({ appointments, onAction, onReorder }) => {
    const [openMenuId, setOpenMenuId] = useState(null);

    const toggleMenu = (id) => {
        setOpenMenuId(openMenuId === id ? null : id);
    };

    const handleActionClick = (action, apt) => {
        onAction(action, apt);
        setOpenMenuId(null);
    };

    const handleReorderClick = (apt, dir) => {
        onReorder(apt, dir);
        setOpenMenuId(null);
    };

    return (
        <div className="card" style={{ padding: 0, height: '400px', display: 'flex', flexDirection: 'column' }}>
            <div className="p-4 border-b flex justify-between items-center shrink-0">
                <h3 className="text-lg font-bold text-dark">Live Queue</h3>
                <span className="text-sm text-secondary">{appointments.length} Patients Today</span>
            </div>
            <div style={{ overflowY: 'auto', overflowX: 'auto', flex: 1 }}>
                <table className="w-full text-left" style={{ borderCollapse: 'collapse', minWidth: '600px' }}>
                    <thead>
                        <tr className="bg-neutral-50 border-b">
                            <th className="p-4 text-xs font-bold text-secondary uppercase">Token #</th>
                            <th className="p-4 text-xs font-bold text-secondary uppercase">Patient Name</th>
                            <th className="p-4 text-xs font-bold text-secondary uppercase">Time Slot</th>
                            <th className="p-4 text-xs font-bold text-secondary uppercase">Status</th>
                            <th className="p-4 text-xs font-bold text-secondary uppercase text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.length === 0 ? (
                            <tr><td colSpan="5" className="p-8 text-center text-secondary">No patients registered for today.</td></tr>
                        ) : (
                            appointments.map((apt, idx) => (
                                <tr key={apt.id} className="border-b last:border-0 hover:bg-neutral-50 transition-colors">
                                    <td className="p-4 font-bold text-dark">{apt.token_number || `T-${apt.token?.toString().padStart(2, '0')}`}</td>
                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-dark">{apt.users?.name || apt.walk_ins?.name || 'Unknown'}</span>
                                            <span className="text-xs text-secondary">{apt.users?.phone || apt.walk_ins?.phone || 'No phone'}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-sm font-medium text-dark">{apt.time?.slice(0, 5)}</td>
                                    <td className="p-4"><StatusBadge status={apt.status} /></td>
                                    <td className="p-4 text-right">
                                        <div className="action-dropdown" onMouseLeave={() => setOpenMenuId(null)}>
                                            <button
                                                onClick={() => toggleMenu(apt.id)}
                                                className={`btn-icon ${openMenuId === apt.id ? 'active' : ''}`}
                                            >
                                                <MoreHorizontal size={20} />
                                            </button>

                                            {openMenuId === apt.id && (
                                                <div className="action-menu">
                                                    <div className="px-3 py-2 text-xs font-bold text-secondary uppercase border-b m-b-1">Actions</div>

                                                    {/* Reordering */}
                                                    <button onClick={() => handleReorderClick(apt, 'up')} className="action-item" disabled={idx === 0}>
                                                        <ChevronUp size={18} />
                                                        <span>Move Up</span>
                                                    </button>
                                                    <button onClick={() => handleReorderClick(apt, 'down')} className="action-item" disabled={idx === appointments.length - 1}>
                                                        <ChevronDown size={18} />
                                                        <span>Move Down</span>
                                                    </button>

                                                    <div className="h-divider mx-2 my-1" style={{ height: '1px', background: 'var(--neutral-100)' }}></div>

                                                    {/* Status Transitions */}
                                                    {(apt.status === 'waiting' || apt.status === 'priority') && (
                                                        <>
                                                            <button onClick={() => handleActionClick('consult', apt)} className="action-item text-info">
                                                                <PlayCircle size={18} className="text-info-500" />
                                                                <span>Start Consultation</span>
                                                            </button>
                                                            <button onClick={() => handleActionClick('cancel', apt)} className="action-item text-error">
                                                                <X size={18} className="text-error-500" />
                                                                <span>Cancel Visit</span>
                                                            </button>
                                                        </>
                                                    )}
                                                    {apt.status === 'in_consultation' && (
                                                        <button onClick={() => handleActionClick('complete', apt)} className="action-item text-success">
                                                            <Check size={18} className="text-success-500" />
                                                            <span>Complete Visit</span>
                                                        </button>
                                                    )}

                                                    <div className="h-divider mx-2 my-1" style={{ height: '1px', background: 'var(--neutral-100)' }}></div>

                                                    <button onClick={() => handleActionClick('view', apt)} className="action-item">
                                                        <User size={18} />
                                                        <span>Patient Profile</span>
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default QueueList;
