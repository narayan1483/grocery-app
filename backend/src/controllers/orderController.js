const db = require('../database/db');

// Mock User ID
const MOCK_USER_ID = 1;

/**
 * Handle checkout and place a new order.
 * Validates stock, calculates prices, creates orders and orderItems, decreases stock, and empties cart.
 */
async function checkout(req, res) {
  try {
    const { shippingDetails, paymentMethod } = req.body;

    if (!shippingDetails || !shippingDetails.name || !shippingDetails.address || !shippingDetails.email || !shippingDetails.phone) {
      return res.status(400).json({ error: 'Complete shipping details are required.' });
    }

    if (!paymentMethod) {
      return res.status(400).json({ error: 'Payment method is required.' });
    }

    // 1. Fetch user's cart
    const carts = await db.read('carts');
    const cart = carts.find(c => c.userId === MOCK_USER_ID);
    if (!cart) {
      return res.status(400).json({ error: 'No active cart found for this user.' });
    }

    // 2. Fetch cart items
    const cartItems = await db.read('cartItems');
    const userCartItems = cartItems.filter(item => item.cartId === cart.id);

    if (userCartItems.length === 0) {
      return res.status(400).json({ error: 'Your cart is empty. Add products before checking out.' });
    }

    // 3. Fetch products database for validation
    const products = await db.read('products');
    
    // Verify stock and calculate total price
    let totalAmount = 0;
    const validatedItems = [];

    for (const item of userCartItems) {
      const product = products.find(p => p.id === item.productId);
      
      if (!product) {
        return res.status(400).json({ error: `Product with ID ${item.productId} no longer exists.` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          error: `Insufficient stock for "${product.name}". Requested: ${item.quantity}, Available: ${product.stock}. Please update your cart.` 
        });
      }

      totalAmount += product.price * item.quantity;
      validatedItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
        productRef: product // Keep reference to deduct stock later
      });
    }

    // 4. Create the new order
    const orders = await db.read('orders');
    const newOrderId = orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 10001; // Nice 5-digit order numbers
    
    const newOrder = {
      id: newOrderId,
      userId: MOCK_USER_ID,
      status: 'Pending',
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      shippingName: shippingDetails.name,
      shippingAddress: shippingDetails.address,
      shippingEmail: shippingDetails.email,
      shippingPhone: shippingDetails.phone,
      paymentMethod,
      createdAt: new Date().toISOString()
    };

    // 5. Create Order Items
    const orderItems = await db.read('orderItems');
    let itemAutoId = orderItems.length > 0 ? Math.max(...orderItems.map(oi => oi.id)) + 1 : 1;

    const newOrderItems = validatedItems.map(item => {
      const orderItem = {
        id: itemAutoId++,
        orderId: newOrderId,
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      };
      orderItems.push(orderItem);
      return orderItem;
    });

    // 6. Deduct stock from products
    validatedItems.forEach(item => {
      item.productRef.stock -= item.quantity;
    });

    // 7. Clear cart items for this cart
    const remainingCartItems = cartItems.filter(item => item.cartId !== cart.id);

    // Save everything in order (simulated database transaction)
    await db.write('products', products);
    await db.write('orders', [...orders, newOrder]);
    await db.write('orderItems', orderItems);
    await db.write('cartItems', remainingCartItems);

    res.status(201).json({
      message: 'Order placed successfully!',
      order: {
        ...newOrder,
        items: newOrderItems.map(oi => {
          const prod = products.find(p => p.id === oi.productId);
          return {
            ...oi,
            product: prod
          };
        })
      }
    });

  } catch (error) {
    console.error('Error during checkout:', error);
    res.status(500).json({ error: 'An error occurred while processing your order.' });
  }
}

/**
 * Retrieve the order history for the current user.
 */
async function getOrderHistory(req, res) {
  try {
    const orders = await db.read('orders');
    const orderItems = await db.read('orderItems');
    const products = await db.read('products');

    // Get orders for mock user, sorted by most recent first
    const userOrders = orders
      .filter(o => o.userId === MOCK_USER_ID)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Join orderItems and product info for each order
    const detailedOrders = userOrders.map(order => {
      const items = orderItems
        .filter(oi => oi.orderId === order.id)
        .map(oi => {
          const product = products.find(p => p.id === oi.productId);
          return {
            id: oi.id,
            productId: oi.productId,
            quantity: oi.quantity,
            price: oi.price,
            product: product || null
          };
        });

      return {
        ...order,
        items
      };
    });

    res.json(detailedOrders);
  } catch (error) {
    console.error('Error retrieving order history:', error);
    res.status(500).json({ error: 'Failed to retrieve order history.' });
  }
}

/**
 * Get detailed view of a specific order by ID.
 */
async function getOrderById(req, res) {
  try {
    const orderId = parseInt(req.params.id, 10);
    const orders = await db.read('orders');
    const order = orders.find(o => o.id === orderId && o.userId === MOCK_USER_ID);

    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    const orderItems = await db.read('orderItems');
    const products = await db.read('products');

    const items = orderItems
      .filter(oi => oi.orderId === order.id)
      .map(oi => {
        const product = products.find(p => p.id === oi.productId);
        return {
          id: oi.id,
          productId: oi.productId,
          quantity: oi.quantity,
          price: oi.price,
          product: product || null
        };
      });

    res.json({
      ...order,
      items
    });
  } catch (error) {
    console.error('Error fetching order details:', error);
    res.status(500).json({ error: 'Failed to retrieve order details.' });
  }
}

module.exports = {
  checkout,
  getOrderHistory,
  getOrderById
};
