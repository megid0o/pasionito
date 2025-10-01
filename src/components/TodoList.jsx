import { useState, useEffect } from 'react';
import { fakeTodoAPI } from '../fakeAPI'; 

const TodoList = ({ onSuccess, onError }) => { 
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log('🔵 useEffect: Компонент TodoList монтирован, загружаем задачи...');
        
        const loadTodos = async () => {
            try {
                setLoading(true);
                const data = await fakeTodoAPI.getTodos();
                setTodos(data);
                onSuccess('Задачи успешно загружены');
            } catch (error) {
                onError('Ошибка загрузки задач');
            } finally {
                setLoading(false);
            }
        };

        loadTodos();
    }, []); 

    
    useEffect(() => {
        console.log('🟡 useEffect: Задачи изменились, сохраняем в localStorage...', todos);
        
        if (todos.length > 0) {
            fakeTodoAPI.saveTodos(todos);
        }
    }, [todos]); 

    const addTodo = () => {
        if (newTodo.trim()) {
            setTodos([...todos, newTodo]);
            setNewTodo('');
            onSuccess('Задача добавлена');
        } else {
            onError('Задача не может быть пустой');
        }
    };

    const removeTodo = (index) => {
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
        onSuccess('Задача удалена');
    };

    if (loading) return <div>Загрузка задач...</div>;

    return (
        <div className="section">
            <h2>📝 Список дел</h2>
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
                        <button onClick={() => removeTodo(index)}>❌</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;