import React, { useState } from 'react';
import Display from './Display';
import Button from './Button';
import HistoryModal from './HistoryModal';
import './Calculator.css';

function Calculator({ nome }) {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [history, setHistory] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForNewValue === true) {
      setDisplay(String(digit));
      setWaitingForNewValue(false);
    } else {
      if (display === '0') {
        setDisplay(String(digit));
      } else {
        setDisplay(display + digit);
      }
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue === true) {
      setDisplay('0.');
      setWaitingForNewValue(false);
      return;
    }
    
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const performOperation = (op) => {
    const currentValue = parseFloat(display);
    
    if (previousValue !== null && waitingForNewValue === false) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      
      const calculationText = `${nome}: ${previousValue} ${operation} ${currentValue} = ${result}`;
      setHistory([calculationText, ...history]);

      setPreviousValue(result);
    } else {
      setPreviousValue(currentValue);
    }
    
    setOperation(op);
    setWaitingForNewValue(true);
  };

  const calculate = (numero1, numero2, op) => {
    if (op === '+') {
      return numero1 + numero2;
    } else if (op === '-') {
      return numero1 - numero2;
    } else if (op === '×') {
      return numero1 * numero2;
    } else if (op === '÷') {
      return numero1 / numero2;
    } else {
      return numero2;
    }
  };

  const calculateResult = () => {
    const currentValue = parseFloat(display);
    
    if (previousValue !== null && operation !== null) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      
      const calculationText = `${nome}: ${previousValue} ${operation} ${currentValue} = ${result}`;
      setHistory([calculationText, ...history]);

      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const clearAll = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const clearLast = () => {
    if (display.length === 1) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const toggleSign = () => {
    const current = parseFloat(display);
    setDisplay(String(current * -1));
  };

  const percentage = () => {
    const current = parseFloat(display);
    setDisplay(String(current / 100));
  };

  return (
    <div className="calculator">
      <button className="history-button" onClick={() => setIsHistoryOpen(true)}>
        Ver Histórico 🕒
      </button>

      <Display value={display} />
      
      <div className="buttons-grid">
        <Button label="C" onClick={clearAll} type="function" />
        <Button label="⌫" onClick={clearLast} type="function" />
        <Button label="%" onClick={percentage} type="function" />
        <Button label="÷" onClick={() => performOperation('÷')} type="operator" isActive={operation === '÷'} />
        
        <Button label="7" onClick={() => inputDigit(7)} type="number" />
        <Button label="8" onClick={() => inputDigit(8)} type="number" />
        <Button label="9" onClick={() => inputDigit(9)} type="number" />
        <Button label="×" onClick={() => performOperation('×')} type="operator" isActive={operation === '×'} />
        
        <Button label="4" onClick={() => inputDigit(4)} type="number" />
        <Button label="5" onClick={() => inputDigit(5)} type="number" />
        <Button label="6" onClick={() => inputDigit(6)} type="number" />
        <Button label="-" onClick={() => performOperation('-')} type="operator" isActive={operation === '-'} />
        
        <Button label="1" onClick={() => inputDigit(1)} type="number" />
        <Button label="2" onClick={() => inputDigit(2)} type="number" />
        <Button label="3" onClick={() => inputDigit(3)} type="number" />
        <Button label="+" onClick={() => performOperation('+')} type="operator" isActive={operation === '+'} />
        
        <Button label="±" onClick={toggleSign} type="function" />
        <Button label="0" onClick={() => inputDigit(0)} type="number" />
        <Button label="." onClick={inputDecimal} type="function" />
        <Button label="=" onClick={calculateResult} type="equals" />
      </div>

      {isHistoryOpen === true && (
        <HistoryModal 
          history={history} 
          onClose={() => setIsHistoryOpen(false)} 
        />
      )}
    </div>
  );
}

export default Calculator;