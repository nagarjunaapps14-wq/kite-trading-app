import React, { useEffect, useState } from 'react';
import { portfolioApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [margins, setMargins] = useState<any>(null);
  const [holdings, setHoldings] = useState<any[]>([]);
  const [positions, setPositions] = useState<any>(null);

  useEffect(() => {
    portfolioApi.getMargins().then(r => setMargins(r.data));
    portfolioApi.getHoldings().then(r => setHoldings(r.data));
    portfolioApi.getPositions().then(r => setPositions(r.data));
  }, []);

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Dashboard</h1>
        <div>
          <span style={{ marginRight: '16px' }}>Hello, {user}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      <section>
        <h2>Margins</h2>
        {margins ? (
          <div>
            <p>Equity Available: ₹{margins.equity?.available?.live_balance?.toFixed(2) ?? '-'}</p>
            <p>Commodity Available: ₹{margins.commodity?.available?.live_balance?.toFixed(2) ?? '-'}</p>
          </div>
        ) : <p>Loading...</p>}
      </section>

      <section>
        <h2>Holdings ({holdings.length})</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={{ padding: '8px', textAlign: 'left' }}>Symbol</th>
              <th style={{ padding: '8px', textAlign: 'right' }}>Qty</th>
              <th style={{ padding: '8px', textAlign: 'right' }}>Avg Cost</th>
              <th style={{ padding: '8px', textAlign: 'right' }}>LTP</th>
              <th style={{ padding: '8px', textAlign: 'right' }}>P&L</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((h: any) => (
              <tr key={h.tradingsymbol}>
                <td style={{ padding: '8px' }}>{h.tradingsymbol}</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>{h.quantity}</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>₹{h.average_price?.toFixed(2)}</td>
                <td style={{ padding: '8px', textAlign: 'right' }}>₹{h.last_price?.toFixed(2)}</td>
                <td style={{ padding: '8px', textAlign: 'right', color: h.pnl >= 0 ? 'green' : 'red' }}>
                  ₹{h.pnl?.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Positions</h2>
        {positions ? (
          <pre style={{ background: '#f5f5f5', padding: '12px', borderRadius: '4px', overflow: 'auto' }}>
            {JSON.stringify(positions, null, 2)}
          </pre>
        ) : <p>Loading...</p>}
      </section>
    </div>
  );
}
