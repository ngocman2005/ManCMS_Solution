import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

// Providers
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Routes
import AppRoutes from './routes/AppRoutes';

// CSS Files
import './styles/global.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="d-flex flex-column min-vh-100 bg-light">
            <main className="flex-grow-1">
              <AppRoutes />
            </main>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;