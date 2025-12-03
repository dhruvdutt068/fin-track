import { useState, useEffect } from 'react';
import api from '../api';
import { useNavigate, useParams } from 'react-router-dom';

function AssetForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    type: 'stock',
    quantity: '',
    buy_price: '',
    current_price: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchAsset();
    }
  }, [id]);

  const fetchAsset = async () => {
    try {
      const res = await api.get('/assets');
      const asset = res.data.find(a => a.id === parseInt(id));
      if (asset) {
        setFormData({
          name: asset.name,
          type: asset.type,
          quantity: asset.quantity,
          buy_price: asset.buy_price,
          current_price: asset.current_price
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        quantity: parseFloat(formData.quantity),
        buy_price: parseFloat(formData.buy_price),
        current_price: parseFloat(formData.current_price)
      };

      if (id) {
        await api.put(`/assets/${id}`, payload);
      } else {
        await api.post('/assets', payload);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Operation failed');
    }
  };

  return (
    <div className='container'>
      <div className='card' style={{ maxWidth: '500px', margin: '2rem auto' }}>
        <h2>{id ? 'Edit Asset' : 'Add New Asset'}</h2>
        {error && <div className='error-msg'>{error}</div>}
        <form onSubmit={handleSubmit}>
          <label>Asset Name</label>
          <input type='text' value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />

          <label>Type</label>
          <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })}>
            <option value='stock'>Stock</option>
            <option value='crypto'>Crypto</option>
            <option value='mutual_fund'>Mutual Fund</option>
            <option value='real_estate'>Real Estate</option>
            <option value='other'>Other</option>
          </select>

          <label>Quantity</label>
          <input type='number' step='any' value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: e.target.value })} required />

          <label>Buy Price (per unit)</label>
          <input type='number' step='any' value={formData.buy_price} onChange={e => setFormData({ ...formData, buy_price: e.target.value })} required />

          <label>Current Price (per unit)</label>
          <input type='number' step='any' value={formData.current_price} onChange={e => setFormData({ ...formData, current_price: e.target.value })} required />

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type='submit' style={{ flex: 1 }}>{id ? 'Update' : 'Add'} Asset</button>
            <button type='button' className='secondary' style={{ flex: 1 }} onClick={() => navigate('/')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AssetForm;
