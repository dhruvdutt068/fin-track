import { useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

function Register({ login }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/register', { username, email, password });
      if (res.data.token) {
        login(res.data);
      } else {
        alert('Registration successful! Please login.');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className='container'>
      <div className='card' style={{ maxWidth: '400px', margin: '4rem auto' }}>
        <h2>Register</h2>
        {error && <div className='error-msg'>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input type='text' placeholder='Username' value={username} onChange={e => setUsername(e.target.value)} required />
          <input type='email' placeholder='Email' value={email} onChange={e => setEmail(e.target.value)} required />
          <input type='password' placeholder='Password' value={password} onChange={e => setPassword(e.target.value)} required />
          <button type='submit' style={{ width: '100%' }}>Register</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1rem', color: '#94a3b8' }}>
          Already have an account? <Link to='/login' style={{ color: '#38bdf8' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
