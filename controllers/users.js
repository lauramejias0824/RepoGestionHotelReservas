import usersModel from '../models/users.js';
import bcrypt from 'bcrypt';
import { generateToken } from '../helpers/authentication.js';
import e from 'express';

class UsersController {
  
    async register(req, res) {
    try {
      const { name, email, password, role } = req.body;

      const existingUser = await usersModel.getOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }

      if (!password || password.trim().length < 8) {
        return res.status(400).json({ message: 'Password must be at least 8 characters' });
      }
      const passwordHash = await bcrypt.hash(password, 10);
      const data = await usersModel.create({
        name,
        email,
        password: passwordHash,
        role
      });

      res.status(201).json(data);
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: 'Error creating user',
        error: error.message || error
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      console.log(email, password);
      const user = await usersModel.getOne({ email });
      console.log(user);
      if (!user) {
        return res.status(400).json({ message: 'User does not exist' });
      }

      const isCorrect = await bcrypt.compare(password, user.password);
      if (!isCorrect) {
        return res.status(400).json({ message: 'Incorrect password' });
      }

      const token = generateToken(email);
      return res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error logging in' });
    }
  }


  async profile(req, res) {
    try {
      const data = await usersModel.getOne({ email: req.userEmail });
      if (!data) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.status(200).json(data);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching profile' });
    }
  }
}

export default new UsersController();
