import { useState } from 'react';
import Counter from './components/Counter';
import Shop from './components/Shop';
import './styles.css';

function App() {
  const [currentView, setCurrentView] = useState('todos');

  return (
    <div className="app">
      <header>
        <h1>React Todo & Shop</h1>
        <nav>
          <button 
            onClick={() => setCurrentView('todos')}
            className={currentView === 'todos' ? 'active' : ''}
          >
            Список дел
          </button>
          <button 
            onClick={() => setCurrentView('shop')}
            className={currentView === 'shop' ? 'active' : ''}
          >
            Магазин
          </button>
        </nav>
      </header>

      <main>
        {currentView === 'todos' && <Counter />}
        {currentView === 'shop' && <Shop />}
      </main>
    </div>
  );
}

export default App;