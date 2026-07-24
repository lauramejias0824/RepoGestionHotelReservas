import mongoose from 'mongoose';

class DbClient {
  constructor() {
    this.connectDatabase();
  }

  async connectDatabase() {
    try {
      const queryString = `mongodb+srv://${process.env.USER_DB}:${process.env.PASSWORD_DB}@${process.env.SERVER_DB}/${process.env.DB_NAME}?appName=adopcionCluster`;
      await mongoose.connect(queryString);
      console.log('Connected to MongoDB');
    } catch (error) {
      console.error('Error connecting to MongoDB:', error);
    }
  }

  async disconnectDatabase() {
    try {
      await mongoose.disconnect();
      console.log('Disconnected from MongoDB');
    } catch (error) {
      console.error('Error disconnecting from MongoDB:', error);
    }
  }
}

export default new DbClient();
