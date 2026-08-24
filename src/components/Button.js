import React from 'react';
import './Button.css';

function Button({ label, onClick, type = 'number' }) {
  const getClassName = () => {
    switch(type) {
      case 'operator': return 'btn-operator';
      case 'function': return 'btn-function';
      case 'equals': return 'btn-equals';
      default: return 'btn-number';
    }
  };

  return (
    <button 
      className={`btn ${getClassName()}`} 
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;