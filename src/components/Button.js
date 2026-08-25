import React from 'react';
import './Button.css';

function Button({ label, onClick, type = 'number', isActive = false }) {
  
  const getClassName = () => {
    if (type === 'operator') {
      return 'btn-operator';
    } else if (type === 'function') {
      return 'btn-function';
    } else if (type === 'equals') {
      return 'btn-equals';
    } else {
      return 'btn-number';
    }
  };

  let activeClass = '';
  if (isActive === true) {
    activeClass = ' active';
  }

  return (
    <button 
      className={`btn ${getClassName()}${activeClass}`} 
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;