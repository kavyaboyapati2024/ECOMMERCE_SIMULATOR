import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Returns from './pages/Returns';
import Profile from './pages/Profile';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import { generateHourlyOrders } from './utils/orderGenerator';
import { generateHourlyReturns } from './utils/returnGenerator';
import { save, load } from './utils/localStorageHelper';
import productsData from './data/products.json';
import usersData from './data/users.json';

function App() {
  useEffect(() => {
    const HOUR_IN_MS = 3600000; // 1 hour in milliseconds
    
    // Auto-generation function
    const autoGenerate = () => {
      const currentOrders = load('shoppulse-orders', []);
      const currentReturns = load('shoppulse-returns', []);
      const now = new Date();
      
      // Update existing order statuses progressively: placed -> shipped -> delivered
      const progressedOrders = currentOrders.map(order => {
        if (order.returned || order.status === 'returned') {
          return order; // Don't modify returned orders
        }
        
        const orderAge = now.getTime() - new Date(order.createdAt).getTime();
        const minutesOld = orderAge / 60000; // Convert to minutes
        const hoursOld = orderAge / HOUR_IN_MS;
        
        // Progressive status updates: 20 min -> shipped, 1 hour -> delivered
        if (order.status === 'placed' && minutesOld >= 20) {
          return { ...order, status: 'shipped' };
        } else if (order.status === 'shipped' && hoursOld >= 1) {
          return { ...order, status: 'delivered' };
        }
        return order;
      });
      
      // Generate new orders (1-100 per hour)
      const newOrders = generateHourlyOrders({ 
        products: productsData, 
        users: usersData,
        hour: now
      });
      
      // Generate returns (1-10 per hour, from ALL delivered orders including historical ones)
      const newReturns = generateHourlyReturns({ 
        orders: [...progressedOrders, ...newOrders],
        hour: now
      });
      
      // Mark returned orders
      const returnedOrderIds = new Set(newReturns.map(r => r.orderId));
      const updatedOrders = [...progressedOrders, ...newOrders].map(order => ({
        ...order,
        status: returnedOrderIds.has(order.id) ? 'returned' : order.status,
        returned: returnedOrderIds.has(order.id)
      }));
      
      // Save updated data
      save('shoppulse-orders', updatedOrders);
      save('shoppulse-returns', [...currentReturns, ...newReturns]);
      save('shoppulse-last-generation', now.toISOString());
      
      console.log(`[ShopPulse Auto-Gen] Generated ${newOrders.length} orders and ${newReturns.length} returns at ${now.toLocaleString()}`);
    };
    
    // Initialize system data and resume timer
    const initializeSystem = () => {
      const existingOrders = load('shoppulse-orders', []);
      const existingReturns = load('shoppulse-returns', []);
      const lastGenerationStr = load('shoppulse-last-generation', null);
      const elapsedTimeStr = load('shoppulse-elapsed-time', '0');
      const now = new Date();
      
      // If no data exists, generate initial batch
      if (existingOrders.length === 0) {
        const initialOrders = generateHourlyOrders({ 
          products: productsData, 
          users: usersData,
          hour: now
        });
        save('shoppulse-orders', initialOrders);
        save('shoppulse-last-generation', now.toISOString());
        save('shoppulse-elapsed-time', '0');
        console.log('[ShopPulse] System initialized with initial orders');
        return HOUR_IN_MS; // Start fresh 1-hour timer
      }
      
      // Check if we need to generate immediately based on actual clock time
      if (lastGenerationStr) {
        const lastGeneration = new Date(lastGenerationStr);
        const timeSinceLastGen = now.getTime() - lastGeneration.getTime();
        
        if (timeSinceLastGen >= HOUR_IN_MS) {
          console.log(`[ShopPulse] Time passed since last generation: ${Math.round(timeSinceLastGen / 60000)} minutes. Generating now...`);
          autoGenerate();
          return HOUR_IN_MS; // Start fresh 1-hour timer after immediate generation
        }
        
        // Calculate remaining time based on actual clock time
        const remainingTime = HOUR_IN_MS - timeSinceLastGen;
        console.log(`[ShopPulse] ${Math.round(timeSinceLastGen / 60000)} minutes since last generation. Next generation in ${Math.round(remainingTime / 60000)} minutes`);
        return remainingTime;
      }
      
      // Fallback to elapsed time logic if no last generation timestamp
      const elapsedTime = parseInt(elapsedTimeStr, 10);
      const remainingTime = HOUR_IN_MS - elapsedTime;
      
      if (remainingTime > 0) {
        console.log(`[ShopPulse] Timer resumed: ${Math.round(remainingTime / 60000)} minutes until next generation (elapsed: ${Math.round(elapsedTime / 60000)} min)`);
        return remainingTime;
      } else {
        // If somehow elapsed time >= 1 hour, start fresh
        save('shoppulse-elapsed-time', '0');
        console.log('[ShopPulse] Starting fresh 1-hour timer');
        return HOUR_IN_MS;
      }
    };
    
    // Get initial delay and start the timer
    const initialDelay = initializeSystem();
    const startTime = Date.now();
    
    // Track elapsed time when component unmounts (server stops)
    const saveElapsedTime = () => {
      const currentElapsed = parseInt(load('shoppulse-elapsed-time', '0'), 10);
      const sessionElapsed = Date.now() - startTime;
      const totalElapsed = currentElapsed + sessionElapsed;
      
      // If total elapsed >= 1 hour, reset to 0 (new cycle)
      if (totalElapsed >= HOUR_IN_MS) {
        save('shoppulse-elapsed-time', '0');
      } else {
        save('shoppulse-elapsed-time', totalElapsed.toString());
      }
    };
    
    // Set timeout for the first generation after resuming
    const initialTimeout = setTimeout(() => {
      autoGenerate();
      save('shoppulse-elapsed-time', '0'); // Reset elapsed time after generation
      
      // Then continue with regular hourly intervals
      const interval = setInterval(() => {
        autoGenerate();
        save('shoppulse-elapsed-time', '0'); // Reset after each generation
      }, HOUR_IN_MS);
      
      // Store interval ID for cleanup
      window.__shoppulseInterval = interval;
    }, initialDelay);
    
    // Cleanup function
    return () => {
      saveElapsedTime(); // Save elapsed time when unmounting
      clearTimeout(initialTimeout);
      if (window.__shoppulseInterval) {
        clearInterval(window.__shoppulseInterval);
        delete window.__shoppulseInterval;
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
