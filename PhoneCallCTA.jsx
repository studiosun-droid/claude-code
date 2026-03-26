import React from 'react';

/**
 * PhoneCallCTA
 *
 * Props:
 *   phoneNumber  {string}  - 국제 형식 전화번호 (예: "+821012345678")
 *   displayNumber {string} - 화면에 표시할 번호 (예: "010-1234-5678")
 *   label        {string}  - 버튼 문구
 *   size         {'sm'|'md'|'lg'} - 버튼 크기 (기본: 'md')
 *   onClick      {function} - 클릭 이벤트 콜백 (분석 등 추가 처리용)
 */
export default function PhoneCallCTA({
  phoneNumber = '+821012345678',
  displayNumber = '010-1234-5678',
  label = '무료 전화 상담',
  size = 'md',
  onClick,
}) {
  const sizeStyles = {
    sm: { padding: '10px 20px', fontSize: '0.9rem', iconSize: 18 },
    md: { padding: '14px 28px', fontSize: '1rem',   iconSize: 22 },
    lg: { padding: '18px 36px', fontSize: '1.15rem', iconSize: 26 },
  };

  const { padding, fontSize, iconSize } = sizeStyles[size] ?? sizeStyles.md;

  function handleClick(e) {
    onClick?.(e);
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <a
        href={`tel:${phoneNumber}`}
        onClick={handleClick}
        aria-label={`${label} ${displayNumber}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding,
          fontSize,
          fontWeight: 600,
          color: '#fff',
          background: '#22c55e',
          textDecoration: 'none',
          borderRadius: '50px',
          boxShadow: '0 4px 14px rgba(34,197,94,0.4)',
          transition: 'background 0.2s, transform 0.1s, box-shadow 0.2s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = '#16a34a';
          e.currentTarget.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = '#22c55e';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        <PhoneIcon size={iconSize} />
        {label}
      </a>

      {displayNumber && (
        <p style={{ marginTop: '10px', fontSize: '0.85rem', color: '#888' }}>
          {displayNumber}
        </p>
      )}
    </div>
  );
}

function PhoneIcon({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ animation: 'phone-ring 2.5s infinite' }}
    >
      <style>{`
        @keyframes phone-ring {
          0%,80%,100% { transform: rotate(0deg); }
          10%  { transform: rotate(-15deg); }
          20%  { transform: rotate(15deg); }
          30%  { transform: rotate(-10deg); }
          40%  { transform: rotate(10deg); }
          50%  { transform: rotate(0deg); }
        }
      `}</style>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2
               19.79 19.79 0 0 1-8.63-3.07
               A19.5 19.5 0 0 1 3.15 9.81
               a19.79 19.79 0 0 1-3.07-8.67
               A2 2 0 0 1 2.06 1h3a2 2 0 0 1 2 1.72
               c.127.96.361 1.903.7 2.81
               a2 2 0 0 1-.45 2.11L6.09 8.91
               a16 16 0 0 0 6 6l1.27-1.27
               a2 2 0 0 1 2.11-.45
               c.907.339 1.85.573 2.81.7
               A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
