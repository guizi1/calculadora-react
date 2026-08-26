import React, { useState } from 'react';
import Calculator from './components/Calculator';
import './App.css';

function App() {
    const [nome, setNome] = useState('');
    const [usuario, setUsuario] = useState('');

    const enviarNome = (event) => {
        event.preventDefault();

        if (nome.trim() !== '') {
            setUsuario(nome);
        }
    };

    return (
        <div className="App">
            <h1>Calculadora React</h1>

            {usuario === '' ? (
                <form className="name-form" onSubmit={enviarNome}>
                    <h2>Bem-vindo!</h2>

                    <p>Digite seu nome para começar a usar a calculadora.</p>

                    <input
                        className="name-input"
                        type="text"
                        placeholder="Seu nome"
                        value={nome}
                        onChange={(event) => setNome(event.target.value)}
                    />

                    <button className="name-button" type="submit">
                        Começar
                    </button>
                </form>
            ) : (
                <>
                    <h2>Olá, {usuario}!</h2>
                    <Calculator nome={usuario} />
                </>
            )}
        </div>
    );
}

export default App;