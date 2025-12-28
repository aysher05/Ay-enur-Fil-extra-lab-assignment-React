import React from 'react';
import MyProfile from './components/MyProfile';
import ProductCard from './components/ProductCard';

function App() {
  return (
    <div className="App">
      <MyProfile />
   <div style={{ padding: '50px', backgroundColor: '#333', color: 'white', textAlign: 'center' }}>
        <h2>---  2. ÖDEV (PRODUCT CARD) ---</h2>
      </div>

      <ProductCard />
    </div>
  );
}

export default App;