import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function Navbar() {
  const { theme, toggleTheme, lang, toggleLang, balance, t } = useContext(AppContext);

  return (
    <nav style={{ borderBottom: '1px solid var(--border)', padding: '1rem 0', backgroundColor: 'var(--card-bg)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontWeight: '700', fontSize: '1.25rem', color: 'var(--accent)' }}>COIN TRACK</Link>
        
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <NavLink to="/" style={({ isActive }) => ({ color: isActive ? 'var(--accent)' : 'inherit', fontWeight: isActive ? '600' : 'normal' })}>{t('coins')}</NavLink>
          <NavLink to="/portfolio" style={({ isActive }) => ({ color: isActive ? 'var(--accent)' : 'inherit', fontWeight: isActive ? '600' : 'normal' })}>{t('portfolio')}</NavLink>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>${balance.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
          <button onClick={toggleLang} style={{ padding: '0.25rem 0.5rem', border: '1px solid var(--border)', borderRadius: '4px', fontSize: '0.8rem' }}>{lang.toUpperCase()}</button>
          <button onClick={toggleTheme} style={{ fontSize: '1.2rem' }}>{theme === 'light' ? '🌙' : '☀️'}</button>
        </div>
      </div>
    </nav>
  );
}