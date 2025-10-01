import { useState, useEffect } from 'react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    const savedCart = localStorage.getItem('cart');
    
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      const defaultProducts = [
        { id: 1, name: 'Ноутбук', price: 50000 },
        { id: 2, name: 'Телефон', price: 25000 },
        { id: 3, name: 'Наушники', price: 5000 }
      ];
      setProducts(defaultProducts);
      localStorage.setItem('products', JSON.stringify(defaultProducts));
    }
    
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    const newTotal = products.reduce((sum, product) => {
      return sum + (product.price * (cart[product.id] || 0));
    }, 0);
    setTotal(newTotal);
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart, products]);

  const addToCart = (productId) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };

  const removeFromCart = (productId) => {
    if (cart[productId] > 1) {
      setCart(prev => ({
        ...prev,
        [productId]: prev[productId] - 1
      }));
    } else {
      const newCart = { ...cart };
      delete newCart[productId];
      setCart(newCart);
    }
  };

  return (
    <div className="section">
      <h2>Магазин</h2>
      
      <div className="products">
        {products.map(product => (
          <div key={product.id} className="product">
            <h3>{product.name}</h3>
            <p>Цена: {product.price}₽</p>
            <div className="product-controls">
              <button onClick={() => removeFromCart(product.id)}>-</button>
              <span>В корзине: {cart[product.id] || 0}</span>
              <button onClick={() => addToCart(product.id)}>+</button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="total-section">
        <h3>Общая сумма: {total}₽</h3>
      </div>
    </div>
  );
};

export default Shop;