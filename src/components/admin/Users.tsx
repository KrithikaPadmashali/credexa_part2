import { useState } from 'react';
import { Search, Filter, ChevronDown, MoreVertical, X, Mail, Phone, Calendar, CreditCard, Eye, Edit, Trash2, UserPlus } from 'lucide-react';

// Sample user data
const initialUsers = [
  {
    id: 'CU-2024-001',
    name: 'Amit Sharma',
    email: 'amit.sharma@email.com',
    phone: '+91 98765 43210',
    role: 'Customer',
    status: 'Active',
    createdAt: '2025-10-15',
    accounts: {
      fd: [
        { id: 'FD001', type: 'Standard FD', amount: 150000, status: 'Active', maturityDate: '2026-10-15' },
        { id: 'FD002', type: 'Tax Saver FD', amount: 100000, status: 'Active', maturityDate: '2030-10-15' }
      ]
    }
  },
  {
    id: 'CU-2024-002',
    name: 'Priya Gupta',
    email: 'priya.gupta@email.com',
    phone: '+91 87654 32109',
    role: 'Customer',
    status: 'Active',
    createdAt: '2025-10-16',
    accounts: {
      fd: [
        { id: 'FD003', type: 'Senior Citizen FD', amount: 200000, status: 'Active', maturityDate: '2028-10-16' }
      ]
    }
  },
  {
    id: 'CU-2024-003',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 76543 21098',
    role: 'Customer',
    status: 'Inactive',
    createdAt: '2025-09-20',
    accounts: {
      fd: []
    }
  },
  {
    id: 'CU-2024-004',
    name: 'Sneha Patel',
    email: 'sneha.patel@email.com',
    phone: '+91 65432 10987',
    role: 'Customer',
    status: 'Active',
    createdAt: '2025-10-10',
    accounts: {
      fd: [
        { id: 'FD004', type: 'Cumulative FD', amount: 300000, status: 'Active', maturityDate: '2027-10-10' }
      ]
    }
  },
  {
    id: 'CU-2024-005',
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    phone: '+91 54321 09876',
    role: 'Premium',
    status: 'Active',
    createdAt: '2025-08-05',
    accounts: {
      fd: [
        { id: 'FD005', type: 'Flexi FD', amount: 500000, status: 'Active', maturityDate: '2026-08-05' },
        { id: 'FD006', type: 'Standard FD', amount: 250000, status: 'Active', maturityDate: '2026-02-05' }
      ]
    }
  }
];

export default function Users() {
  const [users] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');
  const [selectedUser, setSelectedUser] = useState<typeof initialUsers[0] | null>(null);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [actionMenuOpen, setActionMenuOpen] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = selectedRole === 'All' || user.role === selectedRole;
    
    return matchesSearch && matchesRole;
  });

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const formatAmount = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)}Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)}L`;
    return `₹${(amount / 1000).toFixed(0)}K`;
  };

  const totalFDAmount = (user: typeof initialUsers[0]) => {
    return user.accounts.fd.reduce((sum, fd) => sum + fd.amount, 0);
  };

  const roles = ['All', 'Customer', 'Premium', 'VIP'];

  const handleAction = (action: string, userId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`${action} user:`, userId);
    setActionMenuOpen(null);
  };

  return (
    <div className="users-page">
      <style>{`
        .users-page {
          max-width: 1400px;
          margin: 0 auto;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .header-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1e293b;
        }

        .create-user-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
        }

        .create-user-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px -4px rgba(124, 58, 237, 0.3);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          border: 1px solid #e2e8f0;
        }

        .stat-label {
          font-size: 0.875rem;
          color: #64748b;
          margin-bottom: 0.5rem;
        }

        .stat-value {
          font-size: 1.75rem;
          font-weight: 600;
          color: #1e293b;
        }

        .filters-bar {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .search-box {
          flex: 1;
          min-width: 250px;
          position: relative;
        }

        .search-box input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 2.5rem;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 0.875rem;
          transition: all 0.3s;
        }

        .search-box input:focus {
          outline: none;
          border-color: #4FC3DC;
          box-shadow: 0 0 0 3px rgba(79, 195, 220, 0.1);
        }

        .search-icon {
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .filter-dropdown {
          position: relative;
        }

        .filter-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          color: #475569;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.3s;
          white-space: nowrap;
        }

        .filter-button:hover {
          border-color: #4FC3DC;
        }

        .dropdown-menu {
          position: absolute;
          top: calc(100% + 0.5rem);
          left: 0;
          background: white;
          border-radius: 8px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          padding: 0.5rem;
          min-width: 150px;
          z-index: 10;
        }

        .dropdown-item {
          padding: 0.75rem 1rem;
          cursor: pointer;
          border-radius: 6px;
          font-size: 0.875rem;
          color: #475569;
          transition: all 0.2s;
        }

        .dropdown-item:hover {
          background: #f1f5f9;
          color: #1e293b;
        }

        .dropdown-item.active {
          background: #eff6ff;
          color: #2563eb;
          font-weight: 500;
        }

        .table-container {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .users-table {
          width: 100%;
          border-collapse: collapse;
        }

        .users-table th {
          background: #f8fafc;
          padding: 1rem;
          text-align: left;
          font-size: 0.875rem;
          font-weight: 600;
          color: #475569;
          border-bottom: 1px solid #e2e8f0;
        }

        .users-table td {
          padding: 1rem;
          font-size: 0.875rem;
          color: #1e293b;
          border-bottom: 1px solid #f1f5f9;
        }

        .users-table tbody tr {
          transition: all 0.2s;
          cursor: pointer;
        }

        .users-table tbody tr:hover {
          background: #f8fafc;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.875rem;
          flex-shrink: 0;
        }

        .user-details {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          font-weight: 500;
          color: #1e293b;
        }

        .user-id {
          font-size: 0.75rem;
          color: #94a3b8;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .status-badge.active {
          background: #dcfce7;
          color: #15803d;
        }

        .status-badge.inactive {
          background: #fee2e2;
          color: #b91c1c;
        }

        .role-badge {
          display: inline-flex;
          align-items: center;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 500;
          background: #eff6ff;
          color: #1e40af;
        }

        .actions-menu {
          position: relative;
          display: flex;
          justify-content: center;
        }

        .action-trigger {
          padding: 0.5rem;
          border-radius: 6px;
          border: none;
          background: none;
          cursor: pointer;
          color: #64748b;
          transition: all 0.2s;
        }

        .action-trigger:hover {
          background: #f1f5f9;
          color: #1e293b;
        }

        .action-dropdown {
          position: absolute;
          top: calc(100% + 0.25rem);
          right: 0;
          background: white;
          border-radius: 8px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          padding: 0.5rem;
          min-width: 150px;
          z-index: 10;
        }

        .action-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          cursor: pointer;
          border-radius: 6px;
          font-size: 0.875rem;
          color: #475569;
          transition: all 0.2s;
        }

        .action-item:hover {
          background: #f1f5f9;
        }

        .action-item.danger:hover {
          background: #fef2f2;
          color: #dc2626;
        }

        .pagination {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-top: 1px solid #e2e8f0;
        }

        .pagination-info {
          font-size: 0.875rem;
          color: #64748b;
        }

        .pagination-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .page-btn {
          padding: 0.5rem 1rem;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          background: white;
          color: #475569;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .page-btn:hover:not(:disabled) {
          border-color: #4FC3DC;
          color: #4FC3DC;
        }

        .page-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .page-btn.active {
          background: #4FC3DC;
          color: white;
          border-color: #4FC3DC;
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
        }

        .empty-icon {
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

        .empty-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 0.5rem;
        }

        .empty-description {
          color: #64748b;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 50;
          padding: 1rem;
        }

        .modal {
          background: white;
          border-radius: 12px;
          max-width: 600px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid #e2e8f0;
        }

        .modal-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1e293b;
        }

        .close-btn {
          padding: 0.5rem;
          border: none;
          background: none;
          cursor: pointer;
          color: #64748b;
          border-radius: 6px;
          transition: all 0.2s;
        }

        .close-btn:hover {
          background: #f1f5f9;
          color: #1e293b;
        }

        .modal-content {
          padding: 1.5rem;
        }

        .user-detail-section {
          margin-bottom: 1.5rem;
        }

        .section-title {
          font-size: 0.875rem;
          font-weight: 600;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1rem;
        }

        .detail-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          background: #f8fafc;
          border-radius: 8px;
        }

        .detail-icon {
          color: #7C3AED;
        }

        .detail-info {
          flex: 1;
        }

        .detail-label {
          font-size: 0.75rem;
          color: #64748b;
          margin-bottom: 0.25rem;
        }

        .detail-value {
          font-size: 0.875rem;
          font-weight: 500;
          color: #1e293b;
        }

        .fd-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .fd-card {
          padding: 1rem;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          transition: all 0.2s;
        }

        .fd-card:hover {
          border-color: #4FC3DC;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .fd-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .fd-type {
          font-weight: 500;
          color: #1e293b;
        }

        .fd-amount {
          font-weight: 600;
          color: #7C3AED;
        }

        .fd-details {
          display: flex;
          gap: 1rem;
          font-size: 0.75rem;
          color: #64748b;
        }

        .no-fds {
          text-align: center;
          padding: 2rem;
          color: #94a3b8;
          font-size: 0.875rem;
        }

        @media (max-width: 768px) {
          .detail-grid {
            grid-template-columns: 1fr;
          }
          
          .table-container {
            overflow-x: auto;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <div className="page-header">
        <h1 className="header-title">Customers</h1>
        <button className="create-user-btn">
          <UserPlus size={20} />
          Add Customer
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Customers</div>
          <div className="stat-value">{users.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Customers</div>
          <div className="stat-value">
            {users.filter(u => u.status === 'Active').length}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total FDs</div>
          <div className="stat-value">
            {users.reduce((sum, u) => sum + u.accounts.fd.length, 0)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total FD Value</div>
          <div className="stat-value">
            {formatAmount(users.reduce((sum, u) => sum + totalFDAmount(u), 0))}
          </div>
        </div>
      </div>

      <div className="filters-bar">
        <div className="search-box">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="Search users by name, email, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-dropdown">
          <button 
            className="filter-button"
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
          >
            <Filter size={18} />
            Role: {selectedRole}
            <ChevronDown size={16} />
          </button>
          
          {showRoleDropdown && (
            <div className="dropdown-menu">
              {roles.map(role => (
                <div
                  key={role}
                  className={`dropdown-item ${selectedRole === role ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedRole(role);
                    setShowRoleDropdown(false);
                    setCurrentPage(1);
                  }}
                >
                  {role}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="table-container">
          <div className="empty-state">
            <div className="empty-icon">
              <Search size={32} />
            </div>
            <div className="empty-title">No customers found</div>
            <div className="empty-description">
              Try adjusting your search or filter criteria
            </div>
          </div>
        </div>
      ) : (
        <div className="table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>FD Count</th>
                <th>Total FD Value</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map(user => (
                <tr 
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                >
                  <td>
                    <div className="user-info">
                      <div className="user-avatar">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="user-details">
                        <div className="user-name">{user.name}</div>
                        <div className="user-id">{user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    <span className="role-badge">{user.role}</span>
                  </td>
                  <td>{user.accounts.fd.length}</td>
                  <td>{formatAmount(totalFDAmount(user))}</td>
                  <td>
                    <span className={`status-badge ${user.status.toLowerCase()}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>{formatDate(user.createdAt)}</td>
                  <td>
                    <div className="actions-menu">
                      <button 
                        className="action-trigger"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActionMenuOpen(actionMenuOpen === user.id ? null : user.id);
                        }}
                      >
                        <MoreVertical size={18} />
                      </button>
                      
                      {actionMenuOpen === user.id && (
                        <div className="action-dropdown">
                          <div 
                            className="action-item"
                            onClick={(e) => handleAction('view', user.id, e)}
                          >
                            <Eye size={16} />
                            View Details
                          </div>
                          <div 
                            className="action-item"
                            onClick={(e) => handleAction('edit', user.id, e)}
                          >
                            <Edit size={16} />
                            Edit
                          </div>
                          <div 
                            className="action-item danger"
                            onClick={(e) => handleAction('delete', user.id, e)}
                          >
                            <Trash2 size={16} />
                            Delete
                          </div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {totalPages > 1 && (
            <div className="pagination">
              <div className="pagination-info">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredUsers.length)} of {filteredUsers.length} customers
              </div>
              <div className="pagination-buttons">
                <button
                  className="page-btn"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let page;
                  if (totalPages <= 5) {
                    page = i + 1;
                  } else if (currentPage <= 3) {
                    page = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    page = totalPages - 4 + i;
                  } else {
                    page = currentPage - 2 + i;
                  }
                  return (
                    <button
                      key={page}
                      className={`page-btn ${currentPage === page ? 'active' : ''}`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  );
                })}
                <button
                  className="page-btn"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {selectedUser && (
        <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Customer Details</h2>
              <button className="close-btn" onClick={() => setSelectedUser(null)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-content">
              <div className="user-detail-section">
                <h3 className="section-title">Personal Information</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <div className="detail-icon">
                      <UserPlus size={20} />
                    </div>
                    <div className="detail-info">
                      <div className="detail-label">Full Name</div>
                      <div className="detail-value">{selectedUser.name}</div>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <div className="detail-icon">
                      <CreditCard size={20} />
                    </div>
                    <div className="detail-info">
                      <div className="detail-label">Customer ID</div>
                      <div className="detail-value">{selectedUser.id}</div>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <div className="detail-icon">
                      <Mail size={20} />
                    </div>
                    <div className="detail-info">
                      <div className="detail-label">Email</div>
                      <div className="detail-value">{selectedUser.email}</div>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <div className="detail-icon">
                      <Phone size={20} />
                    </div>
                    <div className="detail-info">
                      <div className="detail-label">Phone</div>
                      <div className="detail-value">{selectedUser.phone}</div>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <div className="detail-icon">
                      <Calendar size={20} />
                    </div>
                    <div className="detail-info">
                      <div className="detail-label">Joined Date</div>
                      <div className="detail-value">{formatDate(selectedUser.createdAt)}</div>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <div className="detail-icon">
                      <Filter size={20} />
                    </div>
                    <div className="detail-info">
                      <div className="detail-label">Status</div>
                      <div className="detail-value">
                        <span className={`status-badge ${selectedUser.status.toLowerCase()}`}>
                          {selectedUser.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="user-detail-section">
                <h3 className="section-title">Fixed Deposits ({selectedUser.accounts.fd.length})</h3>
                {selectedUser.accounts.fd.length > 0 ? (
                  <div className="fd-list">
                    {selectedUser.accounts.fd.map(fd => (
                      <div key={fd.id} className="fd-card">
                        <div className="fd-header">
                          <div>
                            <div className="fd-type">{fd.type}</div>
                            <div className="user-id">{fd.id}</div>
                          </div>
                          <div className="fd-amount">{formatAmount(fd.amount)}</div>
                        </div>
                        <div className="fd-details">
                          <span>Status: <strong>{fd.status}</strong></span>
                          <span>•</span>
                          <span>Maturity: {formatDate(fd.maturityDate)}</span>
                        </div>
                      </div>
                    ))}
                    <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 600, color: '#475569' }}>Total FD Value:</span>
                      <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#7C3AED' }}>
                        {formatAmount(totalFDAmount(selectedUser))}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="no-fds">
                    <CreditCard size={32} style={{ margin: '0 auto 0.5rem', opacity: 0.5 }} />
                    <div>No fixed deposits found for this customer</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}