import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';

const FALLBACK_PRICES = {
  'bitcoin': 64250.00,
  'ethereum': 3480.00,
  'solana': 145.20,
  'binance-coin': 575.00,
  'ripple': 0.58,
  'cardano': 0.48,
  'dogecoin': 0.14,
  'avalanche-2': 34.60
};

export default function Portfolio() {
  const { balance, portfolio, resetPortfolio, t } = useContext(AppContext);
  const [livePrices, setLivePrices] = useState({});
  
  useEffect(() => {
    fetch('https://api.coincap.io/v2/assets?limit=50')
      .then(res => {
        if (!res.ok) throw new Error("API rate limit error in portfolio calculation");
        return res.json();
      })
      .then(data => {
        const prices = {};
        (data.data || []).forEach(c => { prices[c.id] = parseFloat(c.priceUsd); });
        setLivePrices(prices);
      })
      .catch(err => {
        console.warn("Portfolio tracker failing to reach live network. Aligning with fallback metrics.", err);
        setLivePrices(FALLBACK_PRICES);
      });
  }, []);

  const calculateTotalValue = () => {
    let assetsValue = 0;
    Object.keys(portfolio).forEach(key => {
      const currentPrice = livePrices[key] || portfolio[key].avgPrice;
      assetsValue += portfolio[key].amount * currentPrice;
    });
    return balance + assetsValue;
  };

  return (
    <div className="container animate-fade" style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <p style={{ color: 'var(--text-secondary)' }}>{t('totalValue')}</p>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--accent)' }}>${calculateTotalValue().toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{t('balance')}: ${balance.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
        </div>
        <button onClick={resetPortfolio} style={{ padding: '0.6rem 1.2rem', border: '1px solid var(--danger)', color: 'var(--danger)', borderRadius: '4px', fontWeight: '600' }}>{t('reset')}</button>
      </div>

      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t('holdings')}</h2>
      
      <div className="table-container" style={{ backgroundColor: 'var(--card-bg)', borderRadius: '6px', border: '1px solid var(--border)' }}>
        <table>
          <thead>
            <tr>
              <th>Asset</th>
              <th>{t('amount')}</th>
              <th>{t('avgBuyPrice')}</th>
              <th>Current Value</th>
              <th>Profit / Loss</th>
            </tr>
          </thead>
          <tbody>
            {Object.keys(portfolio).length === 0 ? (
              <tr><td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>No active simulator transactions logged.</td></tr>
            ) : (
              Object.keys(portfolio).map(key => {
                const item = portfolio[key];
                const currentPrice = livePrices[key] || item.avgPrice;
                const currentValue = item.amount * currentPrice;
                const profitLoss = currentValue - (item.amount * item.avgPrice);

                return (
                  <tr key={key}>
                    <td style={{ fontWeight: '600' }}>{key.toUpperCase()}</td>
                    <td>{item.amount.toFixed(4)}</td>
                    <td>${item.avgPrice.toFixed(2)}</td>
                    <td>${currentValue.toFixed(2)}</td>
                    <td style={{ color: profitLoss >= 0 ? 'var(--success)' : 'var(--danger)', fontWeight: '600' }}>
                      {profitLoss >= 0 ? '+' : ''}${profitLoss.toFixed(2)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}