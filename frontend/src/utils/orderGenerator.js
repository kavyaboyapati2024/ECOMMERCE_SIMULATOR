import { randomInt, randomChoice, uuid, nowISO } from './randomUtils.js';

const ORDER_STATUSES = ['placed', 'processing', 'shipped', 'delivered', 'cancelled'];
const REASON_FOR_CANCELLED = ['Payment failed', 'Out of stock', 'Customer request'];

export function generateHourlyOrders({ products = [], users = [], hour = new Date() } = {}) {
  // Generate 1-100 orders per hour as per requirement
  const orderCount = randomInt(1, 100);
  const out = [];
  
  for (let i = 0; i < orderCount; i++) {
    const user = users.length ? randomChoice(users) : { id: `u-${randomInt(1000, 9999)}` };
    const itemsCount = randomInt(1, 5); // 1-5 items per order
    const items = [];
    
    for (let j = 0; j < itemsCount; j++) {
      const product = products.length ? randomChoice(products) : { 
        id: `p-${randomInt(100, 999)}`, 
        price: randomInt(100, 5000) 
      };
      items.push({ 
        productId: product.id, 
        quantity: randomInt(1, 3),
        price: product.price || randomInt(100, 5000)
      });
    }
    
    const orderTime = hour instanceof Date ? hour : new Date();
    
    // All new orders start with 'placed' status
    out.push({ 
      id: uuid(), 
      userId: user.id, 
      items, 
      status: 'placed',
      createdAt: orderTime.toISOString(),
      cancelReason: null
    });
  }
  
  return out;
}

export default generateHourlyOrders;