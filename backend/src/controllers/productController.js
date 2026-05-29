const db = require('../database/db');

/**
 * Get all products with optional filters (search query, category ID).
 */
async function getProducts(req, res) {
  try {
    const { search, category } = req.query;
    let products = await db.read('products');

    // Filter by category if specified
    if (category) {
      const categoryId = parseInt(category, 10);
      products = products.filter(p => p.categoryId === categoryId);
    }

    // Filter by search query (case-insensitive name or description match)
    if (search) {
      const query = search.toLowerCase().trim();
      products = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to retrieve products.' });
  }
}

/**
 * Get a single product by its unique ID.
 */
async function getProductById(req, res) {
  try {
    const id = parseInt(req.params.id, 10);
    const products = await db.read('products');
    const product = products.find(p => p.id === id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    res.status(500).json({ error: 'Failed to retrieve product details.' });
  }
}

/**
 * Get all product categories.
 */
async function getCategories(req, res) {
  try {
    const categories = await db.read('categories');
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to retrieve categories.' });
  }
}

module.exports = {
  getProducts,
  getProductById,
  getCategories
};
