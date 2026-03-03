import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { token, login, getLoginUrl } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (token) { navigate('/dashboard'); return; }

    const requestToken = searchParams.get('request_token');
    if (requestToken) {
      login(requestToken).then(() => navigate('/dashboard'));
    }
  }, [token, searchParams]);

  const handleLogin = async () => {
    const url = await getLoginUrl();
    window.location.href = url;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <h1>Kite Trading App</h1>
      <p>Connect your Zerodha account to get started</p>
      <button onClick={handleLogin} style={{ padding: '12px 24px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#387ED1', color: '#fff', border: 'none', borderRadius: '4px' }}>
        Login with Zerodha Kite
      </button>
    </div>
  );
}
