import Cart from '../models/cart.js';

class CartRepository {
  async findByUserId(userId) {
    return await Cart.findOne({ user: userId }).populate('items.product');
  }

  async create(cartData) {
    const cart = new Cart(cartData);
    return await cart.save();
  }

  async updateById(id, updateData) {
    return await Cart.findByIdAndUpdate(id, updateData, { new: true });
  }

  async addItem(userId, productId, quantity) {
    let cart = await this.findByUserId(userId);
    if (!cart) {
      cart = await this.create({ user: userId, items: [] });
    }
    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }
    cart.total = await this.calculateTotal(cart.items);
    return await cart.save();
  }

  async calculateTotal(items) {
    let total = 0;
    for (const item of items) {
      const product = await import('../models/product.js').then(m => m.default.findById(item.product));
      total += product.price * item.quantity;
    }
    return total;
  }
}

export default new CartRepository();