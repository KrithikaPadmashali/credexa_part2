import { Link } from 'react-router-dom';
import { DollarSign, Users, FileText, Info } from 'lucide-react';

const sampleMetrics = {
  totalRevenue: 42000000,
  avgFD: 325000,
  totalInterestPaid: 5200000,
  activeCustomers: 1248
};

const activities = [
  { type: 'USER_CREATED', message: 'User account created', time: '29/10/2025, 13:45 pm' },
  { type: 'FD_CREATED', message: 'Fixed Deposit created', time: '29/10/2025, 13:20 pm' },
  { type: 'FD_CREATED', message: 'Fixed Deposit created', time: '29/10/2025, 13:03 pm' },
  { type: 'USER_CREATED', message: 'User account created', time: '29/10/2025, 12:59 pm' },
  { type: 'FD_CREATED', message: 'Fixed Deposit created', time: '29/10/2025, 12:48 pm' },
  { type: 'FD_CREATED', message: 'Fixed Deposit created', time: '29/10/2025, 12:40 pm' },
  { type: 'USER_CREATED', message: 'User account created', time: '29/10/2025, 12:20 pm' },
  { type: 'FD_CREATED', message: 'Fixed Deposit created', time: '29/10/2025, 12:05 pm' },
  { type: 'FD_CREATED', message: 'Fixed Deposit created', time: '29/10/2025, 11:55 am' },
  { type: 'USER_CREATED', message: 'User account created', time: '29/10/2025, 11:45 am' },
];

export default function DashboardHome() {
  const { totalRevenue, avgFD, totalInterestPaid, activeCustomers } = sampleMetrics;

  return (
    <div className="dashboard-home">
      <style>{`
        .dashboard-home { max-width: 1400px; margin: 0 auto; }
        .quick-actions { display:flex; gap:1rem; margin-bottom:1.5rem; flex-wrap:wrap }
        .action-card { background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); padding:1rem 1.25rem; border-radius:10px; display:flex; gap:0.75rem; align-items:center; color:#e6eef9; text-decoration:none; border:1px solid rgba(124,58,237,0.06); }
        .action-card:hover { box-shadow:0 12px 30px rgba(96, 22, 106, 0.46); transform:translateY(-4px); }
        .metrics-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:1rem; margin-bottom:2rem }
        .metric { padding:1rem; border-radius:8px; background: linear-gradient(180deg, rgba(105, 35, 195, 0.72), rgba(255,255,255,0.01)); border:1px solid rgba(124,58,237,0.06); }
        .metric .label { color:#bfcfe6; font-weight:600; font-size:0.85rem }
        .metric .value { color:#fff; font-size:1.25rem; font-weight:800 }
        .metric:active, .action-card:active, .product-card:active, .stat-card:active { box-shadow: 0 8px 30px rgba(187, 79, 220, 0.28) !important; border-color: rgba(159, 79, 220, 0.6) !important; transform: translateY(-2px) !important; }

        /* Recent Activity */
        .recent-activity { background: rgba(54, 15, 105, 0.72); border-radius:10px; padding:1rem; }
        .recent-activity h4 { color:#fff; margin-bottom:1rem; }
        .activity-item { display:flex; align-items:center; background: rgba(255,255,255,0.05); border-radius:8px; padding:0.75rem 1rem; margin-bottom:0.5rem; transition: all 0.2s ease-in-out; }
        .activity-item:hover { background: rgba(160, 12, 234, 0.21); }
        .activity-icon { margin-right:1rem; color:#38bdf8; background: rgba(160, 12, 234, 0.21); border-radius:50%; padding:0.4rem; }
        .activity-content { flex:1; }
        .activity-title { font-weight:600; color:#e2e8f0; font-size:0.9rem; }
        .activity-subtitle { color:#94a3b8; font-size:0.8rem; }
      `}</style>

      {/* Quick Actions */}
      <div className="quick-actions">
        <Link to="/admin/products" className="action-card">
          <DollarSign />
          <div>
            <div style={{fontWeight:700}}>Products</div>
            <div style={{fontSize:12,color:'#bfcfe6'}}>Create or manage FD products</div>
          </div>
        </Link>

        <Link to="/admin/customers" className="action-card">
          <Users />
          <div>
            <div style={{fontWeight:700}}>Add Customer</div>
            <div style={{fontSize:12,color:'#bfcfe6'}}>Create or invite a new customer</div>
          </div>
        </Link>

        <Link to="/admin/reports" className="action-card">
          <FileText />
          <div>
            <div style={{fontWeight:700}}>Reports</div>
            <div style={{fontSize:12,color:'#bfcfe6'}}>Generate and export reports</div>
          </div>
        </Link>
      </div>

      {/* Metrics Section */}
      <div className="metrics-grid">
        <div className="metric">
          <div className="label">Total Revenue</div>
          <div className="value">₹{(totalRevenue/1000000).toFixed(2)}M</div>
        </div>
        <div className="metric">
          <div className="label">Average FD Account Value</div>
          <div className="value">₹{(avgFD/100000).toFixed(2)}L</div>
        </div>
        <div className="metric">
          <div className="label">Total Interest Paid</div>
          <div className="value">₹{(totalInterestPaid/100000).toFixed(2)}L</div>
        </div>
        <div className="metric">
          <div className="label">Active Customers</div>
          <div className="value">{activeCustomers.toLocaleString()}</div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="recent-activity">
        <h4>Recent Activity</h4>
        {activities.map((a, index) => (
          <div key={index} className="activity-item">
            <div className="activity-icon"><Info size={18} /></div>
            <div className="activity-content">
              <div className="activity-title">{a.type} — {a.message}</div>
              <div className="activity-subtitle">{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
