import { randomInt, randomChoice, uuid, nowISO } from './randomUtils.js';

const RETURN_REASONS = [
  'Product damaged during delivery',
  'Wrong item received',
  'Product not as described',
  'Quality issues',
  'Changed my mind',
  'Defective product',
  'Better price available elsewhere',
  'Size/fit issues'
];

const REFUND_STATUSES = ['pending', 'processing', 'completed', 'failed'];

export function generateHourlyReturns({ orders = [], hour = new Date() } = {}) {
  // Only delivered orders that haven't been returned yet are eligible for returns
  // This includes ALL historical delivered orders, not just newly delivered ones
  const eligibleOrders = orders.filter(o => 
    o.status === 'delivered' && 
    !o.returned // Ensure order hasn't been returned already
  );
  
  if (eligibleOrders.length === 0) return [];
  
  // Generate 1-10 returns per hour, but never more than eligible orders
  const maxReturns = Math.min(10, eligibleOrders.length);
  const returnCount = randomInt(1, maxReturns);
  const out = [];
  const usedOrderIds = new Set();
  
  for (let i = 0; i < returnCount; i++) {
    // Select unique orders for returns
    const availableOrders = eligibleOrders.filter(o => !usedOrderIds.has(o.id));
    if (availableOrders.length === 0) break;
    
    const order = randomChoice(availableOrders);
    usedOrderIds.add(order.id);
    
    const item = randomChoice(order.items);
    const refundStatus = randomChoice(REFUND_STATUSES);
    const returnTime = hour instanceof Date ? hour : new Date();
    
    // Calculate refund amount
    const refundAmount = order.items.reduce((sum, item) => 
      sum + (item.price || 0) * item.quantity, 0
    );
    
    out.push({ 
      id: uuid(), 
      returnId: `RET-${String(Date.now() + i).slice(-8)}`,
      orderId: order.id,
      userId: order.userId,
      items: order.items,
      productId: item.productId, 
      reason: randomChoice(RETURN_REASONS),
      refundStatus,
      refundAmount,
      createdAt: returnTime.toISOString(),
      notes: 'Refund will be processed to original payment method within 5-7 business days.'
    });
  }
  
  return out;
}

export default generateHourlyReturns;