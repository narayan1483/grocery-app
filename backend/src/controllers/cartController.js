const db = require('../database/db');

// Mock User ID
const MOCK_USER_ID = 1;

/**
 * Helper to get or create a cart for the current user.
 */
async function getOrCreateUserCart(userId) {
  const carts = await db.read('carts');
  let cart = carts.find(c => c.userId === userId);
  
  if (!cart) {
    const newId = carts.length > 0 ? Math.max(...carts.map(c => c.id)) + 1 : 1;
    cart = { id: newId, userId };
    carts.push(cart);
    await db.write('carts', carts);
  }
  return cart;
}

/**
 * Retrieve the current cart and all its items with joined product information.
 */
async function getCart(req, res) {
  try {
    const cart = await getOrCreateUserCart(MOCK_USER_ID);
    const cartItems = await db.read('cartItems');
    const products = await db.read('products');

    // Filter items belonging to this cart
    const userCartItems = cartItems.filter(item => item.cartId === cart.id);

    // Join with product data
    const detailedItems = userCartItems.map(item => {
      const product = products.find(p => p.id === item.productId);
      return {
        id: item.id,
        productId: item.productId,
        quantity: item.quantity,
        product: product || null
      };
    }).filter(item => item.product !== null); // Filter out any items with deleted/missing products

    res.json({
      cartId: cart.id,
      userId: cart.userId,
      items: detailedItems
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Failed to retrieve cart details.' });
  }
}

/**
 * Add a product to the cart or increment quantity.
 */
async function addToCart(req, res) {
  try {
    const { productId, quantity } = req.body;
    const qtyToAdd = parseInt(quantity, 10) || 1;
    const prodId = parseInt(productId, 10);

    if (!prodId) {
      return res.status(400).json({ error: 'Product ID is required.' });
    }

    const products = await db.read('products');
    const product = products.find(p => p.id === prodId);

    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    if (product.stock <= 0) {
      return res.status(400).json({ error: 'Product is currently out of stock.' });
    }

    const cart = await getOrCreateUserCart(MOCK_USER_ID);
    const cartItems = await db.read('cartItems');

    // Check if the item already exists in the cart
    const existingItem = cartItems.find(item => item.cartId === cart.id && item.productId === prodId);

    if (existingItem) {
      const newQty = existingItem.quantity + qtyToAdd;
      if (newQty > product.stock) {
        return res.status(400).json({ 
          error: `Cannot add more items. Only ${product.stock} units are in stock, and you already have ${existingItem.quantity} in your cart.` 
        });
      }
      existingItem.quantity = newQty;
    } else {
      if (qtyToAdd > product.stock) {
        return res.status(400).json({ 
          error: `Cannot add that quantity. Only ${product.stock} units are available in stock.` 
        });
      }
      const newId = cartItems.length > 0 ? Math.max(...cartItems.map(item => item.id)) + 1 : 1;
      cartItems.push({
        id: newId,
        cartId: cart.id,
        productId: prodId,
        quantity: qtyToAdd
      });
    }

    await db.write('cartItems', cartItems);
    res.json({ message: 'Product added to cart successfully.' });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Failed to add item to cart.' });
  }
}

/**
 * Update cart item quantity.
 */
async function updateCartQuantity(req, res) {
  try {
    const prodId = parseInt(req.params.productId, 10);
    const { quantity } = req.body;
    const newQty = parseInt(quantity, 10);

    if (isNaN(newQty)) {
      return res.status(400).json({ error: 'Valid quantity is required.' });
    }

    const cart = await getOrCreateUserCart(MOCK_USER_ID);
    const cartItems = await db.read('cartItems');
    const existingItemIndex = cartItems.findIndex(item => item.cartId === cart.id && item.productId === prodId);

    if (existingItemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in your cart.' });
    }

    // If new quantity is 0 or less, remove the item
    if (newQty <= 0) {
      cartItems.splice(existingItemIndex, 1);
      await db.write('cartItems', cartItems);
      return res.json({ message: 'Item removed from cart successfully.' });
    }

    // Validate against product stock
    const products = await db.read('products');
    const product = products.find(p => p.id === prodId);

    if (!product) {
      return res.status(404).json({ error: 'Product associated with this cart item no longer exists.' });
    }

    if (newQty > product.stock) {
      return res.status(400).json({ 
        error: `Only ${product.stock} units of this product are in stock.` 
      });
    }

    cartItems[existingItemIndex].quantity = newQty;
    await db.write('cartItems', cartItems);
    res.json({ message: 'Cart updated successfully.' });
  } catch (error) {
    console.error('Error updating cart quantity:', error);
    res.status(500).json({ error: 'Failed to update cart quantity.' });
  }
}

/**
 * Remove an item from the cart.
 */
async function removeFromCart(req, res) {
  try {
    const prodId = parseInt(req.params.productId, 10);
    const cart = await getOrCreateUserCart(MOCK_USER_ID);
    const cartItems = await db.read('cartItems');

    const updatedCartItems = cartItems.filter(item => !(item.cartId === cart.id && item.productId === prodId));

    if (cartItems.length === updatedCartItems.length) {
      return res.status(404).json({ error: 'Item not found in your cart.' });
    }

    await db.write('cartItems', updatedCartItems);
    res.json({ message: 'Item removed from cart successfully.' });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Failed to remove item from cart.' });
  }
}

module.exports = {
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart
};
