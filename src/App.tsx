import React from 'react';
import Dashboard from './components/Dashboard';
import { sampleOrders } from './data/sampleOrders';

function App() {
  return (
    <div className="App">
      <Dashboard initialOrders={sampleOrders} />
    </div>
  );
}

export default App;
