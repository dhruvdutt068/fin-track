import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AssetForm from './pages/AssetForm';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    if (token) {
      setUser({ token, username }); 
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    localStorage.setItem('token', userData.token);
    localStorage.setItem('username', userData.username);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setUser(null);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <Router>
      <div className='app'>
        {user && <Navbar user={user} logout={logout} />}
        <Routes>
          <Route path='/login' element={!user ? <Login login={login} /> : <Navigate to='/' />} />
          <Route path='/register' element={!user ? <Register login={login} /> : <Navigate to='/' />} />
          <Route path='/' element={user ? <Dashboard /> : <Navigate to='/login' />} />
          <Route path='/add-asset' element={user ? <AssetForm /> : <Navigate to='/login' />} />
          <Route path='/edit-asset/:id' element={user ? <AssetForm /> : <Navigate to='/login' />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
