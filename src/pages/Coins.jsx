import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import CoinChart from '../components/CoinChart';
import Modal from '../components/Modal';

const FALLBACK_COINS = [
  { id: 'bitcoin', rank: '1', name: 'Bitcoin', symbol: 'BTC', priceUsd: '64250.00', changePercent24Hr: '2.45' },
  { id: 'ethereum', rank: '2', name: 'Ethereum', symbol: 'ETH', priceUsd: '3480.00', changePercent24Hr: '-1.15' },
  { id: 'solana', rank: '3', name: 'Solana', symbol: 'SOL', priceUsd: '145.20', changePercent24Hr: '6.82' },
  { id: 'binance-coin', rank: '4', name: 'BNB', symbol: 'BNB', priceUsd: '575.00', changePercent24Hr: '0.12' },
  { id: 'ripple', rank: '5', name: 'Ripple', symbol: 'XRP', priceUsd: '0.58', changePercent24Hr: '-2.40' },
  { id: 'cardano', rank: '6', name: 'Cardano', symbol: 'ADA', priceUsd: '0.48', changePercent24Hr: '1.05' },
  { id: 'dogecoin', rank: '7', name: 'Dogecoin', symbol: 'DOGE', priceUsd: '0.14', changePercent24Hr: '-4.10' },
  { id: 'avalanche-2', rank: '8', name: 'Avalanche', symbol: 'AVAX', priceUsd: '34.60', changePercent24Hr: '3.18' }
];

export default function Coins() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const { t } = useContext(AppContext);

  useEffect(() => {
    fetch('https://api.coincap.io/v2/assets?limit=50')
      .then(res => {
        if (!res.ok) throw new Error("API rate limit issues");
        return res.json();
      })
      .then(data => {
        if (data.data && data.data.length > 0) {
          setCoins(data.data);
        } else {
          throw new Error("Empty data");
        }
        setLoading(false);
      })
      .catch(err => {
        console.warn("Using fallback portfolio data securely.", err);
        setCoins(FALLBACK_COINS);
        setLoading(false);
      });
  }, []);

  const filteredCoins = coins.filter(coin => 
    coin.name.toLowerCase().includes(search.toLowerCase()) || 
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>Loading asset metrics...</div>;

  return (
    <div className="container animate-fade" style={{ padding: '2rem 1rem' }}>
      <input 
        type="text" 
        placeholder={t('search')}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', maxWidth: '400px', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--border)', backgroundColor: 'var(--card-bg)', color: 'var(--text-primary)', marginBottom: '1.5rem' }}
      />

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>{t('rank')}</th>
              <th>{t('name')}</th>
              <th>{t('price')}</th>
              <th>{t('change')}</th>
              <th>Last 24h</th>
              <th style={{ textAlign: 'right' }}>Trade</th>
            </tr>
          </thead>
          <tbody>
            {filteredCoins.map(coin => {
              const price = parseFloat(coin.priceUsd);
              const change = parseFloat(coin.changePercent24Hr);
              return (
                <tr key={coin.id}>
                  <td>{coin.rank}</td>
                  <td>
                    <Link to={`/coin/${coin.id}`} style={{ fontWeight: '600', color: 'var(--accent)' }}>
                      {coin.name} <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginLeft: '0.25rem' }}>{coin.symbol}</span>
                    </Link>
                  </td>
                  <td>${price > 1 ? price.toFixed(2) : price.toFixed(6)}</td>
                  <td style={{ color: change >= 0 ? 'var(--success)' : 'var(--danger)', fontWeight: '600' }}>
                    {change >= 0 ? '+' : ''}{change.toFixed(2)}%
                  </td>
                  <td><CoinChart change24h={change} /></td>
                  <td style={{ textAlign: 'right' }}>
                    <button 
                      onClick={() => setSelectedCoin(coin)}
                      style={{ padding: '0.4rem 0.8rem', backgroundColor: 'var(--success)', color: '#fff', borderRadius: '4px', fontWeight: '600', fontSize: '0.85rem' }}
                    >
                      {t('buy')}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>


      {selectedCoin && (
        <Modal 
          isOpen={selectedCoin !== null} 
          onClose={() => setSelectedCoin(null)} 
          coinId={selectedCoin.id} 
          coinSymbol={selectedCoin.symbol} 
          currentPrice={parseFloat(selectedCoin.priceUsd)} 
          type="BUY" 
        />
      )}
    </div>
  );
}