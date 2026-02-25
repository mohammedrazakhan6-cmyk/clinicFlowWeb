import React from 'react';

export const MetricSkeleton = () => (
    <div className="grid grid-cols-4 gap-4 m-b-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card" style={{ height: '120px' }}>
                <div className="skeleton" style={{ width: '40%', height: '14px', marginBottom: '12px' }}></div>
                <div className="skeleton" style={{ width: '60%', height: '28px' }}></div>
            </div>
        ))}
    </div>
);

export const QueueSkeleton = () => (
    <div className="card m-b-4">
        <div className="skeleton" style={{ width: '150px', height: '18px', marginBottom: '20px' }}></div>
        {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{ display: 'flex', gap: '16px', padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
                <div className="skeleton" style={{ width: '40px', height: '16px' }}></div>
                <div className="skeleton" style={{ width: '120px', height: '16px' }}></div>
                <div className="skeleton" style={{ width: '80px', height: '16px' }}></div>
                <div className="skeleton" style={{ width: '70px', height: '16px', borderRadius: '4px' }}></div>
            </div>
        ))}
    </div>
);

export const SlotSkeleton = () => (
    <div className="card">
        <div className="skeleton" style={{ width: '150px', height: '18px', marginBottom: '20px' }}></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="card" style={{ padding: '12px', height: '80px' }}>
                    <div className="skeleton" style={{ width: '30%', height: '12px', marginBottom: '8px' }}></div>
                    <div className="skeleton" style={{ width: '50%', height: '14px' }}></div>
                </div>
            ))}
        </div>
    </div>
);
