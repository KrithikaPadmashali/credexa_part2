import { useState } from 'react';
import { Edit2, Trash2, Plus } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  accountType: string;
  accountNumber: string;
  balance: number;
  kycStatus: string;
  createdAt: string;
}

// Initial customer data
const initialCustomers: Customer[] = [
  {
    id: 'CUS-001',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 98765 43210',
    address: '123 Main St, Mumbai, Maharashtra',
    accountType: 'Savings',
    accountNumber: '1234567890',
    balance: 50000,
    kycStatus: 'Verified',
    createdAt: '2024-01-15'
  },
  {
    id: 'CUS-002',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '+91 98765 43211',
    address: '456 Park Ave, Delhi, New Delhi',
    accountType: 'Current',
    accountNumber: '0987654321',
    balance: 150000,
    kycStatus: 'Pending',
    createdAt: '2024-01-16'
  },
  {
    id: 'CUS-003',
    name: 'Michael Johnson',
    email: 'michael.j@example.com',
    phone: '+91 98765 43212',
    address: '789 Lake View, Bangalore, Karnataka',
    accountType: 'Savings',
    accountNumber: '5678901234',
    balance: 75000,
    kycStatus: 'Verified',
    createdAt: '2024-01-17'
  },
  {
    id: 'CUS-004',
    name: 'Sarah Williams',
    email: 'sarah.w@example.com',
    phone: '+91 98765 43213',
    address: '321 River Road, Chennai, Tamil Nadu',
    accountType: 'Current',
    accountNumber: '4321567890',
    balance: 250000,
    kycStatus: 'Verified',
    createdAt: '2024-01-18'
  },
  {
    id: 'CUS-005',
    name: 'Rajesh Kumar',
    email: 'rajesh.k@example.com',
    phone: '+91 98765 43214',
    address: '567 Temple St, Hyderabad, Telangana',
    accountType: 'Savings',
    accountNumber: '9876543210',
    balance: 35000,
    kycStatus: 'Pending',
    createdAt: '2024-01-19'
  },
  {
    id: 'CUS-006',
    name: 'Priya Patel',
    email: 'priya.p@example.com',
    phone: '+91 98765 43215',
    address: '890 Market Road, Ahmedabad, Gujarat',
    accountType: 'Current',
    accountNumber: '6789054321',
    balance: 180000,
    kycStatus: 'Verified',
    createdAt: '2024-01-20'
  }
];

export default function Customers() {
  const [customers] = useState(initialCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  
  return (
    <div className="customers-page">
      <style>{`
        .customers-page {
          max-width: 1400px;
          margin: 0 auto;
        }

        .customers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .customer-card {
          background: linear-gradient(180deg, rgba(121, 44, 222, 0.43), rgba(255,255,255,0.01));
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid rgba(121, 44, 222, 0.43);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .customer-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px -8px rgba(73, 19, 98, 0.6);
          border-color: rgba(205, 193, 221, 0.43);
        }

        .customer-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .customer-name {
          font-size: 1.25rem;
          font-weight: 600;
          color: #dfe2e7ff;
          margin-bottom: 0.25rem;
        }

        .customer-id {
          font-size: 0.875rem;
          color: #d4d9e0ff;
        }

        .customer-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          padding: 0.5rem;
          border-radius: 6px;
          border: none;
          background: none;
          cursor: pointer;
          color: #d5dde8ff;
          transition: all 0.3s;
        }

        .action-btn:hover {
          background: #f1f5f9;
          color: #1e293b;
        }

        .customer-info {
          display: grid;
          gap: 1rem;
          margin-top: 1rem;
        }

        .info-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .info-label {
          font-size: 0.875rem;
          color: #a0a6afff;
        }

        .info-value {
          font-weight: 500;
          color: #949dabff;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .status-verified {
          background: #dcfce7;
          color: #166534;
        }

        .status-pending {
          background: #fef3c7;
          color: #92400e;
        }

        .create-customer {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
          border: none;
          width: 56px;
          height: 56px;
          border-radius: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 16px -4px rgba(0, 0, 0, 0.1);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .create-customer:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px -8px rgba(0, 0, 0, 0.2);
        }
      `}</style>

      <div className="customers-grid">
        {customers.map(customer => (
          <div key={customer.id} className="customer-card">
            <div className="customer-header">
              <div>
                <h3 className="customer-name">{customer.name}</h3>
                <div className="customer-id">{customer.id}</div>
              </div>
              <div className="customer-actions">
                <button 
                  className="action-btn"
                  onClick={() => {
                    setSelectedCustomer(customer);
                    setIsEditing(true);
                  }}
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  className="action-btn"
                  onClick={() => {
                    // Show delete confirmation
                  }}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="customer-info">
              <div className="info-item">
                <span className="info-label">Contact</span>
                <span className="info-value">{customer.email}</span>
                <span className="info-value">{customer.phone}</span>
              </div>

              <div className="info-item">
                <span className="info-label">Address</span>
                <span className="info-value">{customer.address}</span>
              </div>

              <div className="info-item">
                <span className="info-label">Account Details</span>
                <span className="info-value">
                  {customer.accountType} - {customer.accountNumber}
                </span>
                <span className="info-value">
                  Balance: ₹{customer.balance.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">KYC Status</span>
                <span 
                  className={`status-badge ${
                    customer.kycStatus === 'Verified' 
                      ? 'status-verified' 
                      : 'status-pending'
                  }`}
                >
                  {customer.kycStatus}
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Customer Since</span>
                <span className="info-value">
                  {new Date(customer.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="create-customer">
        <Plus size={24} />
      </button>
    </div>
  );
}