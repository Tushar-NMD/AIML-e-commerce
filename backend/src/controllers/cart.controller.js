import Cart from '../models/Cart.model.js';
import Product from '../models/Product.model.js';

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
export const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product', 'name price discountPrice images stock isActive');

    if (!cart) {
      // Create empty cart if doesn't exist
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    // Filter out inactive products or products with insufficient stock
    const validItems = cart.items.filter(item => {
      return item.product && item.product.isActive && item.product.stock >= item.quantity;
    });

    // Update cart if items were removed
    if (validItems.length !== cart.items.length) {
      cart.items = validItems;
      await cart.save();
    }

    res.status(200).json({
      success: true,
      data: { cart },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1, variant } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required',
      });
    }

    // Validate product
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    if (!product.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Product is not available',
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock} items available in stock`,
      });
    }

    // Get or create cart
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(item => {
      const isSameProduct = item.product.toString() === productId;
      const isSameVariant = 
        (!variant && !item.variant) ||
        (variant && item.variant && 
         item.variant.size === variant.size && 
         item.variant.color === variant.color);
      return isSameProduct && isSameVariant;
    });

    const price = product.discountPrice || product.price;

    if (existingItemIndex > -1) {
      // Update quantity if item exists
      const newQuantity = cart.items[existingItemIndex].quantity + quantity;

      if (product.stock < newQuantity) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.stock} items available in stock`,
        });
      }

      cart.items[existingItemIndex].quantity = newQuantity;
      cart.items[existingItemIndex].price = price;
    } else {
      // Add new item
      cart.items.push({
        product: productId,
        quantity,
        variant,
        price,
      });
    }

    await cart.save();

    // Populate cart before sending response
    await cart.populate('items.product', 'name price discountPrice images stock');

    res.status(200).json({
      success: true,
      message: 'Item added to cart',
      data: { cart },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:itemId
// @access  Private
export const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1',
      });
    }

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    const item = cart.items.id(req.params.itemId);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart',
      });
    }

    // Validate stock
    const product = await Product.findById(item.product);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock} items available in stock`,
      });
    }

    // Update quantity
    item.quantity = quantity;
    item.price = product.discountPrice || product.price;

    await cart.save();

    // Populate cart before sending response
    await cart.populate('items.product', 'name price discountPrice images stock');

    res.status(200).json({
      success: true,
      message: 'Cart updated successfully',
      data: { cart },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
// @access  Private
export const removeFromCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    const item = cart.items.id(req.params.itemId);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart',
      });
    }

    // Remove item using pull
    cart.items.pull(req.params.itemId);
    await cart.save();

    // Populate cart before sending response
    await cart.populate('items.product', 'name price discountPrice images stock');

    res.status(200).json({
      success: true,
      message: 'Item removed from cart',
      data: { cart },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
export const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Cart cleared successfully',
      data: { cart },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Merge guest cart with user cart
// @route   POST /api/cart/merge
// @access  Private
export const mergeCart = async (req, res, next) => {
  try {
    const { guestCartItems } = req.body;

    if (!guestCartItems || !Array.isArray(guestCartItems)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid guest cart data',
      });
    }

    // Get or create user cart
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    // Merge guest cart items
    for (const guestItem of guestCartItems) {
      const product = await Product.findById(guestItem.productId);

      if (!product || !product.isActive || product.stock < guestItem.quantity) {
        continue; // Skip invalid items
      }

      // Check if item already exists in user cart
      const existingItemIndex = cart.items.findIndex(item => {
        const isSameProduct = item.product.toString() === guestItem.productId;
        const isSameVariant = 
          (!guestItem.variant && !item.variant) ||
          (guestItem.variant && item.variant && 
           item.variant.size === guestItem.variant.size && 
           item.variant.color === guestItem.variant.color);
        return isSameProduct && isSameVariant;
      });

      const price = product.discountPrice || product.price;

      if (existingItemIndex > -1) {
        // Update quantity if item exists
        const newQuantity = cart.items[existingItemIndex].quantity + guestItem.quantity;
        if (product.stock >= newQuantity) {
          cart.items[existingItemIndex].quantity = newQuantity;
          cart.items[existingItemIndex].price = price;
        }
      } else {
        // Add new item
        cart.items.push({
          product: guestItem.productId,
          quantity: guestItem.quantity,
          variant: guestItem.variant,
          price,
        });
      }
    }

    await cart.save();

    // Populate cart before sending response
    await cart.populate('items.product', 'name price discountPrice images stock');

    res.status(200).json({
      success: true,
      message: 'Cart merged successfully',
      data: { cart },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Validate cart (check stock availability)
// @route   GET /api/cart/validate
// @access  Private
export const validateCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product', 'name price discountPrice stock isActive');

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    const issues = [];
    const validItems = [];

    for (const item of cart.items) {
      if (!item.product) {
        issues.push({
          itemId: item._id,
          issue: 'Product not found',
        });
        continue;
      }

      if (!item.product.isActive) {
        issues.push({
          itemId: item._id,
          productName: item.product.name,
          issue: 'Product is no longer available',
        });
        continue;
      }

      if (item.product.stock < item.quantity) {
        issues.push({
          itemId: item._id,
          productName: item.product.name,
          issue: `Only ${item.product.stock} items available`,
          requestedQuantity: item.quantity,
          availableStock: item.product.stock,
        });
        continue;
      }

      validItems.push(item);
    }

    // Update cart with valid items only
    if (issues.length > 0) {
      cart.items = validItems;
      await cart.save();
    }

    res.status(200).json({
      success: true,
      data: {
        isValid: issues.length === 0,
        issues,
        cart,
      },
    });
  } catch (error) {
    next(error);
  }
};
