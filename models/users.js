import User from '../schemas/users.js';

class UsersModel {
  async create(user) {
    return await User.create(user);
  }

  async getOne(filter) {
    return await User.findOne(filter);
  }
}

export default new UsersModel();
