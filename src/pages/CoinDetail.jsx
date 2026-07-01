import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import Modal from '../components/Modal';

export default function CoinDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useContext(AppContext);
  const [coin, setCoin] = useState(null);
  const [modalType, setModalType] = useState(null);

  useEffect(() => {
    fetch(`https://api.coincap.io/v2/assets/${id}`)
      .then(res => res.json())
      .then(data => setCoin(data.data))
      .catch(() => navigate('/'));
  }, [id, navigate]);

  if (!coin) return <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>Loading asset profile...</div>;

  const price = parseFloat(coin.priceUsd);
  const change = parseFloat(coin.changePercent24Hr);

  return (
    <div className="container animate-fade" style={{ padding: '3rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem' }}>
        <div>
          <span style={{ backgroundColor: 'var(--bg-secondary)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.85rem' }}>Rank #{coin.rank}</span>
          <h1 style={{ marginTop: '0.5rem', fontSize: '2.5rem' }}>{coin.name} ({coin.symbol})</h1>
          <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>${price > 1 ? price.toFixed(2) : price.toFixed(6)}</h2>
          <p style={{ color: change >= 0 ? 'var(--success)' : 'var(--danger)', fontWeight: '600' }}>
            {change >= 0 ? '▲' : '▼'} {Math.abs(change).toFixed(2)}%
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button onClick={() => setModalType('BUY')} style={{ padding: '0.75rem 2rem', backgroundColor: 'var(--success)', color: '#fff', borderRadius: '6px', fontWeight: '600' }}>{t('buy')}</button>
          <button onClick={() => setModalType('SELL')} style={{ padding: '0.75rem 2rem', backgroundColor: 'var(--danger)', color: '#fff', borderRadius: '6px', fontWeight: '600' }}>{t('sell')}</button>
        </div>
      </div>

      <hr style={{ borderColor: 'var(--border)', margin: '2rem 0' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '1.5rem', borderRadius: '6px', border: '1px solid var(--border)' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{t('marketCap')}</p>
          <p style={{ fontSize: '1.25rem', fontWeight: '600', marginTop: '0.25rem' }}>${parseFloat(coin.marketCapUsd).toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '1.5rem', borderRadius: '6px', border: '1px solid var(--border)' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Volume (24h)</p>
          <p style={{ fontSize: '1.25rem', fontWeight: '600', marginTop: '0.25rem' }}>${parseFloat(coin.volumeUsd24Hr).toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '1.5rem', borderRadius: '6px', border: '1px solid var(--border)' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Available Supply</p>
          <p style={{ fontSize: '1.25rem', fontWeight: '600', marginTop: '0.25rem' }}>{parseFloat(coin.supply).toLocaleString(undefined, { maximumFractionDigits: 0 })} {coin.symbol}</p>
        </div>
      </div>

      <Modal 
        isOpen={modalType !== null} 
        onClose={() => setModalType(null)} 
        coinId={coin.id} 
        coinSymbol={coin.symbol} 
        currentPrice={price} 
        type={modalType} 
      />
    </div>
  );
}