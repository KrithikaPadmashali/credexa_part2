import { useState, useEffect } from 'react';
import { 
  BarChart2, TrendingUp, Users, DollarSign,
  Calendar, ArrowUpRight, ArrowDownRight
} from 'lucide-react';

// Sample data for charts
const monthlyData = [
  { month: 'Jan', value: 2500000 },
  { month: 'Feb', value: 3200000 },
  { month: 'Mar', value: 2800000 },
  { month: 'Apr', value: 3500000 },
  { month: 'May', value: 4200000 },
  { month: 'Jun', value: 3800000 }
];

const statusDistribution = [
  { status: 'Active', count: 65, color: '#10b981' },
  { status: 'Maturing', count: 20, color: '#f59e0b' },
  { status: 'Matured', count: 15, color: '#6366f1' }
];

const productPerformance = [
  { name: 'Fixed FD', value: 4200 },
  { name: 'Flexi FD', value: 3800 },
  { name: 'Tax Saver', value: 2900 },
  { name: 'Senior FD', value: 3500 }
];

const revenueTrend = [
  { month: 'Jan', value: 380 },
  { month: 'Feb', value: 420 },
  { month: 'Mar', value: 450 },
  { month: 'Apr', value: 520 },
  { month: 'May', value: 550 },
  { month: 'Jun', value: 590 }
];

export default function Analytics() {
  const [timeframe, setTimeframe] = useState('6M');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Calculate total values
  const totalRevenue = monthlyData.reduce((acc, curr) => acc + curr.value, 0);
  const totalFDs = statusDistribution.reduce((acc, curr) => acc + curr.count, 0);
  const averageFD = totalRevenue / totalFDs;
  const totalInterestPaid = totalRevenue * 0.075; // 7.5% interest estimate
  
  return (
    <div className="analytics-dashboard">
      <style>{`
        .analytics-dashboard {
          max-width: 1400px;
          margin: 0 auto;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        @media (max-width: 768px) {
          .metrics-grid {
            grid-template-columns: 1fr;
          }
        }

        .metric-card {
          background: linear-gradient(180deg, rgba(182, 147, 227, 0.43), rgba(255,255,255,0.01));
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid #4c3196ff;
          transition: all 0.3s;
        }

        .metric-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px -8px rgba(42, 197, 245, 0.86);
        }

        .metric-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .metric-icon {
          padding: 0.75rem;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .metric-trend {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .trend-up {
          color: #10b981;
        }

        .trend-down {
          color: #ef4444;
        }

        .metric-title {
          color: #e6e9eeff;
          font-size: 0.875rem;
          margin-bottom: 0.5rem;
        }

        .metric-value {
          font-size: 1.5rem;
          font-weight: 600;
          color: #8d949fff;
        }

        .charts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        @media (max-width: 1024px) {
          .charts-grid {
            grid-template-columns: 1fr;
          }
        }

        .chart-card {
          background: linear-gradient(180deg, rgba(121, 44, 222, 0.43), rgba(255,255,255,0.01));
          border-radius: 12px;
          padding: 3.8rem;
          border: 1px solid #40267fff;
        }

        .chart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .chart-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: #c1c3c7ff;
        }

        .timeframe-toggle {
          display: flex;
          gap: 0.5rem;
        }

        .timeframe-button {
          padding: 0.5rem 1rem;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
          background: white;
          color: #64748b;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .timeframe-button.active {
          background: #4338ca;
          color: white;
          border-color: #4338ca;
        }

        .timeframe-button:hover:not(.active) {
          border-color: #4338ca;
          color: #4338ca;
        }

        .chart-container {
          height: 300px;
          position: relative;
        }

        .bar-chart {
          display: flex;
          align-items: flex-end;
          height: 100%;
          gap: 1rem;
          padding-bottom: 2rem;
        }

        .bar-group {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
        }

        .bar {
          width: 100%;
          background: linear-gradient(180deg, #4338ca 0%, #6366f1 100%);
          border-radius: 4px 4px 0 0;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
        }

        .bar:hover {
          background: linear-gradient(180deg, #3730a3 0%, #4338ca 100%);
        }

        .bar-value {
          position: absolute;
          top: -1.5rem;
          left: 50%;
          transform: translateX(-50%);
          font-size: 0.75rem;
          color: #c7cdd4ff;
          font-weight: 500;
          white-space: nowrap;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .bar-group:hover .bar-value {
          opacity: 1;
        }

        .bar-label {
          font-size: 0.75rem;
          color: #c6cdd6ff;
          margin-top: 0.5rem;
          font-weight: 500;
        }

        .donut-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 80%;
        }

        .donut-chart {
          width: 200px;
          height: 200px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .donut-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
        }

        .donut-total {
          font-size: 1.5rem;
          font-weight: 600;
          color: #b4bac4ff;
        }

        .donut-label {
          font-size: 0.75rem;
          color: #c2c9d2ff;
          margin-top: 0.25rem;
        }

        .donut-segment {
          fill: none;
          stroke-width: 40;
          transition: stroke-width 0.3s;
          cursor: pointer;
        }

        .donut-segment:hover {
          stroke-width: 45;
        }

        .donut-legend {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 1.5rem;
          width: 100%;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.875rem;
          color: #f0f6ffff;
          padding: 0.5rem;
          border-radius: 6px;
          transition: background 0.2s;
        }

        .legend-item:hover {
          background: #5b4090bf;
        }

        .legend-color {
          width: 12px;
          height: 12px;
          border-radius: 3px;
          flex-shrink: 0;
        }

        .legend-status {
          flex: 1;
          font-weight: 500;
        }

        .legend-percentage {
          font-weight: 600;
          color: #9ea3abff;
        }

        .line-chart {
          height: 100%;
          position: relative;
          padding: 1rem;
          display: flex;
          align-items: flex-end;
        }

        .line-segment {
          width: 100%;
          height: 100%;
          position: absolute;
          top: 0;
          left: 0;
        }
      `}</style>

      {/* Top Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon" style={{ background: '#eef2ff', color: '#4338ca' }}>
              <DollarSign size={20} />
            </div>
            <div className="metric-trend trend-up">
              <ArrowUpRight size={16} />
              +12.5%
            </div>
          </div>
          <div className="metric-title">Total Revenue</div>
          <div className="metric-value">
            ₹{(totalRevenue/10000000).toFixed(1)}Cr
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon" style={{ background: '#f0fdf4', color: '#10b981' }}>
              <TrendingUp size={20} />
            </div>
            <div className="metric-trend trend-up">
              <ArrowUpRight size={16} />
              +8.2%
            </div>
          </div>
          <div className="metric-title">Average FD Value</div>
          <div className="metric-value">
            ₹{(averageFD/100000).toFixed(2)}L
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon" style={{ background: '#eff6ff', color: '#3b82f6' }}>
              <Users size={20} />
            </div>
            <div className="metric-trend trend-up">
              <ArrowUpRight size={16} />
              +5.7%
            </div>
          </div>
          <div className="metric-title">Active Customers</div>
          <div className="metric-value">{totalFDs}</div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon" style={{ background: '#fef3c7', color: '#f59e0b' }}>
              <Calendar size={20} />
            </div>
            <div className="metric-trend trend-up">
              <ArrowUpRight size={16} />
              +15.2%
            </div>
          </div>
          <div className="metric-title">Total Interest Paid</div>
          <div className="metric-value">
            ₹{(totalInterestPaid/10000000).toFixed(1)}Cr
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* Monthly FD Growth */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">Monthly FD Growth</div>
            <div className="timeframe-toggle">
              <button
                className={`timeframe-button ${timeframe === '6M' ? 'active' : ''}`}
                onClick={() => setTimeframe('6M')}
              >
                6M
              </button>
              <button
                className={`timeframe-button ${timeframe === '1Y' ? 'active' : ''}`}
                onClick={() => setTimeframe('1Y')}
              >
                1Y
              </button>
            </div>
          </div>
          
          <div className="chart-container">
            <div className="bar-chart">
              {monthlyData.map(data => (
                <div key={data.month} className="bar-group">
                  <div className="bar-value">
                    ₹{(data.value/100000).toFixed(1)}L
                  </div>
                  <div 
                    className="bar" 
                    style={{
                      height: mounted ? `${(data.value / 4500000) * 100}%` : '0%',
                      opacity: 0.8 + (data.value / 4500000) * 0.2
                    }}
                  />
                  <div className="bar-label">{data.month}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FD Status Distribution */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">FD Status Distribution</div>
          </div>
          
          <div className="chart-container">
            <div className="donut-container">
              <div className="donut-chart">
                <svg viewBox="0 0 200 200" width="200" height="200">
                  {statusDistribution.map((segment, i) => {
                    const total = statusDistribution.reduce((acc, curr) => acc + curr.count, 0);
                    const percentage = (segment.count / total) * 100;
                    const circumference = 2 * Math.PI * 80;
                    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
                    
                    const previousPercentages = statusDistribution
                      .slice(0, i)
                      .reduce((acc, curr) => acc + (curr.count / total) * 100, 0);
                    const rotation = (previousPercentages / 100) * 360 - 90;
                    
                    return (
                      <circle
                        key={segment.status}
                        className="donut-segment"
                        cx="100"
                        cy="100"
                        r="80"
                        stroke={segment.color}
                        strokeDasharray={strokeDasharray}
                        transform={`rotate(${rotation} 100 100)`}
                        style={{
                          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                          strokeDashoffset: mounted ? 0 : circumference
                        }}
                      />
                    );
                  })}
                </svg>
                <div className="donut-center">
                  <div className="donut-total">{totalFDs}</div>
                  <div className="donut-label">Total FDs</div>
                </div>
              </div>

              <div className="donut-legend">
                {statusDistribution.map(segment => {
                  const total = statusDistribution.reduce((acc, curr) => acc + curr.count, 0);
                  const percentage = ((segment.count / total) * 100).toFixed(1);
                  
                  return (
                    <div key={segment.status} className="legend-item">
                      <div 
                        className="legend-color"
                        style={{ background: segment.color }}
                      />
                      <span className="legend-status">{segment.status}</span>
                      <span className="legend-percentage">{percentage}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Product Performance */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">Product Performance Comparison</div>
          </div>
          
          <div className="chart-container">
            <div className="bar-chart">
              {productPerformance.map(product => (
                <div key={product.name} className="bar-group">
                  <div className="bar-value">₹{product.value}Cr</div>
                  <div
                    className="bar"
                    style={{
                      height: mounted ? `${(product.value / 4200) * 100}%` : '0%',
                      opacity: 0.8 + (product.value / 4200) * 0.2
                    }}
                  />
                  <div className="bar-label">{product.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue Trend */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">Revenue Trend Over Time</div>
          </div>
          
          <div className="chart-container">
            <div className="line-chart">
              <svg width="100%" height="100%">
                {revenueTrend.map((data, index, array) => {
                  if (index === array.length - 1) return null;
                  const nextPoint = array[index + 1];
                  const x1 = (index / (array.length - 1)) * 100;
                  const y1 = 100 - (data.value / 600) * 100;
                  const x2 = ((index + 1) / (array.length - 1)) * 100;
                  const y2 = 100 - (nextPoint.value / 600) * 100;
                  
                  return (
                    <line
                      key={data.month}
                      x1={`${x1}%`}
                      y1={`${y1}%`}
                      x2={`${x2}%`}
                      y2={`${y2}%`}
                      stroke="#4FC3DC"
                      strokeWidth="3"
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}