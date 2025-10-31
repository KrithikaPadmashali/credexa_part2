import React, { useState, useEffect } from 'react';
import { TrendingUp, Calendar, Percent } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  interestRate: number;
}

const products: Product[] = [
  { id: 1, name: 'Standard Fixed Deposits', interestRate: 6.5 },
  { id: 2, name: 'Senior Citizen Fixed Deposits', interestRate: 7.5 },
  { id: 3, name: 'Tax Saver Fixed Deposit', interestRate: 7.0 },
  { id: 4, name: 'Cumulative Fixed Deposit', interestRate: 6.75 },
  { id: 5, name: 'Non-Cumulative Fixed Deposit', interestRate: 6.5 },
  { id: 6, name: 'Flexi Fixed Deposit', interestRate: 6.0 }
];

export default function FDCalculator() {
  const [principal, setPrincipal] = useState(100000);
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [category1, setCategory1] = useState('None');
  const [category2, setCategory2] = useState('None');
  const [interestType, setInterestType] = useState<'compound' | 'simple'>('compound');
  const [frequency, setFrequency] = useState('Quarterly (4x)');
  const [tenure, setTenure] = useState(5);
  const [tenureUnit, setTenureUnit] = useState('Years');

  const [maturityValue, setMaturityValue] = useState(0);
  const [interestEarned, setInterestEarned] = useState(0);
  const [apy, setApy] = useState(0);

  const categoryOptions = [
    { value: 'None', label: 'None', rate: 0 },
    { value: 'Senior Citizen', label: 'Senior Citizen - +1%', rate: 1 },
    { value: 'Employee', label: 'Employee - +1.5%', rate: 1.5 },
    { value: 'Silver', label: 'Silver - +0.5%', rate: 0.5 },
    { value: 'Gold', label: 'Gold - +1%', rate: 1 },
    { value: 'Platinum', label: 'Platinum - +1.5%', rate: 1.5 }
  ];

  const getAdditionalRate = () => {
    const categoryRates: { [key: string]: number } = {
      'None': 0,
      'Senior Citizen': 1,
      'Employee': 1.5,
      'Silver': 0.5,
      'Gold': 1,
      'Platinum': 1.5
    };
    
    const total = categoryRates[category1] + categoryRates[category2];
    return Math.min(total, 2); // Capped at 2%
  };

  const calculateReturns = () => {
    const additionalRate = getAdditionalRate();
    const rate = (selectedProduct.interestRate + additionalRate) / 100;
    let years = tenureUnit === 'Years' ? tenure : tenure / 12;
    
    let maturity = 0;
    let interest = 0;

    if (interestType === 'compound') {
      const frequencyMap: { [key: string]: number } = {
        'Quarterly (4x)': 4,
        'Half-Yearly (2x)': 2,
        'Yearly (1x)': 1,
        'Monthly (12x)': 12
      };
      const n = frequencyMap[frequency];
      maturity = principal * Math.pow(1 + rate / n, n * years);
      interest = maturity - principal;
    } else {
      interest = principal * rate * years;
      maturity = principal + interest;
    }

    setMaturityValue(maturity);
    setInterestEarned(interest);
    setApy(((maturity - principal) / principal / years) * 100);
  };

  useEffect(() => {
    calculateReturns();
  }, [principal, selectedProduct, category1, category2, interestType, frequency, tenure, tenureUnit]);

  const getYearlyData = () => {
    const data = [];
    const additionalRate = getAdditionalRate();
    const rate = (selectedProduct.interestRate + additionalRate) / 100;
    const totalYears = tenureUnit === 'Years' ? tenure : tenure / 12;
    const years = Math.ceil(totalYears);
    
    for (let i = 1; i <= years; i++) {
        const t=Math.min(i,totalYears);
      let value = 0;
      if (interestType === 'compound') {
        const frequencyMap: { [key: string]: number } = {
          'Quarterly (4x)': 4,
          'Half-Yearly (2x)': 2,
          'Yearly (1x)': 1,
          'Monthly (12x)': 12
        };
        const n = frequencyMap[frequency];
        value = principal * Math.pow(1 + rate / n, n * i);
      } else {
        value = principal + (principal * rate * i);
      }
      data.push(value);
    }
    return data;
  };

  const yearlyData = getYearlyData();
  const maxValue = Math.max(...yearlyData)*1.05;

  const getMaturityDate = () => {
    const date = new Date();
    if (tenureUnit === 'Years') {
      date.setFullYear(date.getFullYear() + tenure);
    } else {
      date.setMonth(date.getMonth() + tenure);
    }
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="fd-calculator">
      <style>{`
        .fd-calculator {
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        .calculator-section, .results-section {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .calculator-card, .result-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(79, 195, 220, 0.2);
          border-radius: 20px;
          padding: 2rem;
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          color: rgba(230, 238, 249, 0.9);
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .form-input, .form-select {
          width: 100%;
          padding: 0.875rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(79, 195, 220, 0.3);
          border-radius: 10px;
          color: #fff;
          font-size: 1rem;
          transition: all 0.3s;
        }

        .form-input:focus, .form-select:focus {
          outline: none;
          border-color: #4FC3DC;
          background: rgba(79, 195, 220, 0.1);
        }

        .form-select {
          cursor: pointer;
        }

        .form-select option:disabled {
          color: #64748b;
          background: rgba(100, 116, 139, 0.1);
        }

        .additional-rate-display {
          background: rgba(79, 195, 220, 0.1);
          border: 1px solid rgba(79, 195, 220, 0.3);
          border-radius: 10px;
          padding: 0.875rem;
          color: rgba(230, 238, 249, 0.9);
          font-size: 0.9rem;
        }

        .interest-type-toggle {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem;
          background: rgba(0, 0, 0, 0.2);
          padding: 0.25rem;
          border-radius: 12px;
        }

        .toggle-btn {
          padding: 0.75rem;
          border: none;
          background: transparent;
          color: #cbd5e1;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          font-weight: 500;
        }

        .toggle-btn.active {
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
        }

        .tenure-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .summary-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .summary-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(79, 195, 220, 0.2));
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .summary-content {
          flex: 1;
        }

        .summary-label {
          color: rgba(230, 238, 249, 0.7);
          font-size: 0.85rem;
          margin-bottom: 0.25rem;
        }

        .summary-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
        }

        .summary-value.highlight {
          background: linear-gradient(135deg, #4FC3DC 0%, #7C3AED 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .distribution-chart {
          position: relative;
          width: 200px;
          height: 200px;
          margin: 2rem auto;
        }

        .donut-chart {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }

        .chart-legend {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2rem;
        }

        .legend-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .legend-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: rgba(230, 238, 249, 0.9);
        }

        .legend-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .legend-value {
          color: #fff;
          font-weight: 600;
        }

        .growth-chart {
          margin-top: 2rem;
        }

        .chart-bars {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1rem;
          height: 250px;
          padding: 1rem 0;
          flex: 1;
        }

        .bar-wrapper {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          height: 100%;
          justify-content: flex-end;
          min-width: 40px;
        }

        .bar {
          width: 100%;
          max-width: 80px;
          background: linear-gradient(180deg, #7C3AED 0%, #4FC3DC 100%);
          border-radius: 8px 8px 0 0;
          transition: all 0.3s;
          position: relative;
          cursor: pointer;
          min-height: 5px;
        }

        .bar:hover {
          background: linear-gradient(180deg, #9333EA 0%, #22D3EE 100%);
        }

        .bar-label {
          color: rgba(230, 238, 249, 0.7);
          font-size: 0.75rem;
        }

        .y-axis-labels {
          position: relative;
          height: 250px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-right: 1rem;
          color: rgba(230, 238, 249, 0.6);
          font-size: 0.75rem;
        }

        .chart-container {
          display: flex;
          gap: 1rem;
        }
        
        .form-select, 
        .form-select option {
            color: #000; /* makes dropdown text black */
            background-color: #fff; /* white background for contrast */
        }

        @media (max-width: 1024px) {
          .fd-calculator {
            grid-template-columns: 1fr;
          }

          .summary-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="calculator-section">
        <div className="calculator-card">
          <h2 className="card-title">Calculate Your Returns</h2>

          <div className="form-group">
            <label className="form-label">Principal Amount *</label>
            <input
              type="number"
              className="form-input"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Select Product *</label>
            <select
              className="form-select"
              value={selectedProduct.id}
              onChange={(e) => {
                const product = products.find(p => p.id === Number(e.target.value));
                if (product) setSelectedProduct(product);
              }}
            >
              {products.map(product => (
                <option key={product.id} value={product.id}>
                  {product.name} - {product.interestRate}%
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Customer Category 1</label>
            <select className="form-select" value={category1} onChange={(e) => setCategory1(e.target.value)}>
              {categoryOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Customer Category 2</label>
            <select className="form-select" value={category2} onChange={(e) => setCategory2(e.target.value)}>
              {categoryOptions.map(option => (
                <option 
                  key={option.value} 
                  value={option.value}
                  disabled={option.value !== 'None' && option.value === category1}
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <div className="additional-rate-display">
              Total Additional Rate: +{getAdditionalRate().toFixed(1)}% (Capped at 2%)
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Interest Type</label>
            <div className="interest-type-toggle">
              <button
                className={`toggle-btn ${interestType === 'compound' ? 'active' : ''}`}
                onClick={() => setInterestType('compound')}
              >
                Compound Interest
              </button>
              <button
                className={`toggle-btn ${interestType === 'simple' ? 'active' : ''}`}
                onClick={() => setInterestType('simple')}
              >
                Simple Interest
              </button>
            </div>
          </div>

          {interestType === 'compound' && (
            <div className="form-group">
              <label className="form-label">Compounding Frequency</label>
              <select className="form-select" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
                <option>Quarterly (4x)</option>
                <option>Half-Yearly (2x)</option>
                <option>Yearly (1x)</option>
                <option>Monthly (12x)</option>
              </select>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Tenure *</label>
            <div className="tenure-group">
              <input
                type="number"
                className="form-input"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
              />
              <select className="form-select" value={tenureUnit} onChange={(e) => setTenureUnit(e.target.value)}>
                <option>Years</option>
                <option>Months</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="results-section">
        <div className="result-card">
          <h2 className="card-title">Maturity Summary</h2>
          
          <div className="summary-grid">
            <div className="summary-item">
              <div className="summary-icon">
                <TrendingUp size={24} color="#4FC3DC" />
              </div>
              <div className="summary-content">
                <div className="summary-label">Maturity Value (M)</div>
                <div className="summary-value">₹{maturityValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
              </div>
            </div>

            <div className="summary-item">
              <div className="summary-icon">
                <TrendingUp size={24} color="#7C3AED" />
              </div>
              <div className="summary-content">
                <div className="summary-label">Interest Earned</div>
                <div className="summary-value">₹{interestEarned.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
              </div>
            </div>

            <div className="summary-item">
              <div className="summary-icon">
                <Calendar size={24} color="#4FC3DC" />
              </div>
              <div className="summary-content">
                <div className="summary-label">Maturity Date</div>
                <div className="summary-value" style={{ fontSize: '1.2rem' }}>{getMaturityDate()}</div>
              </div>
            </div>

            <div className="summary-item">
              <div className="summary-icon">
                <Percent size={24} color="#7C3AED" />
              </div>
              <div className="summary-content">
                <div className="summary-label">Annual Percentage Yield (APY)</div>
                <div className="summary-value highlight">{apy.toFixed(2)}%</div>
              </div>
            </div>
          </div>
        </div>

        <div className="result-card">
          <h2 className="card-title">Investment Distribution</h2>
          
          <div className="distribution-chart">
            <svg className="donut-chart" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke="#4FC3DC"
                strokeWidth="40"
                strokeDasharray={`${(principal / maturityValue) * 502.65} 502.65`}
              />
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="40"
                strokeDasharray={`${(interestEarned / maturityValue) * 502.65} 502.65`}
                strokeDashoffset={`-${(principal / maturityValue) * 502.65}`}
              />
            </svg>
          </div>

          <div className="chart-legend">
            <div className="legend-item">
              <div className="legend-label">
                <span className="legend-dot" style={{ background: '#4FC3DC' }}></span>
                Principal
              </div>
              <div className="legend-value">₹{principal.toLocaleString('en-IN')}</div>
            </div>
            <div className="legend-item">
              <div className="legend-label">
                <span className="legend-dot" style={{ background: '#7C3AED' }}></span>
                Interest
              </div>
              <div className="legend-value">₹{interestEarned.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
            </div>
            <div className="legend-item" style={{ borderTop: '1px solid rgba(79, 195, 220, 0.2)', paddingTop: '1rem' }}>
              <div className="legend-label" style={{ fontWeight: 600 }}>Total</div>
              <div className="legend-value">₹{maturityValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
            </div>
          </div>
        </div>

        <div className="result-card">
          <h2 className="card-title">Year-wise Growth Projection</h2>
          
          <div className="growth-chart">
            <div className="chart-container">
                <div className="y-axis-labels">
                    {Array.from({ length: 8 }, (_, i) => {
                        const value = (maxValue / 7) * (7 - i);
                        return (
                        <div key={i}>
                            {(value / 1000).toFixed(0)}K
                        </div>
                        );
                    })}
                </div>

              <div className="chart-bars">
                {yearlyData.map((value, index) => {
                  const percentage = ((value - principal) / (maxValue - principal)) * 100;
                  return (
                    <div key={index} className="bar-wrapper">
                      <div 
                        className="bar"
                        style={{ 
                          height: `${percentage}%`
                        }}
                        title={`Year ${index + 1}: ₹${value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`}
                      ></div>
                      <div className="bar-label">Year {index + 1}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}