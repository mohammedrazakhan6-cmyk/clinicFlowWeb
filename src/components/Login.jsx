import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { ShieldCheck, Eye, EyeOff } from 'lucide-react';
import doctorBg from '../assets/doctor-bg.png';

const Login = ({ onLoginSuccess }) => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleAuth = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isSignUp) {
                const { data, error: signUpError } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            name: name,
                            role: 'admin' // Demo purpose: auto-assign admin
                        }
                    }
                });
                if (signUpError) throw signUpError;
                alert('Signup successful! You can now log in.');
                setIsSignUp(false);
            } else {
                const { data, error: authError } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });

                if (authError) throw authError;

                // Fetch user metadata to check role
                const { data: userData, error: userError } = await supabase
                    .from('users')
                    .select('role')
                    .eq('id', data.user.id)
                    .single();

                if (userError) throw userError;

                if (userData.role !== 'admin') {
                    await supabase.auth.signOut();
                    throw new Error('Unauthorized. Only admins can access this dashboard.');
                }

                onLoginSuccess();
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            {/* Left Panel */}
            <div className="login-left">
                <div className="login-left-img" style={{ backgroundImage: `url(${doctorBg})` }}></div>
                <div className="login-left-content">
                    <div className="logo-container" style={{ color: 'white' }}>
                        <ShieldCheck size={32} />
                        <span>ClinicFlow</span>
                    </div>
                    <h1 style={{ color: 'white', fontSize: '32px', marginBottom: '16px' }}>
                        Welcome to <span style={{ fontWeight: '700' }}>ClinicFlow</span>
                        <br />
                        Hospital Management System
                    </h1>
                    <p style={{ opacity: 0.8, fontSize: '16px' }}>
                        Cloud Based Streamline Hospital Management system with centralized user friendly platform
                    </p>
                </div>
            </div>

            {/* Right Panel */}
            <div className="login-right">
                <div className="form-wrapper">
                    <div className="logo-container">
                        <ShieldCheck size={32} />
                        <span>ClinicFlow</span>
                    </div>

                    <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>
                        {isSignUp ? 'Sign Up' : 'Login'}
                    </h2>
                    <p style={{ color: 'var(--neutral-500)', marginBottom: '32px' }}>
                        {isSignUp
                            ? 'Create your admin account to get started'
                            : 'Enter your credentials to login to your account'}
                    </p>

                    <form onSubmit={handleAuth} className="flex flex-col gap-4">
                        {isSignUp && (
                            <div>
                                <label className="text-label m-b-4 block">Full Name</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                        )}
                        <div>
                            <label className="text-label m-b-4 block">Email</label>
                            <input
                                type="email"
                                className="input"
                                placeholder="example.admin@gmail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="text-label m-b-4 block">Password</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="input"
                                    placeholder="••••••••••••••••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    style={{ paddingRight: '40px' }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: 'absolute',
                                        right: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        border: 'none',
                                        background: 'transparent',
                                        cursor: 'pointer',
                                        color: 'var(--neutral-400)'
                                    }}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {!isSignUp && (
                            <div className="flex justify-end">
                                <button type="button" className="btn-text" style={{ padding: 0, fontSize: '13px', color: 'var(--primary-500)', border: 'none', background: 'transparent' }}>
                                    Forgot Password?
                                </button>
                            </div>
                        )}

                        {error && <p className="text-error" style={{ color: 'var(--error-500)', fontSize: '14px' }}>{error}</p>}

                        <button type="submit" className="btn btn-primary" disabled={loading} style={{ height: '48px', marginTop: '16px' }}>
                            {loading ? (isSignUp ? 'Creating Account...' : 'Signing In...') : (isSignUp ? 'Sign Up' : 'Sign In')}
                        </button>

                        <div className="text-center" style={{ marginTop: '24px', fontSize: '14px' }}>
                            <span style={{ color: 'var(--neutral-500)' }}>
                                {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                            </span>
                            <button
                                type="button"
                                className="btn-text"
                                onClick={() => setIsSignUp(!isSignUp)}
                                style={{ padding: 0, color: 'var(--primary-500)', fontWeight: '600', border: 'none', background: 'transparent' }}
                            >
                                {isSignUp ? 'Sign In' : 'Sign Up'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
