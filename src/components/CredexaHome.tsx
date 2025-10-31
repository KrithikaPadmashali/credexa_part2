import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import FDCalculator from './FDCalculator';
import credexLogo from '../assets/credexa_logo.png';
import { TrendingUp, Shield, Users, MapPin, Phone, Mail, ChevronDown, Menu, X, Star } from 'lucide-react';

interface CredexaHomeProps {
  onLogin: (email: string, password: string, role: 'admin' | 'customer') => void;
}

const UnicornBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // create the div required by UnicornStudio
    const usDiv = document.createElement('div');
    usDiv.setAttribute('data-us-project', 'FaCyUxtsqUJM9PRCLzcE');
    usDiv.style.width = '100%';
    usDiv.style.height = '100%';
    container.appendChild(usDiv);

    // append loader script (from provided snippet)
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.text = `!function(){if(!window.UnicornStudio){window.UnicornStudio={isInitialized:!1};var i=document.createElement("script");i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.33/dist/unicornStudio.umd.js",i.onload=function(){window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)},(document.head || document.body).appendChild(i)}}();`;
    document.body.appendChild(script);

      // MutationObserver to remove any injected badge/credit elements from the embed.
      // Some embeds inject a small 'Made with unicorn.studio' badge with varying class names.
      const selectors = [
        '[data-us-project] .unicorn-studio-credit',
        '[data-us-project] .us-credit',
        '[data-us-project] .made-with-unicorn-studio',
        '[data-us-project] .unicornstudio-badge',
        '[data-us-project] .us-badge',
        '[data-us-project] a[href*="unicorn.studio"]',
      ];

      const removeBadges = () => {
        try {
          selectors.forEach((sel) => {
            const nodes = document.querySelectorAll(sel);
            nodes.forEach((n) => n.parentNode && n.parentNode.removeChild(n));
          });
          // also remove elements that contain the exact text
          const all = container.querySelectorAll('*');
          all.forEach((el) => {
            if (el.textContent && /made with unicorn\.studio/i.test(el.textContent)) {
              el.remove();
            }
          });
        } catch (e) {
          // ignore
        }
      };

      // Observe mutations within the container to catch the badge when it's injected asynchronously.
      const observer = new MutationObserver((_mutations) => {
        removeBadges();
      });
      observer.observe(container, { childList: true, subtree: true });

      // Try a few timed removals as fallback
      const timeouts: any[] = [];
      [500, 1200, 2500].forEach((t) => {
        const id = window.setTimeout(removeBadges, t);
        timeouts.push(id);
      });

    return () => {
        if (script.parentNode) script.parentNode.removeChild(script);
        if (usDiv.parentNode) usDiv.parentNode.removeChild(usDiv);
        observer.disconnect();
        timeouts.forEach((id) => clearTimeout(id));
    };
  }, []);

  return <div ref={containerRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />;
};
// FDCalculator is now provided by external component in ./components/FDCalculator

export default function CredexaHome({ onLogin }: CredexaHomeProps) {
  console.log('CredexaHome render');
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userType, setUserType] = useState<'customer' | 'partner'>('customer');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const faqs = [
    {
      q: "What is the minimum amount to open an FD?",
      a: "You can start your Fixed Deposit journey with CREDEXA with a minimum amount of ₹10,000."
    },
    {
      q: "Can I withdraw my FD before maturity?",
      a: "Yes, premature withdrawal is allowed. However, a penalty of 1% on the applicable interest rate will be charged."
    },
    {
      q: "What are the interest rates for senior citizens?",
      a: "Senior citizens enjoy an additional 0.5% interest rate on all FD tenures above the standard rates."
    },
    {
      q: "Is my deposit insured?",
      a: "Yes, all deposits with CREDEXA are insured up to ₹5 lakhs as per DICGC guidelines."
    }
  ];

  const reviews = [
    {
      name: "Priya Sharma",
      role: "Business Owner",
      text: "CREDEXA has been instrumental in helping me grow my savings. The FD rates are competitive and the service is exceptional."
    },
    {
      name: "Rajesh Kumar",
      role: "Retired Professional",
      text: "As a senior citizen, I appreciate the additional interest rates and the ease of managing my deposits online."
    },
    {
      name: "Ananya Patel",
      role: "Software Engineer",
      text: "The digital experience is seamless. I can track all my investments in one place with complete transparency."
    }
  ];

  return (
    <div className="credexa-app">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .credexa-app {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #0a0118;
          color: #fff;
          overflow-x: hidden;
        }

        /* Remove the visible UnicornStudio credit badge and neutralize injected backgrounds */
        div[data-us-project] .unicorn-studio-credit,
        div[data-us-project] .us-credit,
        div[data-us-project] .made-with-unicorn-studio,
        div[data-us-project] .unicornstudio-badge,
        div[data-us-project] .us-badge {
          display: none !important;
        }

        /* Ensure the embed doesn't introduce colored backgrounds; keep the embed transparent */
        div[data-us-project] * {
          background: transparent !important;
          box-shadow: none !important;
          border: none !important;
          color: inherit !important;
        }

        .navbar {
          position: fixed;
          top: 0;
          width: 100%;
          background: rgba(10, 1, 24, 0.95);
          backdrop-filter: blur(10px);
          z-index: 1000;
          border-bottom: 1px solid rgba(79, 195, 220, 0.1);
        }

        .nav-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #4FC3DC 0%, #7C3AED 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          color: #fff;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          padding-bottom: 2px;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: #4FC3DC;
          transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .nav-links a:hover {
          color: #4FC3DC;
        }

        .login-btn {
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
          border: none;
          padding: 0.75rem 2rem;
          border-radius: 25px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.3s;
        }

        .login-btn:hover {
          transform: translateY(-2px);
        }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
        }

        .hero-section {
          position: relative;
          /* increase visual length of the animated background (was smaller after previous change) */
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 100px;
          padding-bottom: 200px;
          overflow: hidden;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 3rem;
          align-items: center;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          background: linear-gradient(135deg, #fff 0%, #4FC3DC 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: #cbd5e1;
          margin-bottom: 2rem;
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: #4FC3DC;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: #94a3b8;
          font-size: 0.9rem;
        }

        .cta-button {
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
          border: none;
          padding: 1rem 3rem;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          text-decoration: none;
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(79, 195, 220, 0.3);
        }

        .login-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(79, 195, 220, 0.2);
          border-radius: 20px;
          padding: 2rem;
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .login-card-header h3 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .user-type-toggle {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          background: rgba(0, 0, 0, 0.2);
          padding: 0.25rem;
          border-radius: 12px;
        }

        .user-type-toggle button {
          padding: 0.75rem;
          border: none;
          background: transparent;
          color: #cbd5e1;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          font-weight: 500;
        }

        .user-type-toggle button.active {
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .login-input {
          padding: 0.875rem;
          border: 1px solid rgba(79, 195, 220, 0.3);
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          color: white;
          font-size: 1rem;
        }

        .login-input::placeholder {
          color: #64748b;
        }

        .login-submit {
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
          border: none;
          padding: 1rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.3s;
        }

        .login-submit:hover {
          transform: translateY(-2px);
        }

        .forgot-link {
          text-align: center;
          color: #4FC3DC;
          text-decoration: none;
          font-size: 0.9rem;
        }

        .animate-in {
          animation: slideUp 0.8s ease-out forwards;
          opacity: 0;
        }

        .delay-1 { animation-delay: 0.2s; }
        .delay-2 { animation-delay: 0.4s; }
        .delay-3 { animation-delay: 0.6s; }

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

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: scaleY(0);
            max-height: 0;
          }
          to {
            opacity: 1;
            transform: scaleY(1);
            max-height: 500px;
          }
        }

        .features-section {
          padding: 6rem 2rem;
          background: linear-gradient(180deg, #0a0118 0%, #1a0f2e 100%);
        }

        .container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .section-title {
          font-size: 3rem;
          text-align: center;
          margin-bottom: 4rem;
          background: linear-gradient(135deg, #fff 0%, #4FC3DC 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(79, 195, 220, 0.1);
          border-radius: 16px;
          padding: 2rem;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          transform: translateY(0);
        }

        .feature-card:hover {
          transform: translateY(-10px);
          border-color: rgba(79, 195, 220, 0.5);
          box-shadow: 0 20px 40px rgba(79, 195, 220, 0.2);
        }

        .feature-icon {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .feature-icon.purple {
          background: linear-gradient(135deg, #7C3AED 0%, #A855F7 100%);
        }

        .feature-icon.blue {
          background: linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%);
        }

        .feature-icon.teal {
          background: linear-gradient(135deg, #14B8A6 0%, #4FC3DC 100%);
        }

        .feature-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .feature-card p {
          color: #94a3b8;
          line-height: 1.6;
        }

        .calculator-section {
          padding: 6rem 2rem;
          background: linear-gradient(180deg, #1a0f2e 0%, #0a0118 100%);
        }

        .fd-calculator {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(79, 195, 220, 0.2);
          border-radius: 20px;
          padding: 3rem;
        }

        .fd-calculator h2 {
          font-size: 2.5rem;
          margin-bottom: 2rem;
          text-align: center;
          background: linear-gradient(135deg, #fff 0%, #4FC3DC 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .calc-inputs {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .input-group label {
          display: block;
          margin-bottom: 0.5rem;
          color: #cbd5e1;
          font-weight: 500;
        }

        .calc-input {
          width: 100%;
          padding: 0.875rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(79, 195, 220, 0.3);
          border-radius: 10px;
          color: white;
          font-size: 1rem;
        }

        .calc-input:focus {
          outline: none;
          border-color: #4FC3DC;
        }

        .toggle-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem;
        }

        .toggle-group button {
          padding: 0.875rem;
          border: 1px solid rgba(79, 195, 220, 0.3);
          background: rgba(255, 255, 255, 0.05);
          color: #cbd5e1;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          font-weight: 500;
        }

        .toggle-group button.active {
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          color: white;
          border-color: transparent;
        }

        .calc-results {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
        }

        .result-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(79, 195, 220, 0.2);
          border-radius: 12px;
          padding: 1.5rem;
          text-align: center;
          transition: all 0.3s;
        }

        .result-card:hover {
          transform: translateY(-5px);
          border-color: rgba(79, 195, 220, 0.5);
        }

        .result-card.highlight {
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.2) 0%, rgba(79, 195, 220, 0.2) 100%);
          border: 2px solid #4FC3DC;
        }

        .result-label {
          color: #94a3b8;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .result-value {
          font-size: 1.8rem;
          font-weight: 700;
          color: #fff;
        }

        .result-value.accent {
          color: #4FC3DC;
        }

        .result-value.large {
          font-size: 2.2rem;
          background: linear-gradient(135deg, #4FC3DC 0%, #7C3AED 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .location-section {
          padding: 6rem 2rem;
          background: linear-gradient(180deg, #0a0118 0%, #1a0f2e 100%);
        }

        .location-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }

        .location-info h3 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
          color: #4FC3DC;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
          color: #cbd5e1;
        }

        .location-desc {
          margin-top: 1.5rem;
          color: #94a3b8;
          line-height: 1.6;
        }

        .map-container {
          height: 400px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(79, 195, 220, 0.2);
        }

        .testimonials-section {
          padding: 6rem 2rem;
          background: linear-gradient(180deg, #1a0f2e 0%, #0a0118 100%);
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .testimonial-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(79, 195, 220, 0.1);
          border-radius: 16px;
          padding: 2rem;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          transform: translateY(0);
        }

        .testimonial-card:hover {
          transform: translateY(-5px);
          border-color: rgba(79, 195, 220, 0.5);
          box-shadow: 0 15px 30px rgba(79, 195, 220, 0.2);
        }

        .stars {
          display: flex;
          gap: 0.25rem;
          margin-bottom: 1rem;
        }

        .testimonial-text {
          color: #cbd5e1;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          font-style: italic;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .author-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7C3AED 0%, #4FC3DC 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .author-name {
          font-weight: 600;
          color: #fff;
        }

        .author-role {
          font-size: 0.9rem;
          color: #94a3b8;
        }

        .faq-section {
          padding: 6rem 2rem;
          background: linear-gradient(180deg, #0a0118 0%, #1a0f2e 100%);
        }

        .faq-list {
          max-width: 900px;
          margin: 0 auto;
        }

        .faq-item {
          margin-bottom: 1rem;
        }

        .faq-question {
          width: 100%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(79, 195, 220, 0.2);
          border-radius: 12px;
          padding: 1.5rem;
          color: white;
          font-size: 1.1rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .faq-question:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(79, 195, 220, 0.5);
        }

        .faq-question.active {
          background: rgba(79, 195, 220, 0.1);
          border-color: #4FC3DC;
        }

        .faq-question svg {
          transition: transform 0.3s;
        }

        .faq-question svg.rotate {
          transform: rotate(180deg);
        }

        .faq-answer {
          padding: 1.5rem;
          color: #94a3b8;
          line-height: 1.6;
          animation: slideDown 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          max-height: 500px;
          opacity: 1;
          overflow: hidden;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .footer {
          background: #050011;
          padding: 4rem 2rem 2rem;
          border-top: 1px solid rgba(79, 195, 220, 0.1);
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-section h4 {
          color: #4FC3DC;
          margin-bottom: 1rem;
          font-size: 1.2rem;
        }

        .footer-section a {
          display: block;
          color: #94a3b8;
          text-decoration: none;
          margin-bottom: 0.5rem;
          transition: color 0.3s;
        }

        .footer-section a:hover {
          color: #4FC3DC;
        }

        .footer-section p {
          color: #94a3b8;
          line-height: 1.6;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .footer-bottom {
          text-align: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(79, 195, 220, 0.1);
          color: #94a3b8;
          font-size: 0.9rem;
        }

        .mobile-menu {
          display: none;
        }

        /* Mobile Responsive Styles */
        @media (max-width: 1024px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-text {
            order: 2;
          }
          .login-card {
            order: 1;
            margin-bottom: 3rem;
          }
          .hero-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            justify-content: center;
          }
        }

        @media (max-width: 768px) {
          .nav-links, .login-btn {
            display: none;
          }
          .menu-toggle {
            display: block;
          }
          .mobile-menu {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(10, 1, 24, 0.98);
            padding: 2rem;
            border-bottom: 1px solid rgba(79, 195, 220, 0.1);
            animation: slideDown 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            transform-origin: top;
          }
          .mobile-menu a {
            font-size: 1.2rem;
            margin-bottom: 1.5rem;
            color: #fff;
            text-decoration: none;
          }
          .mobile-menu .login-btn {
            display: block;
            width: 100%;
            text-align: center;
          }
          
          .hero-title {
            font-size: 2.8rem;
          }
          .hero-subtitle {
            font-size: 1.2rem;
          }
          .section-title {
            font-size: 2.2rem;
          }
          .location-grid {
            grid-template-columns: 1fr;
          }
          .nav-container {
            padding: 1rem;
          }
          .features-section, .calculator-section, .location-section, .testimonials-section, .faq-section {
            padding: 4rem 1rem;
          }
          .fd-calculator {
            padding: 2rem;
          }
          .hero-stats {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
      `}</style>

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <img src={credexLogo} alt="CREDEXA" style={{ height: 36 }} />
            <span className="logo-text">CREDEXA</span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#calculator">Calculator</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact Us</a>
          </div>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#calculator" onClick={() => setMenuOpen(false)}>Calculator</a>
            <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <UnicornBackground />
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title animate-in">Secure Your Future with High-Yield Fixed Deposits</h1>
            <p className="hero-subtitle animate-in delay-1">Grow your savings with CREDEXA. We offer industry-leading interest rates, seamless digital experience, and unparalleled security.</p>
            <div className="hero-stats animate-in delay-2">
              <div className="stat-item">
                <div className="stat-number">8.5% p.a.</div>
                <div className="stat-label">Max Interest Rate</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5 Lakhs</div>
                <div className="stat-label">DICGC Insured</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">1M+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
            </div>
            <a href="#calculator" className="cta-button animate-in delay-3">Calculate Your Returns</a>
          </div>
          <div className="login-card animate-in delay-3">
            <div className="login-card-header">
              <h3>Welcome to CREDEXA</h3>
              <div className="user-type-toggle">
                <button className={userType === 'customer' ? 'active' : ''} onClick={() => setUserType('customer')}>
                  Customer
                </button>
                <button className={userType === 'partner' ? 'active' : ''} onClick={() => setUserType('partner')}>
                  Partner
                </button>
              </div>
            </div>
<form
  className="login-form"
  onSubmit={(e) => {
    e.preventDefault();

    // If user toggled to Partner, treat them as an admin-level user for now
    // (partner users should be routed to the admin dashboard). If you prefer
    // a separate partner dashboard, we can add a /partner route and keep the
    // role distinct.
    if (email === 'admin@credexa.com' || userType === 'partner') {
      onLogin(email, password, 'admin');
      navigate('/admin'); // redirects admin and partner to admin dashboard
    } else {
      onLogin(email, password, 'customer');
      // there's no customer route implemented yet; keep user on homepage
      // or add a customer dashboard route if needed. For now we redirect to '/'.
      navigate('/');
    }
  }}
>
  <input
    type="email"
    className="login-input"
    placeholder="Email Address"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
  />
  <input
    type="password"
    className="login-input"
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />
  <button type="submit" className="login-submit">Login</button>
  <a href="#" className="forgot-link">Forgot Password?</a>
  <a href="#" className="forgot-link">New User? Sign Up</a>
</form>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <h2 className="section-title">Why Choose CREDEXA?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon purple">
                <TrendingUp size={32} />
              </div>
              <h3>High Interest Rates</h3>
              <p>Get the most out of your savings with our competitive interest rates, with special benefits for senior citizens.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon blue">
                <Shield size={32} />
              </div>
              <h3>Bank-Grade Security</h3>
              <p>Your deposits are insured up to ₹5 Lakhs by DICGC. We use end-to-end encryption to protect your data.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon teal">
                <Users size={32} />
              </div>
              <h3>Customer-Centric</h3>
              <p>Experience a fully digital onboarding process, transparent tracking, and 24/7 customer support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="calculator-section" id="calculator">
        <div className="container">
          <FDCalculator />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section" id="testimonials">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            {reviews.map((review, index) => (
              <div className="testimonial-card" key={index}>
                <div className="stars">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#FFC107" color="#FFC107" />)}
                </div>
                <p className="testimonial-text">"{review.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{review.name.charAt(0)}</div>
                  <div>
                    <div className="author-name">{review.name}</div>
                    <div className="author-role">{review.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" id="faq">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className="faq-item" key={index}>
                <button 
                  className={`faq-question ${activeFaq === index ? 'active' : ''}`}
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                >
                  {faq.q}
                  <ChevronDown size={24} className={activeFaq === index ? 'rotate' : ''} />
                </button>
                {activeFaq === index && (
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="location-section" id="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="location-grid">
            <div className="location-info">
              <h3>CREDEXA Headquarters</h3>
              <div className="info-item">
                <MapPin size={24} color="#4FC3DC" />
                <span>123 Finance Street, Tech Park, Bangalore, 560100</span>
              </div>
              <div className="info-item">
                <Phone size={24} color="#4FC3DC" />
                <span>+91 1800 123 4567</span>
              </div>
              <div className="info-item">
                <Mail size={24} color="#4FC3DC" />
                <span>support@credexa.com</span>
              </div>
              <p className="location-desc">
                Our head office is open Monday to Friday, 9:00 AM to 5:00 PM. 
                For any support, feel free to contact us via phone or email.
              </p>
            </div>
            <div className="map-container">
              {/* Using a placeholder map embed */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15555.518606412165!2d77.65345785!3d12.9154947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae13d406a6c6d3%3A0x1116c601235339f4!2sInfosys%20Limited!5e0!3m2!1sen!2sin!4v1678886543210!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
                <div className="footer-logo">
                  <img src={credexLogo} alt="CREDEXA" style={{ height: 32 }} />
                  <span className="logo-text" style={{ fontSize: '1.8rem' }}>CREDEXA</span>
                </div>
              <p>Your trusted partner in financial growth. Secure your future with our high-yield fixed deposits.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <a href="#features">Features</a>
              <a href="#calculator">Calculator</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#faq">FAQs</a>
            </div>
            <div className="footer-section">
              <h4>Legal</h4>
              <a href="#">Terms & Conditions</a>
              <a href="#">Privacy Policy</a>
              <a href="#">DICGC Guidelines</a>
            </div>
            <div className="footer-section">
              <h4>Contact Us</h4>
              <p>Email: support@credexa.com</p>
              <p>Phone: 1800 123 4567</p>
              <p>Address: 123 Finance Street, Bangalore</p>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} CREDEXA Bank. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}