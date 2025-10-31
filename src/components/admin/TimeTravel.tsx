import { useState } from 'react';
import { Calendar, Clock, Play, ArrowLeft, Info } from 'lucide-react';

export default function TimeTravel() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [simulatedDate, setSimulatedDate] = useState<string>('');
  const [currentStatus, setCurrentStatus] = useState('Current');
  
  const handleEnableTimeTravel = () => {
    setIsEnabled(true);
    setCurrentStatus('Simulated');
  };

  const handleDisableTimeTravel = () => {
    setIsEnabled(false);
    setSimulatedDate('');
    setCurrentStatus('Current');
  };

  const handleDateChange = (date: string) => {
    setSimulatedDate(date);
  };

  const quickActions = [
    { label: '+1 Day', value: 1, unit: 'days' },
    { label: '+1 Week', value: 7, unit: 'days' },
    { label: '+1 Month', value: 1, unit: 'months' }
  ];

  return (
    <div className="time-travel">
      <style>{`
        .time-travel {
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
        }

        .status-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .status-card {
                    background: linear-gradient(180deg, rgba(121, 44, 222, 0.43), rgba(255,255,255,0.01));

          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid rgba(121, 44, 222, 0.43);
        }

        .status-label {
          font-size: 0.875rem;
          color: #dadde2ff;
          margin-bottom: 0.5rem;
        }

        .status-value {
          font-size: 1.25rem;
          font-weight: 600;
          color: #86a3d2ff;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .controls-section {
       background:  rgba(120, 115, 127, 0.43);
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid rgba(193, 177, 215, 0.43);
          margin-bottom: 2rem;
        }

        .section-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: #c9ced5ff;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .controls-grid {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          align-items: end;
        }

        .date-input {
          width: 100%;
          padding: 0.75rem;
          border: none;
          border-radius: 8px;
          font-size: 0.875rem;
          color: #bcc2cdff;
        }

        .toggle-button {
          padding: 0.75rem 2rem;
          border-radius: 8px;
          border: none;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .toggle-button.enable {
          background: #6054e1ff;
          color: white;
        }

        .toggle-button.enable:hover {
          background: #3730a3;
        }

        .toggle-button.disable {
          background: #ef4444;
          color: white;
        }

        .toggle-button.disable:hover {
          background: #dc2626;
        }

        .quick-actions {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .quick-action-btn {
          padding: 0.75rem;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          color: #0d1421ff;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .quick-action-btn:hover {
          border-color: #4338ca;
          color: #4338ca;
        }

        .info-box {
                             background: linear-gradient(180deg, rgba(121, 44, 222, 0.43), rgba(255,255,255,0.01));

          border-radius: 8px;
          padding: 1rem;
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .info-box .icon {
          color: #9a93e9ff;
          flex-shrink: 0;
          margin-top: 0.125rem;
        }

        .info-content h4 {
          color: #cad1dcff;
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }

        .info-content p {
          color: #bfc7d2ff;
          font-size: 0.875rem;
          line-height: 1.5;
        }
      `}</style>

      <div className="status-grid">
        <div className="status-card">
          <div className="status-label">Current System Time</div>
          <div className="status-value">
            <Clock size={20} />
            {new Date().toLocaleString()}
          </div>
        </div>

        <div className="status-card">
          <div className="status-label">Time Travel Status</div>
          <div className="status-value" style={{ color: isEnabled ? '#059669' : '#64748b' }}>
            <Calendar size={20} />
            {currentStatus}
          </div>
        </div>

        <div className="status-card">
          <div className="status-label">Simulated Date</div>
          <div className="status-value">
            {simulatedDate || 'N/A'}
          </div>
        </div>
      </div>

      <div className="controls-section">
        <h3 className="section-title">
          <Clock size={20} />
          Time Travel Controls
        </h3>

        <div className="controls-grid">
          <input
            type="date"
            className="date-input"
            value={simulatedDate}
            onChange={(e) => handleDateChange(e.target.value)}
            disabled={!isEnabled}
          />

          {!isEnabled ? (
            <button className="toggle-button enable" onClick={handleEnableTimeTravel}>
              <Play size={18} />
              Enable Time Travel
            </button>
          ) : (
            <button className="toggle-button disable" onClick={handleDisableTimeTravel}>
              <ArrowLeft size={18} />
              Reset to Current
            </button>
          )}
        </div>

        {isEnabled && (
          <div className="quick-actions">
            {quickActions.map((action, index) => (
              <button key={index} className="quick-action-btn">
                <Play size={16} />
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="info-box">
        <Info className="icon" size={20} />
        <div className="info-content">
          <h4>About Time Travel</h4>
          <p>
            Time Travel allows you to simulate future dates for testing FD maturity, 
            interest calculations, and batch processing. When enabled, the system will 
            use the simulated date instead of the current date for all time-dependent 
            operations.
          </p>
        </div>
      </div>
    </div>
  );
}