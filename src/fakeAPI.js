export const fakeTodoAPI = {
  getTodos: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const saved = localStorage.getItem('todos');
        resolve(saved ? JSON.parse(saved) : ['Изучить React', 'Сделать проект', 'Изучить useEffect']);
      }, 500);
    });
  },
  
  saveTodos: (todos) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
        resolve(true);
      }, 300);
    });
  }
};

export const fakeShopAPI = {
  getProducts: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const saved = localStorage.getItem('products');
        resolve(saved ? JSON.parse(saved) : [
          { id: 1, name: 'Ноутбук', price: 50000 },
          { id: 2, name: 'Телефон', price: 25000 },
          { id: 3, name: 'Наушники', price: 5000 }
        ]);
      }, 500);
    });
  }
};