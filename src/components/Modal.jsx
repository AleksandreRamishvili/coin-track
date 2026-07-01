import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function Modal({ isOpen, onClose, coinId, coinSymbol, currentPrice, type }) {
  const { executeTransaction, t } = useContext(AppContext);
  const [amount, setAmount] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return alert("Please enter a valid amount");
    executeTransaction(coinId, coinSymbol, currentPrice, parsedAmount, type);
    setAmount('');
    onClose();
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
      <div className="animate-fade" style={{ backgroundColor: 'var(--card-bg)', padding: '2rem', borderRadius: '8px', width: '90%', maxWidth: '400px', border: '1px solid var(--border)' }}>
        <h3 style={{ marginBottom: '1rem', textTransform: 'capitalize' }}>{type === 'BUY' ? t('buy') : t('sell')} {coinSymbol.toUpperCase()}</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>1 {coinSymbol.toUpperCase()} = ${currentPrice.toLocaleString()}</p>
        
        <form onSubmit={handleSubmit}>
          <input 
            type="number" 
            step="any"
            placeholder={t('quantity')} 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)}
            style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', marginBottom: '1.5rem' }}
            required
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button type="button" onClick={onClose} style={{ padding: '0.5rem 1rem', border: '1px solid var(--border)', borderRadius: '4px' }}>{t('cancel')}</button>
            <button type="submit" style={{ padding: '0.5rem 1rem', borderRadius: '4px', backgroundColor: type === 'BUY' ? 'var(--success)' : 'var(--danger)', color: '#fff', fontWeight: '600' }}>{t('confirm')}</button>
          </div>
        </form>
      </div>
    </div>
  );
}