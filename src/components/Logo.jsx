const Logo = ({ size = 32, variant = 'full', className = '' }) => {
  const icon = (
    <img
      src="/logo.png"
      alt="Elvarex Portfolio"
      width={size}
      height={size}
      className={className}
      style={{
        display: 'block',
        flexShrink: 0,
        borderRadius: '8px',
        objectFit: 'contain',
        background: '#fff',
        padding: '2px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
      }}
    />
  );

  if (variant === 'icon') {
    return icon;
  }

  return (
    <div
      className={className}
      style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}
    >
      {icon}
      <span
        style={{
          fontWeight: 750,
          fontSize: size >= 32 ? '1.2rem' : '1rem',
          letterSpacing: '-0.03em',
          whiteSpace: 'nowrap',
          color: 'var(--text-primary)',
          lineHeight: 1.1,
        }}
      >
        Evalrex Portfolio
      </span>
    </div>
  );
};

export default Logo;
