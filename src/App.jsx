import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { supabase } from './lib/supabase';
import Login from './components/Login';
import Dashboard from './pages/Dashboard';
import DoctorSettings from './pages/DoctorSettings';
import PatientProfile from './pages/PatientProfile';
import { LayoutDashboard, Settings, LogOut, ChevronRight } from 'lucide-react';

const ProtectedLayout = ({ children, user, onRegisterClick }) => {
  const navigate = useNavigate();
  const location = window.location.pathname;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <div className="flex" style={{ minHeight: '100vh', background: '#F8FAFB' }}>
      {/* Sidebar */}
      <div className="sidebar" style={{ width: '280px', display: 'flex', flexDirection: 'column', padding: '32px 24px' }}>
        <div className="flex items-center gap-3 m-b-12">
          <h1 className="text-2xl font-bold text-primary-700">ClinicFlow</h1>
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          <Link to="/" className={`sidebar-link ${location === '/' ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/settings" className={`sidebar-link ${location === '/settings' ? 'active' : ''}`}>
            <Settings size={20} />
            <span>Doctor Settings</span>
          </Link>
        </nav>

        <div className="sidebar-logout">
          <button onClick={handleLogout} className="sidebar-link text-error-500 hover:bg-error-500 hover:text-white transition-all">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1" style={{ position: 'relative', height: '100vh', overflowY: 'auto', padding: '32px' }}>
        {children}
      </div>
    </div>
  );
};

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function checkAdminStatus(userId) {
      try {
        const { data, error } = await supabase.from('users').select('role').eq('id', userId).single();
        if (error) console.error("Check admin error:", error);
        if (mounted) setIsAdmin(data?.role === 'admin');
      } catch (err) {
        console.error("Unexpected admin check error:", err);
        if (mounted) setIsAdmin(false);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    async function initializeAuth() {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) {
          console.error("Get session error:", error);
          if (mounted) setLoading(false);
          return;
        }

        if (mounted) setSession(session);
        if (session) {
          await checkAdminStatus(session.user.id);
        } else {
          if (mounted) setLoading(false);
        }
      } catch (err) {
        console.error("Unexpected init error:", err);
        if (mounted) setLoading(false);
      }
    }

    initializeAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setSession(session);
      if (session) {
        setLoading(true);
        checkAdminStatus(session.user.id);
      } else {
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={session && isAdmin ? <Navigate to="/" /> : <Login />} />
        <Route
          path="/*"
          element={
            session ? (
              isAdmin ? (
                <ProtectedLayout user={session.user}>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/settings" element={<DoctorSettings />} />
                    <Route path="/patient/:id" element={<PatientProfile />} />
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </ProtectedLayout>
              ) : (
                <div className="p-10 text-center">
                  <h1 className="text-2xl font-bold text-error">Access Denied</h1>
                  <p className="m-t-4">Only administrators can access this panel.</p>
                  <button onClick={() => supabase.auth.signOut()} className="btn btn-primary m-t-4">Back to Login</button>
                </div>
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
