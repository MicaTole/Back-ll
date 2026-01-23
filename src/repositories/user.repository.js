import User from '../models/user.js';

class UserRepository {
  async findByEmail(email) {
    return await User.findOne({ email });
  }

  async findById(id) {
    return await User.findById(id);
  }

  async create(userData) {
    const user = new User(userData);
    return await user.save();
  }

  async updateById(id, updateData) {
    return await User.findByIdAndUpdate(id, updateData, { new: true });
  }

  async findByResetToken(token) {
    return await User.findOne({ resetToken: token, resetTokenExpiry: { $gt: Date.now() } });
  }
}

export default new UserRepository();