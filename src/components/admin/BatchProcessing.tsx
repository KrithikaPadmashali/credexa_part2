import { useState } from 'react';
import { RotateCcw, Download, Info } from 'lucide-react';

interface FDSummary {
  total: number;
  active: number;
  maturing: number;
  matured: number;
}

export default function BatchProcessing() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedCount, setProcessedCount] = useState(0);
  const [summary, setSummary] = useState<FDSummary>({
    total: 0,
    active: 0,
    maturing: 0,
    matured: 0
  });

  const startProcessing = () => {
    setIsProcessing(true);
    setProcessedCount(0);
    
    // Simulate processing with increasing counter
    let count = 0;
    const interval = setInterval(() => {
      count++;
      setProcessedCount(count);
      
      if (count >= 100) {
        clearInterval(interval);
        setIsProcessing(false);
        setSummary({
          total: 100,
          active: 65,
          maturing: 20,
          matured: 15
        });
      }
    }, 50);
  };

  return (
    <div className="batch-processing">
      <style>{`
        .batch-processing {
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
        }

        .status-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .status-card {
        background: linear-gradient(180deg, rgba(121, 44, 222, 0.43), rgba(255,255,255,0.01));
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid #341155ff;
        }

        .card-label {
          font-size: 0.875rem;
          color: #e6e8ecff;
          margin-bottom: 0.5rem;
        }

        .card-value {
          font-size: 2rem;
          font-weight: 600;
          color: #9ba5b6ff;
        }

        .batch-actions {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .action-card {
                 background:  rgba(120, 115, 127, 0.43);
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid rgba(120, 115, 127, 0.43);
        }

        .action-card h3 {
          font-size: 1.25rem;
          color: #cacfd7ff;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .action-description {
          font-size: 0.875rem;
          color: #a2a8b1ff;
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        .action-button {
          width: 100%;
          padding: 0.75rem;
          border-radius: 8px;
          border: none;
          background: #7935b0a2;
          color: white;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.3s;
        }

        .action-button:hover {
          background: #221331ff;
        }

        .action-button:disabled {
          background: #e2e8f0;
          cursor: not-allowed;
        }

        .action-button.secondary {
          background: #63328ca2;
        }

        .action-button.secondary:hover {
          background: #4b0e7ca2;
        }

        .processing-status {
          margin-top: 1rem;
          font-size: 0.875rem;
          color: #d9d0d0ff;
        }

        .progress-bar {
          width: 100%;
          height: 6px;
          background: #e2e8f0;
          border-radius: 3px;
          overflow: hidden;
          margin-top: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: #221331ff;
          border-radius: 3px;
          transition: width 0.3s ease;
        }

        .info-box {
        background: linear-gradient(180deg, rgba(121, 44, 222, 0.43), rgba(255,255,255,0.01));
          border-radius: 8px;
          padding: 1rem;
          margin-top: 2rem;
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .info-box .icon {
          color: #8a82dcff;
          flex-shrink: 0;
          margin-top: 0.125rem;
        }

        .info-content {
          flex: 1;
        }

        .info-content h4 {
          color: #b7bfcaff;
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }

        .info-content p {
          color: #9ba5b2ff;
          font-size: 0.875rem;
          line-height: 1.5;
        }
      `}</style>

      <div className="status-cards">
        <div className="status-card">
          <div className="card-label">Total FDs</div>
          <div className="card-value">{summary.total}</div>
        </div>
        <div className="status-card">
          <div className="card-label">Active FDs</div>
          <div className="card-value">{summary.active}</div>
        </div>
        <div className="status-card">
          <div className="card-label">Maturing FDs</div>
          <div className="card-value">{summary.maturing}</div>
        </div>
        <div className="status-card">
          <div className="card-label">Matured FDs</div>
          <div className="card-value">{summary.matured}</div>
        </div>
      </div>

      <div className="batch-actions">
        <div className="action-card">
          <h3>
            <RotateCcw size={20} />
            Process Matured FDs
          </h3>
          <p className="action-description">
            Process all FDs that have reached their maturity date. This will update their status and calculate final amounts.
          </p>
          <button 
            className="action-button"
            onClick={startProcessing}
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Run Processing'}
          </button>
          {isProcessing && (
            <>
              <div className="processing-status">
                Processing {processedCount} of 100 FDs...
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${processedCount}%` }}
                />
              </div>
            </>
          )}
        </div>

        <div className="action-card">
          <h3>
            <Download size={20} />
            Generate Summary Report
          </h3>
          <p className="action-description">
            Download a comprehensive CSV report of all FDs with their current status and calculations.
          </p>
          <button className="action-button secondary">
            Download Report
          </button>
        </div>
      </div>

      <div className="info-box">
        <Info className="icon" size={20} />
        <div className="info-content">
          <h4>About Batch Processing</h4>
          <p>
            Batch processing allows you to perform bulk operations on Fixed Deposits. 
            Use "Process Matured FDs" to automatically update the status of FDs that 
            have reached maturity date. "Generate Summary Report" to export all FD 
            data for analysis.
          </p>
        </div>
      </div>
    </div>
  );
}