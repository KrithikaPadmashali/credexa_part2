import React from 'react';
import { TrendingUp, Wallet, Clock, PieChart, ArrowUpRight, Calendar } from 'lucide-react';

export default function CustomerHome() {
  return (
    <div className="customer-home">
      <style>{`
        .customer-home {
          width: 100%;
        }

        .welcome-section {
          margin-bottom: 2rem;
        }

        .welcome-title {
          font-size: 2rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .welcome-subtitle {
          color: rgba(230,238,249,0.7);
          font-size: 1rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(79, 195, 220, 0.2);
          border-radius: 16px;
          padding: 1.5rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #7C3AED, #4FC3DC);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .stat-card:hover::before {
          opacity: 1;
        }

        .stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 16px rgba(79, 195, 220, 0.3);
          border-color: rgba(79, 195, 220, 0.6);
          background: rgba(79, 195, 220, 0.08);
        }

        .stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(79, 195, 220, 0.2));
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .stat-value {
          font-size: 1.8rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 0.25rem;
        }

        .stat-label {
          color: rgba(230,238,249,0.7);
          font-size: 0.9rem;
        }

        .quick-actions {
          margin-bottom: 2rem;
        }

        .section-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #fff;
          margin-bottom: 1.5rem;
        }

        .actions-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .action-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(79, 195, 220, 0.2);
          border-radius: 16px;
          padding: 2rem;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: center;
        }

        .action-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(79, 195, 220, 0.3);
          border-color: rgba(79, 195, 220, 0.6);
          background: rgba(79, 195, 220, 0.08);
        }

        .action-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 1rem;
          border-radius: 16px;
          background: linear-gradient(135deg, #7C3AED, #4FC3DC);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .action-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .action-description {
          color: rgba(230,238,249,0.7);
          font-size: 0.9rem;
        }

        .recent-activity {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(79, 195, 220, 0.2);
          border-radius: 16px;
          padding: 2rem;
        }

        .activity-item {
          padding: 1rem;
          border-bottom: 1px solid rgba(79, 195, 220, 0.1);
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .activity-item:last-child {
          border-bottom: none;
        }

        .activity-icon-wrapper {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: rgba(79, 195, 220, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .activity-details {
          flex: 1;
        }

        .activity-title {
          color: #fff;
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        .activity-time {
          color: rgba(230,238,249,0.6);
          font-size: 0.85rem;
        }

        .empty-state {
          text-align: center;
          padding: 3rem;
          color: rgba(230,238,249,0.6);
        }

        @media (max-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .actions-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .actions-grid {
            grid-template-columns: 1fr;
          }
          
          .welcome-title {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <div className="welcome-section">
        <h1 className="welcome-title">Welcome back! 👋</h1>
        <p className="welcome-subtitle">Manage your fixed deposits and grow your wealth</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <PieChart size={24} color="#4FC3DC" />
          </div>
          <div className="stat-value">0</div>
          <div className="stat-label">Total FDs</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <TrendingUp size={24} color="#7C3AED" />
          </div>
          <div className="stat-value">0</div>
          <div className="stat-label">Active FDs</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Wallet size={24} color="#4FC3DC" />
          </div>
          <div className="stat-value">₹0</div>
          <div className="stat-label">Total Investment</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Clock size={24} color="#7C3AED" />
          </div>
          <div className="stat-value">0</div>
          <div className="stat-label">Matured FDs</div>
        </div>
      </div>

      <div className="quick-actions">
        <h2 className="section-title">Quick Actions</h2>
        <div className="actions-grid">
          <div className="action-card">
            <div className="action-icon">
              <ArrowUpRight size={28} color="#fff" />
            </div>
            <div className="action-title">Open New FD</div>
            <div className="action-description">Start a new fixed deposit investment</div>
          </div>

          <div className="action-card">
            <div className="action-icon">
              <Calendar size={28} color="#fff" />
            </div>
            <div className="action-title">View Products</div>
            <div className="action-description">Explore available FD schemes</div>
          </div>

          <div className="action-card">
            <div className="action-icon">
              <TrendingUp size={28} color="#fff" />
            </div>
            <div className="action-title">Calculate Returns</div>
            <div className="action-description">Use our FD calculator</div>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <h2 className="section-title">Recent Activity</h2>
        <div className="empty-state">
          <p>No recent activity to display</p>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Your account activity will appear here</p>
        </div>
      </div>
    </div>
  );
}