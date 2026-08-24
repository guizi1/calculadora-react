import React, { useState } from 'react';
import Display from './Display';
import Button from './Button';
import './Calculator.css';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForNewValue) {
      setDisplay(String(digit));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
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
    
    if (previousValue !== null && !waitingForNewValue) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    } else {
      setPreviousValue(currentValue);
    }
    
    setOperation(op);
    setWaitingForNewValue(true);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return a / b;
      default: return b;
    }
  };

  const calculateResult = () => {
    const currentValue = parseFloat(display);
    
    if (previousValue !== null && operation !== null) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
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
    setDisplay(String(-current));
  };

  const percentage = () => {
    const current = parseFloat(display);
    setDisplay(String(current / 100));
  };

  return (
    <div className="calculator">
      <Display value={display} />
      
      <div className="buttons-grid">
        <Button label="C" onClick={clearAll} type="function" />
        <Button label="⌫" onClick={clearLast} type="function" />
        <Button label="%" onClick={percentage} type="function" />
        <Button label="÷" onClick={() => performOperation('÷')} type="operator" />
        
        <Button label="7" onClick={() => inputDigit(7)} type="number" />
        <Button label="8" onClick={() => inputDigit(8)} type="number" />
        <Button label="9" onClick={() => inputDigit(9)} type="number" />
        <Button label="×" onClick={() => performOperation('×')} type="operator" />
        
        <Button label="4" onClick={() => inputDigit(4)} type="number" />
        <Button label="5" onClick={() => inputDigit(5)} type="number" />
        <Button label="6" onClick={() => inputDigit(6)} type="number" />
        <Button label="-" onClick={() => performOperation('-')} type="operator" />
        
        <Button label="1" onClick={() => inputDigit(1)} type="number" />
        <Button label="2" onClick={() => inputDigit(2)} type="number" />
        <Button label="3" onClick={() => inputDigit(3)} type="number" />
        <Button label="+" onClick={() => performOperation('+')} type="operator" />
        
        <Button label="±" onClick={toggleSign} type="function" />
        <Button label="0" onClick={() => inputDigit(0)} type="number" />
        <Button label="." onClick={inputDecimal} type="function" />
        <Button label="=" onClick={calculateResult} type="equals" />
      </div>
    </div>
  );
}

export default Calculator;