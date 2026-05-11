import React, { useReducer, useEffect, useState, useRef } from 'react';


const counterReducer = (state: { count: number }, action: { type: string; step: number }) => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + action.step };
    case 'decrement':
      return { count: state.count - action.step };
    case 'reset':
      return { count: 0 };
    default:
      throw new Error(`Неизвестное действие: ${action.type}`);
  }
};

interface SmartCounterProps {
  step?: number;
  theme?: 'light' | 'dark';
}

const SmartCounter = ({ step = 1, theme = 'light' }: SmartCounterProps) => {
  

  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>(theme);

 
  useEffect(() => {
    setCurrentTheme(theme);
  }, [theme]);

  const getInitialState = () => {
    try {
      const savedValue = localStorage.getItem('smart-counter-value');
      if (savedValue !== null) {
        return { count: parseInt(savedValue, 10) };
      }
    } catch (error) {
      console.error('Ошибка чтения из localStorage:', error);
    }
    return { count: 0 };
  };

  const [state, dispatch] = useReducer(counterReducer, null, getInitialState);

  const [secondsSinceLastAction, setSecondsSinceLastAction] = useState(0);
  
  const intervalRef = useRef<number | null>(null);


  useEffect(() => {
    console.log('SmartCounter смонтирован');
    return () => {
      console.log('SmartCounter размонтирован');
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

 
  useEffect(() => {
    localStorage.setItem('smart-counter-value', state.count.toString());
  }, [state.count]);


  

  useEffect(() => {
    document.title = `Счётчик: ${state.count}`;
  }, [state.count]);


  useEffect(() => {
    console.log(`Тема изменена на: ${currentTheme}`);
  }, [currentTheme]);


  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSecondsSinceLastAction(prev => prev + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []); 

  const handleIncrement = () => {
    dispatch({ type: 'increment', step });
    resetActivityTimer();
  };

  const handleDecrement = () => {
    dispatch({ type: 'decrement', step });
    resetActivityTimer();
  };

  const handleReset = () => {
    dispatch({ type: 'reset', step: 0 });
    resetActivityTimer();
  };

  const resetActivityTimer = () => {
    setSecondsSinceLastAction(0);
  };

  
  const toggleTheme = () => {
    setCurrentTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const containerStyle: React.CSSProperties = {
    padding: '20px',
    borderRadius: '8px',
    backgroundColor: currentTheme === 'dark' ? '#333' : '#f0f0f0',
    color: currentTheme === 'dark' ? '#fff' : '#000',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '300px',
    margin: '20px auto',
    textAlign: 'center',
    border: currentTheme === 'dark' ? '1px solid #555' : '1px solid #ccc',
    transition: 'background-color 0.3s, color 0.3s', 
  };

  const buttonStyle: React.CSSProperties = {
    margin: '5px',
    padding: '10px 15px',
    cursor: 'pointer',
    fontSize: '16px',
    backgroundColor: currentTheme === 'dark' ? '#555' : '#e0e0e0',
    color: currentTheme === 'dark' ? '#fff' : '#000',
    border: 'none',
    borderRadius: '4px',
  };

  const themeButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    marginTop: '10px',
    fontSize: '14px',
    padding: '8px 12px',
  };

  return (
    <div style={containerStyle}>
      <h2>Умный счётчик</h2>
      <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{state.count}</p>
      
      <div>
        <button onClick={handleDecrement} style={buttonStyle}>-</button>
        <button onClick={handleReset} style={buttonStyle}>Сброс</button>
        <button onClick={handleIncrement} style={buttonStyle}>+</button>
      </div>

     
      <button onClick={toggleTheme} style={themeButtonStyle}>
        Переключить тему на ({currentTheme === 'light' ? '🌙' : '☀️'})
      </button>

      <p style={{ marginTop: '15px', fontSize: '14px', opacity: 0.8 }}>
        Последнее действие: {secondsSinceLastAction} сек. назад
      </p>
      
      <p style={{ fontSize: '12px', marginTop: '10px' }}>
        Шаг: {step} | Тема: {currentTheme}
      </p>
    </div>
  );
};

export default SmartCounter;