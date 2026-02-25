import React from 'react';
import { LayoutDashboard, LogOut, ChevronRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Sidebar = ({ navigate, currentPath }) => {
    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    ];

    return (
        <div
            style={{
                width: '240px',
                background: 'var(--secondary-100)',
                borderRight: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                height: '100vh'
            }}
        >
            <div className="p-6">
                <h2 style={{ fontSize: '20px', color: 'var(--primary-500)' }}>ClinicFlow</h2>
            </div>

            <nav style={{ flex: 1 }} className="p-4">
                {navItems.map((item) => (
                    <button
                        key={item.name}
                        onClick={() => navigate(item.path)}
                        className={`btn w-full justify-between m-b-4 ${currentPath === item.path ? 'btn-primary' : 'btn-outline border-none'}`}
                        style={{
                            padding: '12px 16px',
                            width: '100%',
                            justifyContent: 'flex-start',
                            backgroundColor: currentPath === item.path ? 'var(--primary-500)' : 'transparent',
                            color: currentPath === item.path ? 'white' : 'var(--neutral-500)'
                        }}
                    >
                        <div className="flex items-center gap-2">
                            <item.icon size={20} />
                            <span>{item.name}</span>
                        </div>
                        {currentPath === item.path && <ChevronRight size={16} />}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <button
                    onClick={handleLogout}
                    className="btn btn-outline w-full justify-start gap-2"
                    style={{ width: '100%', border: 'none', color: 'var(--error-500)' }}
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
