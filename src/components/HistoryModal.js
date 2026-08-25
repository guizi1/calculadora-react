import React from 'react';
import './HistoryModal.css';

function HistoryModal({ history, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Histórico de Contas</h2>
          <button className="close-button" onClick={onClose}>
            X
          </button>
        </div>

        <ul className="history-list">
          {history.length === 0 ? (
            <li className="empty-history">Nenhuma conta feita ainda!</li>
          ) : (
            history.map((calculation, index) => (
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
