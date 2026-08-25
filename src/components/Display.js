import React from 'react';
import './Display.css';

// Componente simples (também chamado de componente "burro" ou "apresentacional")
// A única responsabilidade dele é mostrar o que recebe na tela.
// Ele recebe uma "prop" (propriedade) chamada `value` que é passada pelo componente pai (Calculator)
function Display({ value }) {
  return (
    <div className="display">
      {/* Aqui estamos injetando o valor da variável "value" dentro do HTML usando as chaves {} */}
      <span className="display-value">{value}</span>
    </div>
  );
}

export default Display;