import React from 'react';
import './HistoryModal.css'; // Importamos o CSS do modal

// Componente do Modal. Ele recebe duas "props" principais:
// 1. history: A lista (array) contendo o texto de todas as contas passadas
// 2. onClose: A função que vai fechar o modal quando clicarmos no 'X'
function HistoryModal({ history, onClose }) {
  return (
    // A div 'modal-overlay' é aquele fundo escuro que cobre a tela toda
    <div className="modal-overlay">
      
      {/* A div 'modal-content' é a caixa visível no meio */}
      <div className="modal-content">
        
        {/* Cabeçalho do modal */}
        <div className="modal-header">
          <h2>Histórico de Contas</h2>
          {/* Botão para fechar o modal. Ele chama a função onClose passada pelo Calculator.js */}
          <button className="close-button" onClick={onClose}>
            X
          </button>
        </div>

        {/* Lista de contas (Lista de exibição) */}
        <ul className="history-list">
          {/* Se a lista estiver vazia, mostramos uma mensagem simpática */}
          {history.length === 0 ? (
            <li className="empty-history">Nenhuma conta feita ainda!</li>
          ) : (
            /* Se tiver itens, usamos a função .map() do Javascript para transformar
               cada item de texto em um item de lista (<li>) do HTML */
            history.map((calculation, index) => (
              // Cada item de uma lista no React precisa de uma propriedade 'key' única, por isso passamos o 'index'
              <li key={index} className="history-item">
                {calculation}
              </li>
            ))
          )}
        </ul>

      </div>
    </div>
  );
}

export default HistoryModal;
