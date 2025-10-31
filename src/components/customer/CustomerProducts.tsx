import React, { useState } from 'react';
import { X, TrendingUp, Clock, DollarSign, Shield, Percent, Info } from 'lucide-react';
import standardFD from "../../assets/Standard_deposit_bg.jpeg";
import seniorCitizenFD from "../../assets/SeniorCitizen_fd_bg.jpeg";
import taxSaverFD from "../../assets/TaxSaver_bg.jpg";
import cumulativeFD from "../../assets/Cumulative_bg.jpeg";
import nonCumulativeFD from "../../assets/NonCumulative_bg.jpeg";
import flexiFD from "../../assets/FlexiFD_bg.jpeg";

interface Product {
  id: number;
  name: string;
  image: string;
  tenureRange: string;
  interestRate: string;
  amountRange: string;
  interestType: string;
  features: string[];
  eligibility?: string;
  charges?: string;
  gradientFrom: string;
  gradientTo: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Standard Fixed Deposits',
    image: standardFD,
    tenureRange: '6-60 months',
    interestRate: '6.5%',
    amountRange: '₹10,000 - ₹1 Crore',
    interestType: 'Compounded',
    features: [
      'Premature withdrawal allowed',
      'Loan against deposit',
      'Auto renewal option'
    ],
    gradientFrom: '#3b82f6',
    gradientTo: '#06b6d4'
  },
  {
    id: 2,
    name: 'Senior Citizen Fixed Deposits',
    image: seniorCitizenFD,
    tenureRange: '12-120 months',
    interestRate: '7.5%',
    amountRange: '₹25,000 - ₹1 Crore',
    interestType: 'Compounded Quarterly',
    features: [
      'Higher rates for 60+ years',
      'Mandatory nominee',
      'No TDS deduction'
    ],
    eligibility: 'Senior citizens only (60+ years)',
    gradientFrom: '#a855f7',
    gradientTo: '#ec4899'
  },
  {
    id: 3,
    name: 'Tax Saver Fixed Deposit',
    image: taxSaverFD,
    tenureRange: '60 months',
    interestRate: '7.0%',
    amountRange: '₹10,000 - ₹1.5 Lakh',
    interestType: 'Compounded',
    features: [
      'Section 80C tax benefits',
      '5 year lock-in period',
      'No premature withdrawal',
      'Individual accounts only'
    ],
    gradientFrom: '#10b981',
    gradientTo: '#059669'
  },
  {
    id: 4,
    name: 'Cumulative Fixed Deposit',
    image: cumulativeFD,
    tenureRange: '12-120 months',
    interestRate: '6.75%',
    amountRange: '₹50,000 - ₹5 Crore',
    interestType: 'Compounded Quarterly',
    features: [
      'Maximum returns on maturity',
      'Joint account allowed',
      'Auto renewal option'
    ],
    gradientFrom: '#f97316',
    gradientTo: '#ef4444'
  },
  {
    id: 5,
    name: 'Non-Cumulative Fixed Deposit',
    image: nonCumulativeFD,
    tenureRange: '12-60 months',
    interestRate: '6.5%',
    amountRange: '₹1 Lakh - ₹1 Crore',
    interestType: 'Simple Interest (Monthly)',
    features: [
      'Regular monthly income',
      'Ideal for retirees',
      'Predictable cash flow'
    ],
    charges: 'Monthly payout processing fee: ₹50',
    gradientFrom: '#14b8a6',
    gradientTo: '#06b6d4'
  },
  {
    id: 6,
    name: 'Flexi Fixed Deposit',
    image: flexiFD,
    tenureRange: '6-36 months',
    interestRate: '6.0%',
    amountRange: '₹25,000 - ₹50 Lakh',
    interestType: 'Compounded',
    features: [
      'Auto sweep facility',
      'Partial withdrawals allowed',
      'Liquidity with FD benefits'
    ],
    charges: 'Annual auto-sweep service fee: ₹500 (Waivable)',
    gradientFrom: '#6366f1',
    gradientTo: '#a855f7'
  }
];

export default function CustomerProducts() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="products-page">
      <style>{`
        .products-page {
          width: 100%;
        }

        .page-header {
          margin-bottom: 2rem;
        }

        .page-header h1 {
          font-size: 2rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .page-header p {
          color: rgba(230,238,249,0.7);
          font-size: 1rem;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .product-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(79, 195, 220, 0.2);
          border-radius: 20px;
          padding: 2rem;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          background-size: cover;
          background-position: center;
        }

        .product-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(20, 1, 49, 0.70);
          z-index: 0;
          transition: all 0.4s;
        }

        .product-card::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          opacity: 0;
          transition: opacity 0.4s;
          z-index: 1;
        }

        .product-card:hover::after {
          opacity: 1;
        }

        .product-card:hover::before {
          background: rgba(20, 1, 49, 0.7);
        }

        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(79, 195, 220, 0.3);
          border-color: rgba(79, 195, 220, 0.6);
        }

        .product-card > * {
          position: relative;
          z-index: 2;
        }

        .product-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          display: block;
          text-align: center;
          width: 100%;
          height: 120px;
          object-fit: cover;
          border-radius: 12px;
        }

        .product-name {
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 1rem;
          text-align: center;
        }

        .product-highlight {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem;
          background: rgba(79, 195, 220, 0.1);
          border-radius: 12px;
          margin-bottom: 1rem;
        }

        .product-rate {
          font-size: 1.8rem;
          font-weight: 700;
          background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
      }


        .product-tenure {
          color: rgba(230,238,249,0.8);
          font-size: 0.9rem;
          text-align: center;
        }

        .view-details {
          text-align: center;
          color: #4FC3DC;
          font-weight: 600;
          margin-top: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal-content {
          background: linear-gradient(180deg, #1a0f2e 0%, #0f0520 100%);
          border: 1px solid rgba(79, 195, 220, 0.3);
          border-radius: 24px;
          max-width: 700px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .modal-header {
          padding: 2rem 2rem 1rem;
          border-bottom: 1px solid rgba(79, 195, 220, 0.2);
          position: relative;
        }

        .modal-gradient-bar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 6px;
          border-radius: 24px 24px 0 0;
        }

        .close-button {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.3);
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          color: #ffffff; /* Makes sure the X is visible */
        }

        .close-button:hover {
          background: rgba(255, 255, 255, 0.25);
          transform: rotate(90deg);
          color: #4FC3DC; /* Glows a bit on hover */
        }


        .modal-icon {
          font-size: 5rem;
          text-align: center;
          display: block;
          margin-bottom: 1rem;
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 16px;
        }

        .modal-title {
          font-size: 2rem;
          font-weight: 700;
          color: #fff;
          text-align: center;
          margin-bottom: 1rem;
        }

        .modal-rate-display {
          text-align: center;
          padding: 1rem; /* reduced from 1.5rem */
          background: rgba(79, 195, 220, 0.1);
          border-radius: 12px; /* slightly smaller corners */
          margin-bottom: 0.65rem; /* reduced spacing below */
        }

        .modal-rate-label {
          color: rgba(230,238,249,0.7);
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .modal-rate-value {
          font-size: 2.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #4FC3DC 0%, #7C3AED 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .modal-body {
          padding: 2rem;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .info-item {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(79, 195, 220, 0.1);
          border-radius: 12px;
          padding: 1.25rem;
          transition: all 0.3s;
        }

        .info-item:hover {
          border-color: rgba(79, 195, 220, 0.3);
          background: rgba(79, 195, 220, 0.05);
        }

        .info-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: rgba(230,238,249,0.7);
          font-size: 0.85rem;
          margin-bottom: 0.5rem;
        }

        .info-value {
          color: #fff;
          font-weight: 600;
          font-size: 1.1rem;
        }

        .features-section {
          margin-bottom: 2rem;
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.2rem;
          font-weight: 600;
          color: #4FC3DC;
          margin-bottom: 1rem;
        }

        .features-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(79, 195, 220, 0.1);
          border-radius: 10px;
          color: rgba(230,238,249,0.9);
          transition: all 0.3s;
        }

        .feature-item:hover {
          border-color: rgba(79, 195, 220, 0.3);
          transform: translateX(5px);
        }

        .feature-icon {
          color: #4FC3DC;
          flex-shrink: 0;
        }

        .eligibility-box, .charges-box {
          padding: 1.25rem;
          border-radius: 12px;
          margin-bottom: 1rem;
        }

        .eligibility-box {
          background: rgba(124, 58, 237, 0.1);
          border: 1px solid rgba(124, 58, 237, 0.3);
        }

        .charges-box {
          background: rgba(255, 165, 0, 0.1);
          border: 1px solid rgba(255, 165, 0, 0.3);
        }

        .box-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #fff;
        }

        .box-content {
          color: rgba(230,238,249,0.9);
          line-height: 1.5;
        }

        .apply-button {
          width: 100%;
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
          border: none;
          padding: 1rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .apply-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(79, 195, 220, 0.4);
        }

        .modal-content::-webkit-scrollbar {
          width: 8px;
        }

        .modal-content::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }

        .modal-content::-webkit-scrollbar-thumb {
          background: rgba(79, 195, 220, 0.3);
          border-radius: 4px;
        }

        .modal-content::-webkit-scrollbar-thumb:hover {
          background: rgba(79, 195, 220, 0.5);
        }

        @media (max-width: 1024px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .info-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
          
          .modal-content {
            width: 95%;
          }
          
          .modal-body {
            padding: 1.5rem;
          }
        }
      `}</style>

      <div className="page-header">
        <h1>Available Products</h1>
        <p>Choose the perfect fixed deposit plan that suits your financial goals</p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => setSelectedProduct(product)}
            style={{
              backgroundImage: `url(${product.image})`,
              borderTop: `4px solid transparent`,
              borderImage: `linear-gradient(90deg, ${product.gradientFrom}, ${product.gradientTo}) 1`
            }}
          >
            <h3 className="product-name">{product.name}</h3>
            <div className="product-highlight">
              <span className="product-rate" style={{ color: "#FFD700" }}>
                {product.interestRate}
              </span>
            </div>
            <p className="product-tenure">
              <Clock size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
              {product.tenureRange}
            </p>
            <div className="view-details">
              View Details <Info size={16} />
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div
              className="modal-gradient-bar"
              style={{
                background: `linear-gradient(90deg, ${selectedProduct.gradientFrom}, ${selectedProduct.gradientTo})`
              }}
            />
            <div className="modal-header">
              <button className="close-button" onClick={() => setSelectedProduct(null)}>
                <X size={20} color="white" strokeWidth={2.5} />
              </button>
              <h2 className="modal-title">{selectedProduct.name}</h2>
              <div className="modal-rate-display">
                <div className="modal-rate-label">Interest Rate</div>
                <div className="modal-rate-value">{selectedProduct.interestRate}</div>
                <div className="modal-rate-label" style={{ marginTop: '0.5rem' }}>
                  per annum
                </div>
              </div>
            </div>

            <div className="modal-body">
              <div className="info-grid">
                <div className="info-item">
                  <div className="info-label">
                    <Clock size={16} />
                    Tenure Range
                  </div>
                  <div className="info-value">{selectedProduct.tenureRange}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">
                    <DollarSign size={16} />
                    Amount Range
                  </div>
                  <div className="info-value">{selectedProduct.amountRange}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">
                    <TrendingUp size={16} />
                    Interest Type
                  </div>
                  <div className="info-value">{selectedProduct.interestType}</div>
                </div>
                {/*<div className="info-item">
                  <div className="info-label">
                    <Percent size={16} />
                    Base Rate
                  </div>
                  <div className="info-value">{selectedProduct.interestRate}</div>
                </div> */}
              </div>

              {selectedProduct.eligibility && (
                <div className="eligibility-box">
                  <div className="box-title">
                    <Shield size={18} color="#7C3AED" />
                    Eligibility Criteria
                  </div>
                  <div className="box-content">{selectedProduct.eligibility}</div>
                </div>
              )}

              <div className="features-section">
                <div className="section-title">
                  <Shield size={20} />
                  Key Features
                </div>
                <div className="features-list">
                  {selectedProduct.features.map((feature, index) => (
                    <div key={index} className="feature-item">
                      <span className="feature-icon">✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedProduct.charges && (
                <div className="charges-box">
                  <div className="box-title">
                    <Info size={18} color="#FFA500" />
                    Additional Charges
                  </div>
                  <div className="box-content">{selectedProduct.charges}</div>
                </div>
              )}

              <button className="apply-button">
                Apply for {selectedProduct.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}