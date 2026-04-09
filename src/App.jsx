import './App.css';
import ProfileCard from './components/ProfileCard';
import { Alert, Panel } from './components/Card';
import UserList from './components/UserList';
import ProductCatalog from './components/ProductCatalog';

function App() {
  const users = [
    { id: 1, name: "Alice", isActive: true },
    { id: 2, name: "Bob", isActive: false },
    { id: 3, name: "Charlie", isActive: true }
  ];

  const products = [
    { id: 1, name: "iPhone 15", category: "Tech", inStock: true, count: 12, isActive: true },
    { id: 2, name: "MacBook", category: "Tech", inStock: false, count: 0, isActive: false }
  ];

  return (
    <div className="container">
      <h1>React Assignment</h1>
      <ProfileCard age={30} isOnline={true} role="Admin" />
      <Alert />
      <Panel />
      <UserList users={users} />
      <ProductCatalog products={products} category="Tech" />
    </div>
  );
}

export default App;
