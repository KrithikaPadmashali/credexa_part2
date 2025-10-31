import { useState } from 'react';
import { Edit2, Trash2, Plus, Search, Filter } from 'lucide-react';

// Initial product data
const initialProducts = [
  {
    id: 'FD-STD-001',
    name: 'Standard Fixed Deposit',
    tenure: { min: 6, max: 60 },
    amount: { min: 10000, max: 10000000 },
    baseRate: 6.5,
    interestType: 'Compounded',
    status: 'Active',
    features: [
      'Premature withdrawal allowed',
      'Loan against deposit',
      'Auto-renewal',
      'Joint accounts allowed'
    ],
    charges: {
      description: 'Premature withdrawal penalty',
      value: '1%',
      waivable: true
    }
  },
  {
    id: 'FD-SR-001',
    name: 'Senior Citizen Fixed Deposit',
    tenure: { min: 12, max: 120 },
    amount: { min: 25000, max: 10000000 },
    baseRate: 7.5,
    interestType: 'Compounded Quarterly',
    status: 'Active',
    features: [
      'Higher rates for 60+ years',
      'Mandatory nominee',
      'No TDS'
    ],
    eligibility: 'Senior citizens only'
  },
  {
    id: 'FD-TAX-001',
    name: 'Tax Saver Fixed Deposit',
    tenure: { min: 60, max: 60 },
    amount: { min: 10000, max: 1500000 },
    baseRate: 7.0,
    interestType: 'Compounded',
    status: 'Active',
    features: [
      'Section 80C tax benefits',
      '5-year lock-in',
      'No premature withdrawal',
      'Individual accounts only'
    ]
  },
  {
    id: 'FD-CUM-001',
    name: 'Cumulative Fixed Deposit',
    tenure: { min: 12, max: 120 },
    amount: { min: 50000, max: 50000000 },
    baseRate: 6.75,
    interestType: 'Compounded Quarterly',
    status: 'Active',
    features: [
      'Maximum returns',
      'Joint accounts allowed',
      'Auto-renewal'
    ]
  },
  {
    id: 'FD-NCUM-001',
    name: 'Non-Cumulative Fixed Deposit',
    tenure: { min: 12, max: 60 },
    amount: { min: 100000, max: 10000000 },
    baseRate: 6.5,
    interestType: 'Simple Interest Monthly',
    status: 'Active',
    features: [
      'Regular monthly income',
      'Ideal for retirees'
    ],
    charges: {
      description: 'Monthly payout processing fee',
      value: '₹50',
    }
  },
  {
    id: 'FD-FLEXI-001',
    name: 'Flexi Fixed Deposit',
    tenure: { min: 6, max: 36 },
    amount: { min: 25000, max: 5000000 },
    baseRate: 6.0,
    effectiveRate: 6.25,
    interestType: 'Compounded',
    status: 'Active',
    features: [
      'Auto-sweep facility',
      'Partial withdrawals allowed',
      'Liquidity with FD benefits'
    ],
    charges: {
      description: 'Annual auto-sweep service fee',
      value: '₹500',
      waivable: true
    }
  }
];

export default function Products() {
  const [products] = useState(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  // Format currency
  const formatAmount = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(1)}Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)}L`;
    } else {
      return `₹${(amount / 1000).toFixed(0)}K`;
    }
  };

  // Filter products based on search and status
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (productId: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      console.log('Delete product:', productId);
      // Implement delete logic here
    }
  };

  const handleEdit = (product: typeof initialProducts[0]) => {
    console.log('Edit product:', product);
    // Implement edit logic here
  };

  const handleCreate = () => {
    console.log('Create new product');
    // Implement create logic here
  };
  
  return (
    <div className="products-page">
      <style>{`
        /* Dark Credexa theme for admin pages */
        .products-page {
          max-width: 1400px;
          margin: 0 auto;
          color: #e6eef9;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .header-left h1 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 0.25rem;
        }

        .header-subtitle {
          font-size: 0.875rem;
          color: #bfcfe6;
        }

        .header-actions {
          display: flex;
          gap: 1rem;
        }

.search-container {
  position: relative;
  flex: 1;
  max-width: 300px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
border: 1px solid rgba(124,58,237,0.06);
  border-radius: 8px;
  background: rgba(255,255,255,0.02);
  color: #e6eef9;
  transition: all 0.3s ease;
}

.search-container:hover {
  border-color: rgba(124,58,237,0.18);
}

.search-icon {
  color: #e6eef9;
  font-size: 1rem;
  opacity: 0.8;
}

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #e6eef9;
  font-size: 0.875rem;
  
}

.search-input::placeholder {
  color: rgba(230, 238, 249, 0.6);
}

.search-container:focus-within {
  box-shadow: 0 0 6px rgba(124, 58, 237, 0.3);
}


        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 2.75rem;
          border: 1px solid rgba(124,58,237,0.06);
          background: rgba(255,255,255,0.02);
          border-radius: 8px;
          font-size: 0.875rem;
          color: #e6eef9;
          transition: all 0.3s;
        }

        .search-input::placeholder { color: #a6b3cc; }

        .search-input:focus {
          outline: none;
          border-color: rgba(124,58,237,0.28);
          box-shadow: 0 8px 24px rgba(12,10,31,0.6);
          background: rgba(255,255,255,0.02);
        }

        .filter-dropdown {
          padding: 0.75rem 1rem;
          border: 1px solid rgba(124,58,237,0.06);
          border-radius: 8px;
          background: rgba(255,255,255,0.02);
          font-size: 0.875rem;
          color: #e6eef9;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          
        }

        .filter-dropdown:hover {
          border-color: rgba(124,58,237,0.18);
        }

        .create-btn {
          padding: 0.75rem 1.5rem;
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s;
        }

        .create-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px -4px rgba(124, 58, 237, 0.3);
        }

        .products-stats {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .stat-card {
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border-radius: 8px;
          padding: 1rem 1.5rem;
          border: 1px solid rgba(124,58,237,0.06);
          flex: 1;
          min-width: 150px;
        }

        .stat-label {
          font-size: 0.875rem;
          color: #bfcfe6;
          margin-bottom: 0.25rem;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
        }

        .product-card {
          background: linear-gradient(180deg, rgba(121, 44, 222, 0.43), rgba(255,255,255,0.01));
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid rgba(124,58,237,0.06);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          cursor: pointer;
        }

        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(12,10,31,0.6);
          border-color: rgba(124,58,237,0.18);
        }

        .product-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .product-title-section {
          flex: 1;
        }

        .product-name {
          font-size: 1.125rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 0.25rem;
          line-height: 1.4;
        }

        .product-id {
          font-size: 0.75rem;
          color: #a6b3cc;
          font-family: monospace;
        }

        .product-actions {
          display: flex;
          gap: 0.25rem;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .product-card:hover .product-actions {
          opacity: 1;
        }

        .action-btn {
          padding: 0.5rem;
          border-radius: 6px;
          border: none;
          background: none;
          cursor: pointer;
          color: #a6b3cc;
          transition: all 0.12s;
        }

        .action-btn:hover {
          background: rgba(255,255,255,0.02);
          color: #fff;
        }

        .action-btn.delete:hover {
          background: rgba(255,0,0,0.04);
          color: #ff7b7b;
        }

        .status-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 1rem;
          background: rgba(255,255,255,0.02);
          color: #fff;
        }

        .status-active { color: #06f0a2ff; }
        .status-inactive { color: #ec0606ff; }

        .product-info {
          display: grid;
          gap: 1rem;
        }

        .info-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .info-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .info-label {
          font-size: 0.75rem;
          color: #ffffffff;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.025em;
        }

        .info-value {
          font-weight: 500;
          color: #9a9da1ff;
          font-size: 0.875rem;
        }

        .rate-highlight {
          color: #f7f6f8ff;
          font-weight: 600;
          font-size: 1rem;
        }

        .features-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .feature-tag {
          font-size: 0.75rem;
          padding: 0.375rem 0.75rem;
          border-radius: 6px;
          background: rgba(113, 80, 160, 0.22);
          color: #ffffffff;
          white-space: nowrap;
        }

        .charges {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid #f1f5f9;
          font-size: 0.75rem;
          color: #f2f3f5ff;
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          background: white;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        .empty-state-icon {
          width: 64px;
          height: 64px;
          background: #f1f5f9;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem;
          color: #94a3b8;
        }

        .empty-state-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #535a65ff;
          margin-bottom: 0.5rem;
        }

        .empty-state-description {
          color: #64748b;
          margin-bottom: 1.5rem;
        }
      `}</style>

      <div className="page-header">
        <div className="header-left">
          <h1>Fixed Deposit Products</h1>
          <div className="header-subtitle">
            Manage and configure your FD product offerings
          </div>
        </div>
      </div>

      <div className="products-stats">
        <div className="stat-card">
          <div className="stat-label">Total Products</div>
          <div className="stat-value">{products.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Products</div>
          <div className="stat-value">
            {products.filter(p => p.status === 'Active').length}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg. Interest Rate</div>
          <div className="stat-value">
            {(products.reduce((sum, p) => sum + p.baseRate, 0) / products.length).toFixed(2)}%
          </div>
        </div>
      </div>
<br></br>
      <div className="header-actions">
        <div className="search-container">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search products..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <button className="filter-dropdown">
          <Filter size={18} />
          All Products
        </button>

        <button className="create-btn" onClick={handleCreate}>
          <Plus size={20} />
          Create Product
        </button>
      </div>
<br></br>
      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Search size={32} />
          </div>
          <div className="empty-state-title">No products found</div>
          <div className="empty-state-description">
            Try adjusting your search or filter criteria
          </div>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-header">
                <div className="product-title-section">
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-id">{product.id}</div>
                </div>
                <div className="product-actions">
                  <button 
                    className="action-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(product);
                    }}
                    aria-label="Edit product"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    className="action-btn delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(product.id);
                    }}
                    aria-label="Delete product"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <span className={`status-badge status-${product.status.toLowerCase()}`}>
                {product.status}
              </span>

              <div className="product-info">
                <div className="info-row">
                  <div className="info-item">
                    <span className="info-label">Tenure Range</span>
                    <span className="info-value">
                      {product.tenure.min === product.tenure.max 
                        ? `${product.tenure.min} months`
                        : `${product.tenure.min}-${product.tenure.max} months`}
                    </span>
                  </div>

                  <div className="info-item">
                    <span className="info-label">Interest Rate</span>
                    <span className="info-value">
                      <span className="rate-highlight">{product.baseRate}%</span>
                      {product.effectiveRate && ` (${product.effectiveRate}%)`}
                    </span>
                  </div>
                </div>

                <div className="info-item">
                  <span className="info-label">Amount Range</span>
                  <span className="info-value">
                    {formatAmount(product.amount.min)} - {formatAmount(product.amount.max)}
                  </span>
                </div>

                <div className="info-item">
                  <span className="info-label">Interest Type</span>
                  <span className="info-value">{product.interestType}</span>
                </div>

                {product.features && (
                  <div className="info-item">
                    <span className="info-label">Features</span>
                    <div className="features-list">
                      {product.features.slice(0, 4).map((feature, index) => (
                        <span key={index} className="feature-tag">
                          {feature}
                        </span>
                      ))}
                      {product.features.length > 4 && (
                        <span className="feature-tag">
                          +{product.features.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {product.charges && (
                  <div className="charges">
                    <strong>Charges:</strong> {product.charges.description} - {product.charges.value}
                    {product.charges.waivable && ' (Waivable)'}
                  </div>
                )}

                {product.eligibility && (
                  <div className="charges">
                    <strong>Eligibility:</strong> {product.eligibility}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}