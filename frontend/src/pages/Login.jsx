import { useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

function Login({ login }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/login', { email, password });
      login(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className='container'>
      <div className='card' style={{ maxWidth: '400px', margin: '4rem auto' }}>
        <h2>Login</h2>
        {error && <div className='error-msg'>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input type='email' placeholder='Email' value={email} onChange={e => setEmail(e.target.value)} required />
          <input type='password' placeholder='Password' value={password} onChange={e => setPassword(e.target.value)} required />
          <button type='submit' style={{ width: '100%' }}>Login</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1rem', color: '#94a3b8' }}>
          Don't have an account? <Link to='/register' style={{ color: '#38bdf8' }}>Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
