import mongoose from 'mongoose';
import User from '../schemas/users.js';

class UsersModel {
  async create(user) {
    return await User.create(user);
  }

  
  async getOne(filter) {
    console.log('getOne filter:', filter);
    
          return await User.findOne(filter);
      }


  async getById(id) {
    return await User.findById(id);
    }

}    

export default new UsersModel();
