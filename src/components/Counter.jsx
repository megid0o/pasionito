import { useState, useEffect } from 'react';

const Counter = () => {
  const [successCount, setSuccessCount] = useState(0);
  const [errorCount, setErrorCount] = useState(0);

  useEffect(() => {
    const savedSuccess = localStorage.getItem('successCount');
    const savedError = localStorage.getItem('errorCount');
    if (savedSuccess) setSuccessCount(parseInt(savedSuccess));
    if (savedError) setErrorCount(parseInt(savedError));
  }, []);

  useEffect(() => {
    localStorage.setItem('successCount', successCount.toString());
    localStorage.setItem('errorCount', errorCount.toString());
  }, [successCount, errorCount]);

  return (
    <div className="section">
      <h2>Счетчик операций</h2>
      <div className="counters">
        <div className="counter success">✅ Успехов: {successCount}</div>
        <div className="counter error">❌ Ошибок: {errorCount}</div>
      </div>
      <button onClick={() => { setSuccessCount(0); setErrorCount(0); }} className="reset-btn">
        Сбросить счетчики
      </button>
      <TodoList onSuccess={() => setSuccessCount(prev => prev + 1)} onError={() => setErrorCount(prev => prev + 1)} />
    </div>
  );
};


const TodoList = ({ onSuccess, onError }) => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, newTodo]);
      setNewTodo('');
      onSuccess();
    } else {
      onError();
    }
  };

  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
    onSuccess();
  };

  return (
    <div>
      <h3>Список дел</h3>
      <div className="input-group">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Новая задача..."
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Добавить</button>
      </div>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => removeTodo(index)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Counter;