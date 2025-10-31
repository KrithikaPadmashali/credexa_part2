export default function Reports() {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', color: '#e6eef9' }}>
      <h2 style={{ color: '#fff' }}>Reports</h2>
      <p style={{ color: '#bfcfe6' }}>Generate CSV or PDF reports for FDs, customers and transactions. </p>
      <div style={{ marginTop: 20 }}>
        <button style={{ padding: '0.75rem 1rem', borderRadius: 8, background: 'linear-gradient(90deg,#7C3AED,#4FC3DC)', color: '#fff', border: 'none', cursor: 'pointer' }}>Export CSV</button>
        <button style={{ padding: '0.75rem 1rem', borderRadius: 8, background: 'transparent', color: '#bfcfe6', border: '1px solid rgba(124,58,237,0.06)', marginLeft: 12 }}>Schedule Report</button>
      </div>
    </div>
  );
}
