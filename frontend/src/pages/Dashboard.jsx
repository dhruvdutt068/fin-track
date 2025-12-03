import { useState, useEffect } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [assets, setAssets] = useState([]);
  const [portfolioValue, setPortfolioValue] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const res = await api.get('/assets');
      setAssets(res.data);
      calculateTotal(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = (assets) => {
    const total = assets.reduce((acc, asset) => acc + (asset.quantity * asset.current_price), 0);
    setPortfolioValue(total);
  };

  const deleteAsset = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await api.delete(`/assets/${id}`);
      fetchAssets();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className='container'>
      <div className='card'>
        <h2>Portfolio Summary</h2>
        <h1 style={{ fontSize: '3rem', color: '#22c55e' }}>${portfolioValue.toLocaleString()}</h1>
        <p style={{ color: '#94a3b8' }}>Total Assets: {assets.length}</p>
      </div>

      <div className='header' style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Your Assets</h2>
        <Link to='/add-asset'>
          <button>+ Add Asset</button>
        </Link>
      </div>

      <div className='asset-list'>
        {assets.map(asset => (
          <div key={asset.id} className='asset-item'>
            <div className='asset-info'>
              <h3>{asset.name} <span style={{ fontSize: '0.8rem', backgroundColor: '#334155', padding: '0.2rem 0.5rem', borderRadius: '0.25rem' }}>{asset.type}</span></h3>
              <p>{asset.quantity} shares @ ${asset.current_price}</p>
            </div>
            <div className='asset-value' style={{ marginRight: 'auto', marginLeft: '2rem' }}>
              <h3>${(asset.quantity * asset.current_price).toLocaleString()}</h3>
              <p style={{ color: asset.current_price >= asset.buy_price ? '#22c55e' : '#ef4444' }}>
                {((asset.current_price - asset.buy_price) / asset.buy_price * 100).toFixed(2)}%
              </p>
            </div>
            <div className='asset-actions'>
              <Link to={`/edit-asset/${asset.id}`}>
                <button className='secondary' style={{ padding: '0.5rem' }}>Edit</button>
              </Link>
              <button className='danger' style={{ padding: '0.5rem' }} onClick={() => deleteAsset(asset.id)}>Delete</button>
            </div>
          </div>
        ))}
        {assets.length === 0 && <p style={{ textAlign: 'center', color: '#94a3b8' }}>No assets found. Add one to get started!</p>}
      </div>
    </div>
  );
}

export default Dashboard;
