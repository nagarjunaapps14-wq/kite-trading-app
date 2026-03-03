import React, { useEffect, useState } from 'react';
import { ordersApi } from '../services/api';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [trades, setTrades] = useState<any[]>([]);

  useEffect(() => {
    ordersApi.getOrders().then(r => setOrders(r.data));
    ordersApi.getTrades().then(r => setTrades(r.data));
  }, []);

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>Orders</h1>

      <h2>Today's Orders ({orders.length})</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={{ padding: '8px', textAlign: 'left' }}>Symbol</th>
            <th style={{ padding: '8px', textAlign: 'left' }}>Type</th>
            <th style={{ padding: '8px', textAlign: 'right' }}>Qty</th>
            <th style={{ padding: '8px', textAlign: 'right' }}>Price</th>
            <th style={{ padding: '8px', textAlign: 'left' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o: any) => (
            <tr key={o.order_id}>
              <td style={{ padding: '8px' }}>{o.tradingsymbol}</td>
              <td style={{ padding: '8px', color: o.transaction_type === 'BUY' ? 'green' : 'red' }}>
                {o.transaction_type}
              </td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{o.quantity}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>₹{o.price}</td>
              <td style={{ padding: '8px' }}>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: '32px' }}>Trades ({trades.length})</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={{ padding: '8px', textAlign: 'left' }}>Symbol</th>
            <th style={{ padding: '8px', textAlign: 'left' }}>Type</th>
            <th style={{ padding: '8px', textAlign: 'right' }}>Qty</th>
            <th style={{ padding: '8px', textAlign: 'right' }}>Price</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t: any, i: number) => (
            <tr key={i}>
              <td style={{ padding: '8px' }}>{t.tradingsymbol}</td>
              <td style={{ padding: '8px', color: t.transaction_type === 'BUY' ? 'green' : 'red' }}>
                {t.transaction_type}
              </td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{t.quantity}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>₹{t.average_price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
