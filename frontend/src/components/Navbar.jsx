import { Link } from 'react-router-dom';

function Navbar({ user, logout }) {
  return (
    <nav className='navbar'>
      <div className='logo'>
        <h2>FinTrack</h2>
      </div>
      <div className='links'>
        <Link to='/'>Dashboard</Link>
        <Link to='/add-asset'>Add Asset</Link>
        <span style={{ marginLeft: '1.5rem', color: '#94a3b8' }}>{user.username}</span>
        <button onClick={logout} className='secondary' style={{ marginLeft: '1.5rem' }}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
