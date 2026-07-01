import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const translations = {
  en: {
    coins: "Coins",
    portfolio: "Portfolio",
    balance: "Available Balance",
    totalValue: "Total Portfolio Value",
    reset: "Reset Portfolio",
    rank: "Rank",
    name: "Name",
    price: "Price",
    change: "24h Change",
    marketCap: "Market Cap",
    buy: "Buy",
    sell: "Sell",
    quantity: "Quantity",
    confirm: "Confirm",
    cancel: "Cancel",
    holdings: "Your Holdings",
    amount: "Amount",
    avgBuyPrice: "Avg Buy Price",
    search: "Search coins..."
  },
  ka: {
    coins: "კრიპტოები",
    portfolio: "პორტფოლიო",
    balance: "ხელმისაწვდომი ბალანსი",
    totalValue: "პორტფოლიოს ჯამური ღირებულება",
    reset: "პორტფოლიოს განულება",
    rank: "რეიტინგი",
    name: "სახელი",
    price: "ფასი",
    change: "24სმ ცვლილება",
    marketCap: "კაპიტალიზაცია",
    buy: "ყიდვა",
    sell: "გაყიდვა",
    quantity: "რაოდენობა",
    confirm: "დადასტურება",
    cancel: "გაუქმება",
    holdings: "თქვენი აქტივები",
    amount: "რაოდენობა",
    avgBuyPrice: "საშუალო ფასი",
    search: "მოძებნე კრიპტო..."
  }
};

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');
  const [balance, setBalance] = useState(() => Number(localStorage.getItem('balance')) || 100000);
  const [portfolio, setPortfolio] = useState(() => JSON.parse(localStorage.getItem('portfolio')) || {});

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('balance', balance);
    localStorage.setItem('portfolio', JSON.stringify(portfolio));
  }, [balance, portfolio]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const toggleLang = () => setLang(prev => prev === 'en' ? 'ka' : 'en');
  
  const resetPortfolio = () => {
    setBalance(100000);
    setPortfolio({});
  };

  const executeTransaction = (coinId, coinSymbol, price, amount, type) => {
    const cost = price * amount;
    if (type === 'BUY') {
      if (balance < cost) return alert("Insufficient funds!");
      setBalance(prev => prev - cost);
      setPortfolio(prev => {
        const current = prev[coinId] || { amount: 0, avgPrice: 0, symbol: coinSymbol };
        const newAmount = current.amount + amount;
        const newAvgPrice = ((current.avgPrice * current.amount) + cost) / newAmount;
        return { ...prev, [coinId]: { amount: newAmount, avgPrice: newAvgPrice, symbol: coinSymbol } };
      });
    } else if (type === 'SELL') {
      const current = portfolio[coinId];
      if (!current || current.amount < amount) return alert("Not enough assets to sell!");
      setBalance(prev => prev + cost);
      setPortfolio(prev => {
        const updated = { ...prev };
        updated[coinId].amount -= amount;
        if (updated[coinId].amount <= 0) delete updated[coinId];
        return updated;
      });
    }
  };

  const t = (key) => translations[lang][key] || key;

  return (
    <AppContext.Provider value={{ theme, toggleTheme, lang, toggleLang, balance, portfolio, resetPortfolio, executeTransaction, t }}>
      {children}
    </AppContext.Provider>
  );
};