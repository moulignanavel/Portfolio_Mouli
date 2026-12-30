import React from 'react';

/**
 * Crisp inline vector brand icons for every technology actually used in the portfolio.
 * Zero extra icon-package dependencies, razor-sharp at any DPR.
 */
export const TECH_META = {
  java: { label: 'Java', color: '#F59E0B' },
  'spring-boot': { label: 'Spring Boot', color: '#10B981' },
  react: { label: 'React.js', color: '#38BDF8' },
  javascript: { label: 'JavaScript', color: '#FACC15' },
  mysql: { label: 'MySQL', color: '#60A5FA' },
  github: { label: 'GitHub', color: '#E2E8F0' },
  python: { label: 'Python', color: '#38BDF8' },
  html5: { label: 'HTML5', color: '#F97316' },
  css3: { label: 'CSS3', color: '#3B82F6' },
  'rest-api': { label: 'REST APIs', color: '#818CF8' },
  jwt: { label: 'JWT', color: '#E879F9' },
  mongodb: { label: 'MongoDB', color: '#22C55E' },
  git: { label: 'Git', color: '#F97316' },
  postman: { label: 'Postman', color: '#FB923C' },
  vscode: { label: 'VS Code', color: '#38BDF8' },
  firebase: { label: 'Firebase', color: '#FBBF24' },
  gemini: { label: 'Gemini AI', color: '#A855F7' },
  nodejs: { label: 'Node.js', color: '#4ADE80' },
  express: { label: 'Express.js', color: '#CBD5E1' },
  tailwind: { label: 'Tailwind CSS', color: '#38BDF8' },
};

export const TechIcon = ({ name, className = 'w-5 h-5' }) => {
  const uniqueId = React.useId();
  switch (name) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9.5 16.2c-1.8.4-3.3.9-2.8 1.5.7.9 4.5 1.1 7.2.4 1.6-.4 2.4-.9 1.9-1.4-.4-.4-1.3-.6-2.4-.7" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8 12.6c0 1.9 1.6 3.1 4 3.1s4-1.2 4-3.1H8z" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16 12.8h1.3a1.5 1.5 0 0 1 0 3H15.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M10.4 9.8c-.6-.9.6-1.7.4-2.8M13.5 9.8c-.5-.8.5-1.5.3-2.5-.1-.7-.5-1.2-.5-1.8" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'spring-boot':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5 20.2 7.25v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z"
            fill="#10B981"
            fillOpacity="0.16"
            stroke="#10B981"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M12 7v4.8" stroke="#34D399" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M8.8 9.2a4.6 4.6 0 1 0 6.4 0" stroke="#34D399" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#FACC15" fillOpacity="0.18" stroke="#FACC15" strokeWidth="1.7" />
          <path d="M11 9.5v5.3c0 1.4-.8 2.2-2.2 2.2-.8 0-1.4-.3-1.8-.8" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17 10.6c-.4-.7-1.1-1.1-2-1.1-1.1 0-1.9.6-1.9 1.5 0 .9.7 1.3 2 1.7 1.4.4 2.1.9 2.1 2 0 1.3-1 2.2-2.5 2.2-1.1 0-2-.4-2.5-1.2" stroke="#FACC15" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7" ry="2.8" fill="#60A5FA" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M5 6.2v5.4c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6.2" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M5 11.6v5.8c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5.8" stroke="#38BDF8" strokeWidth="1.6" />
          <circle cx="15.5" cy="11.5" r="0.9" fill="#F59E0B" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.34 9.34 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3c-3 0-3 1.5-3 3.2V8h6v1H7.5C5.2 9 4 10.7 4 13s1.2 3.8 3.5 3.8H9v-2c0-2 1.4-3.3 3.3-3.3h3.2c1.4 0 2.5-1.1 2.5-2.5V6.2C18 4.4 16.5 3 12 3z" fill="#38BDF8" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="1.4" />
          <path d="M12 21c3 0 3-1.5 3-3.2V16H9v-1h7.5c2.3 0 3.5-1.7 3.5-4s-1.2-3.8-3.5-3.8H15v2c0 2-1.4 3.3-3.3 3.3H8.5C7.1 12.5 6 13.6 6 15v2.8C6 19.6 7.5 21 12 21z" fill="#FACC15" fillOpacity="0.24" stroke="#FACC15" strokeWidth="1.4" />
          <circle cx="10.2" cy="5.8" r="0.8" fill="#E0F2FE" />
          <circle cx="13.8" cy="18.2" r="0.8" fill="#FEF08A" />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4.5 3h15l-1.4 15.2L12 20.5l-6.1-2.3L4.5 3z" fill="#F97316" fillOpacity="0.2" stroke="#F97316" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M15.8 7.6H8.3l.3 3.6h6.9l-.5 4.4-3 1-3-1-.2-2" stroke="#FDBA74" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4.5 3h15l-1.4 15.2L12 20.5l-6.1-2.3L4.5 3z" fill="#3B82F6" fillOpacity="0.2" stroke="#3B82F6" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8.3 7.6h7.5l-.4 3.5H9.6l4.9.1-.5 4.3-2 0.8-2.4-.8-.1-1.5" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'rest-api':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M8 7 4 12l4 5M16 7l4 5-4 5" stroke="#818CF8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.5 6 10.5 18" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'jwt':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.8v5.4M12 15.8v5.4" stroke="#38BDF8" strokeWidth="2.1" strokeLinecap="round" />
          <path d="m4.5 7.5 4.6 2.7M14.9 13.8l4.6 2.7" stroke="#E879F9" strokeWidth="2.1" strokeLinecap="round" />
          <path d="m19.5 7.5-4.6 2.7M9.1 13.8l-4.6 2.7" stroke="#A855F7" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.8" fill="#F8FAFC" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.8s5.2 4.5 5.2 10.3c0 3.7-2.2 6.3-5.2 7.5-3-1.2-5.2-3.8-5.2-7.5C6.8 7.3 12 2.8 12 2.8z" fill="#22C55E" fillOpacity="0.22" stroke="#22C55E" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 7v14.2" stroke="#4ADE80" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="6.5" cy="6.5" r="2.2" stroke="#F97316" strokeWidth="1.7" />
          <circle cx="6.5" cy="17.5" r="2.2" stroke="#F97316" strokeWidth="1.7" />
          <circle cx="17.5" cy="8.5" r="2.2" stroke="#FB923C" strokeWidth="1.7" />
          <path d="M6.5 8.7v6.6M8.6 15.8c3.6-2 6-3 8.1-5.4" stroke="#F97316" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.8" fill="#FB923C" fillOpacity="0.18" stroke="#FB923C" strokeWidth="1.6" />
          <path d="m8 15.2 7.8-7.4-2.3 8.4-2-2.6-3.5 1.6z" fill="#F97316" stroke="#FDBA74" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M17.2 3.5 20.5 5v14l-3.3 1.5L7.8 12l9.4-8.5z" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M3.5 9.2 6 7.8l11.2 8.7M3.5 14.8 6 16.2 17.2 7.5" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 9.2v5.6" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M5.5 17.5 8 4.2c.1-.6 1-.7 1.3-.1L11.8 9l3.7-3.4c.4-.4 1.1-.2 1.2.4L18.5 17.5 12 21l-6.5-3.5z" fill="#FBBF24" fillOpacity="0.22" stroke="#FBBF24" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="m5.5 17.5 6.3-8.5 6.7 8.5" stroke="#F97316" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );

    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`gemini-${uniqueId}`} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="0.5" stopColor="#818CF8" />
              <stop offset="1" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.5C12.9 7.8 16.2 11.1 21.5 12c-5.3.9-8.6 4.2-9.5 9.5-.9-5.3-4.2-8.6-9.5-9.5 5.3-.9 8.6-4.2 9.5-9.5z"
            fill={`url(#gemini-${uniqueId})`}
            fillOpacity="0.28"
            stroke={`url(#gemini-${uniqueId})`}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.8 20 7.4v9.2L12 21.2l-8-4.6V7.4L12 2.8z" fill="#4ADE80" fillOpacity="0.18" stroke="#4ADE80" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.5 15.2V8.8l5 6.4V8.8" stroke="#4ADE80" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'express':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" fill="#94A3B8" fillOpacity="0.15" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M6.5 9.5h4M6.5 12h3.2M6.5 14.5h4M13.5 9.5l4 5M17.5 9.5l-4 5" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 6.5c-2.6 0-4.2 1.3-4.8 3.9 1-1.3 2.1-1.8 3.4-1.4.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.6 0 4.2-1.3 4.8-3.9-1 1.3-2.1 1.8-3.4 1.4-.7-.2-1.2-.7-1.8-1.3-.9-.9-2-2-4.3-2zM7.2 12.2c-2.6 0-4.2 1.3-4.8 3.9 1-1.3 2.1-1.8 3.4-1.4.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.6 0 4.2-1.3 4.8-3.9-1 1.3-2.1 1.8-3.4 1.4-.7-.2-1.2-.7-1.8-1.3-.9-.9-2-2-4.3-2z" fill="#38BDF8" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 12h6M12 9v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
};

export default TechIcon;
