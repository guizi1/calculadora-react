import React, { useState } from 'react';
import Display from './Display';
import Button from './Button';
import HistoryModal from './HistoryModal';
import './Calculator.css';

function Calculator() {
  // useState é um "Hook" do React. Ele permite que variáveis mudem de valor
  // e façam a tela atualizar automaticamente quando isso acontece.
  // A estrutura é: const [variavel, funcaoParaMudarAVariavel] = useState(valorInicial);

  // 'display' é o que aparece na tela da calculadora (começa com '0')
  const [display, setDisplay] = useState('0');
  
  // 'previousValue' guarda o primeiro número digitado antes de você escolher uma operação (ex: +, -)
  const [previousValue, setPreviousValue] = useState(null);
  
  // 'operation' guarda a operação matemática que foi clicada (+, -, ×, ÷)
  const [operation, setOperation] = useState(null);
  
  // 'waitingForNewValue' é como um sinal de trânsito. Se for 'true', significa que
  // o usuário já clicou numa operação e o próximo número digitado deve APAGAR o 
  // que está na tela e começar um número novo.
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  // 'history' guarda a lista de contas que já fizemos
  const [history, setHistory] = useState([]);
  
  // 'isHistoryOpen' controla se a tela (modal) de histórico está aparecendo ou não
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Função chamada sempre que o usuário clica em um botão de NÚMERO (0 a 9)
  const inputDigit = (digit) => {
    // Se a calculadora estiver esperando um número novo (logo após clicar num operador)
    if (waitingForNewValue === true) {
      setDisplay(String(digit)); // Substitui o display pelo dígito novo
      setWaitingForNewValue(false); // Agora não está mais esperando, pode continuar digitando
    } else {
      // Se for apenas o zero inicial, substitui pelo dígito. Senão, junta os números (ex: '1' + '2' = '12')
      if (display === '0') {
        setDisplay(String(digit));
      } else {
        setDisplay(display + digit);
      }
    }
  };

  // Função chamada ao clicar no ponto (.) decimal
  const inputDecimal = () => {
    // Se acabou de apertar uma operação, começamos com "0."
    if (waitingForNewValue === true) {
      setDisplay('0.');
      setWaitingForNewValue(false);
      return; // Para a função aqui
    }
    
    // Se o display já tiver um ponto (ex: 1.5), não faz nada (não podemos ter 1.5.5)
    // O sinal "!" significa "NÃO". Ou seja: se o display NÃO inclui um ponto...
    if (!display.includes('.')) {
      setDisplay(display + '.'); // Adiciona o ponto ao final
    }
  };

  // Função chamada quando clicamos em um operador matemático (+, -, ×, ÷)
  const performOperation = (op) => {
    const currentValue = parseFloat(display); // Converte o texto da tela para número de verdade
    
    // Se já havia um número anterior salvo e não estamos apenas digitando, calcula o resultado primeiro!
    if (previousValue !== null && waitingForNewValue === false) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result)); // Mostra o resultado parcial na tela
      
      // Cria o texto da conta que acabou de ser feita
      const calculationText = `${previousValue} ${operation} ${currentValue} = ${result}`;
      // Salva essa nova conta no início da lista de histórico
      setHistory([calculationText, ...history]);

      setPreviousValue(result);   // Salva esse resultado como "número anterior"
    } else {
      // Se for a primeira operação, apenas salva o número que estava na tela
      setPreviousValue(currentValue);
    }
    
    // Salva qual foi a operação clicada
    setOperation(op);
    // Diz para a calculadora que o próximo número digitado será um novo valor
    setWaitingForNewValue(true);
  };

  // Função que faz a conta matemática de verdade
  // Substituímos o switch/case por if/else para ficar mais simples para iniciantes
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
      return numero2; // Caso algo dê errado, retorna o último número
    }
  };

  // Função chamada quando aperta o botão de igual (=)
  const calculateResult = () => {
    const currentValue = parseFloat(display);
    
    // Só faz a conta se tiver um número anterior e uma operação definida
    if (previousValue !== null && operation !== null) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result)); // Mostra o resultado final na tela
      
      // Salva a conta concluída no histórico
      const calculationText = `${previousValue} ${operation} ${currentValue} = ${result}`;
      setHistory([calculationText, ...history]);

      // Zera o estado para que uma nova conta possa começar
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  // Função para limpar tudo (botão C)
  const clearAll = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  // Função para apagar apenas o último número digitado (botão ⌫)
  const clearLast = () => {
    // Se a tela tem apenas 1 caractere (ex: '5'), zera ela.
    if (display.length === 1) {
      setDisplay('0');
    } else {
      // Senão, tira a última letra da palavra (ex: de '152' vira '15')
      // O método 'slice(0, -1)' corta o texto do início até a penúltima letra
      setDisplay(display.slice(0, -1));
    }
  };

  // Função para inverter o sinal (botão ±), ex: de 5 para -5
  const toggleSign = () => {
    const current = parseFloat(display);
    setDisplay(String(current * -1)); // Multiplica por -1 para inverter
  };

  // Função para calcular porcentagem básica
  const percentage = () => {
    const current = parseFloat(display);
    setDisplay(String(current / 100));
  };

  // Aqui é onde o HTML do componente é retornado (isso se chama JSX)
  return (
    <div className="calculator">
      
      {/* Botão de abrir histórico */}
      <button className="history-button" onClick={() => setIsHistoryOpen(true)}>
        Ver Histórico 🕒
      </button>

      {/* O componente Display recebe o que está salvo na variável 'display' */}
      <Display value={display} />
      
      <div className="buttons-grid">
        {/* Primeiras linhas de funções no topo */}
        {/* Passamos o label (texto), o onClick (a função) e o type (estilo visual) */}
        <Button label="C" onClick={clearAll} type="function" />
        <Button label="⌫" onClick={clearLast} type="function" />
        <Button label="%" onClick={percentage} type="function" />
        
        {/* Na operação de divisão, perceba que usamos uma arrow function: () => performOperation('÷') */}
        {/* Isso é para que a função não execute sozinha assim que a página carregar, mas sim só ao clicar. */}
        {/* A propriedade 'isActive' checa se essa operação é a atual, para mudar a cor do botão! */}
        <Button label="÷" onClick={() => performOperation('÷')} type="operator" isActive={operation === '÷'} />
        
        {/* Linha dos números 7, 8, 9 */}
        <Button label="7" onClick={() => inputDigit(7)} type="number" />
        <Button label="8" onClick={() => inputDigit(8)} type="number" />
        <Button label="9" onClick={() => inputDigit(9)} type="number" />
        <Button label="×" onClick={() => performOperation('×')} type="operator" isActive={operation === '×'} />
        
        {/* Linha dos números 4, 5, 6 */}
        <Button label="4" onClick={() => inputDigit(4)} type="number" />
        <Button label="5" onClick={() => inputDigit(5)} type="number" />
        <Button label="6" onClick={() => inputDigit(6)} type="number" />
        <Button label="-" onClick={() => performOperation('-')} type="operator" isActive={operation === '-'} />
        
        {/* Linha dos números 1, 2, 3 */}
        <Button label="1" onClick={() => inputDigit(1)} type="number" />
        <Button label="2" onClick={() => inputDigit(2)} type="number" />
        <Button label="3" onClick={() => inputDigit(3)} type="number" />
        <Button label="+" onClick={() => performOperation('+')} type="operator" isActive={operation === '+'} />
        
        {/* Última linha inferior */}
        <Button label="±" onClick={toggleSign} type="function" />
        <Button label="0" onClick={() => inputDigit(0)} type="number" />
        <Button label="." onClick={inputDecimal} type="function" />
        
        {/* Botão de Igual, repare que passamos a função direto, sem o () => 
            pois ela não precisa de parâmetros extras */}
        <Button label="=" onClick={calculateResult} type="equals" />
      </div>

      {/* Renderiza o Modal apenas se isHistoryOpen for verdadeiro */}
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