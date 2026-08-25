import React from 'react';
import './Button.css';

// O componente Button recebe 4 "props" (parâmetros passados pelo componente pai):
// 1. label: o texto ou símbolo do botão (ex: '7', '+', '=')
// 2. onClick: a função que será executada quando o usuário clicar neste botão
// 3. type: o tipo do botão (para aplicarmos estilos CSS diferentes). Se nada for passado, o padrão é 'number'
// 4. isActive: um valor verdadeiro ou falso para saber se o botão de operação está selecionado (pressionado)
function Button({ label, onClick, type = 'number', isActive = false }) {
  
  // Função auxiliar para decidir qual classe CSS o botão vai receber com base no 'type'
  // Substituímos o "switch" por "if/else" para ficar mais fácil para um iniciante ler
  const getClassName = () => {
    if (type === 'operator') {
      return 'btn-operator'; // Cor para as operações (+, -, etc)
    } else if (type === 'function') {
      return 'btn-function'; // Cor para as funções extras (C, %, etc)
    } else if (type === 'equals') {
      return 'btn-equals';   // Cor para o botão de igual (=)
    } else {
      return 'btn-number';   // Cor padrão para os números
    }
  };

  // Se 'isActive' for verdadeiro, adicionamos a classe CSS 'active' para destacar o botão.
  // Senão, não adicionamos nada.
  let activeClass = '';
  if (isActive === true) {
    activeClass = ' active';
  }

  return (
    <button 
      // Juntamos a classe padrão 'btn' com a classe do tipo (ex: 'btn-number') e a classe 'active' (se existir)
      className={`btn ${getClassName()}${activeClass}`} 
      // Quando o botão for clicado, chamamos a função onClick que recebemos nas props
      onClick={onClick}
    >
      {/* Renderiza o texto do botão */}
      {label}
    </button>
  );
}

export default Button;