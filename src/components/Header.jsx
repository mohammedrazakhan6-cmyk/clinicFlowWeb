import React from 'react';
import { User, Bell } from 'lucide-react';

const Header = ({ session }) => {
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <header
            style={{
                height: '72px',
                background: 'white',
                borderBottom: '1px solid var(--border)',
                padding: '0 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                position: 'sticky',
                top: 0,
                zIndex: 50
            }}
        >
            <div>
                <h1 style={{ fontSize: '18px', fontWeight: '600' }}>Admin Dashboard</h1>
                <p style={{ fontSize: '13px', color: 'var(--neutral-500)' }}>{today}</p>
            </div>

            <div className="flex items-center gap-4">
                <button className="btn btn-outline p-2" style={{ borderRadius: '50%', color: 'var(--neutral-500)' }}>
                    <Bell size={20} />
                </button>
                <div className="flex items-center gap-2 p-2 bg-neutral-50 rounded-lg border" style={{ background: 'var(--neutral-50)', border: '1px solid var(--border)', borderRadius: '12px' }}>
                    <div
                        style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            background: 'var(--primary-100)',
                            color: 'var(--primary-500)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <User size={18} />
                    </div>
                    <div className="flex flex-col" style={{ lineHeight: 1.2 }}>
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>Admin</span>
                        <span style={{ fontSize: '12px', color: 'var(--neutral-500)' }}>{session.user.email}</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
