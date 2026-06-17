export function DataTable({ headers, children, minWidth }) {
  return (
    <div className="dash-table-wrapper">
      <div style={{ minWidth: minWidth || 650 }}>
        {headers?.length ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: headers.map((h) => h.width || '1fr').join(' '),
              gap: '0.75rem',
              padding: '0.65rem 1.75rem',
              background: 'var(--bg-color)',
              borderBottom: '1px solid var(--border-color)',
            }}
          >
            {headers.map((h) => (
              <span key={h.key || h.label} className="text-label" style={{ margin: 0 }}>
                {h.label}
              </span>
            ))}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export function DataTableRow({ columns, isLast }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: columns.map((c) => c.width || '1fr').join(' '),
        gap: '0.75rem',
        padding: '1rem 1.75rem',
        alignItems: 'center',
        borderBottom: isLast ? 'none' : '1px solid var(--border-color)',
        fontSize: '0.82rem',
      }}
    >
      {columns.map((col, i) => (
        <div key={i} style={col.style}>{col.content}</div>
      ))}
    </div>
  );
}

export default DataTable;
