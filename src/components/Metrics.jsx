import React from 'react';
import { Users, Clock, CheckCircle, UserPlus, Stethoscope } from 'lucide-react';

const MetricCard = ({ title, value, icon: Icon, color }) => (
    <div className="card flex items-center gap-4" style={{ padding: '20px' }}>
        <div
            style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: `${color}15`,
                color: color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <Icon size={24} />
        </div>
        <div>
            <p style={{ fontSize: '13px', color: 'var(--neutral-500)', fontWeight: '500' }}>{title}</p>
            <h3 style={{ fontSize: '24px', fontWeight: '700' }}>{value}</h3>
        </div>
    </div>
);

const Metrics = ({ metrics }) => {
    return (
        <div className="metrics-grid">
            <MetricCard title="Total Patients" value={metrics.totalPatients} icon={Users} color="#6366F1" />
            <MetricCard title="Waiting" value={metrics.waitingCount} icon={Clock} color="#F59E0B" />
            <MetricCard title="In Consultation" value={metrics.inConsultation} icon={Stethoscope} color="#3B82F6" />
            <MetricCard title="Completed Today" value={metrics.completedToday} icon={CheckCircle} color="#22C55E" />
            <MetricCard title="Avg Wait Time" value={`${metrics.averageWait}m`} icon={UserPlus} color="#8B5CF6" />
        </div>
    );
};

export default Metrics;
