import Product from '../models/product.js';

class ProductRepository {
  async findAll() {
    return await Product.find();
  }

  async findById(id) {
    return await Product.findById(id);
  }

  async create(productData) {
    const product = new Product(productData);
    return await product.save();
  }

  async updateById(id, updateData) {
    return await Product.findByIdAndUpdate(id, updateData, { new: true });
  }

  async deleteById(id) {
    return await Product.findByIdAndDelete(id);
  }
}

export default new ProductRepository();