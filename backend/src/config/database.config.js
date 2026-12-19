import 'dotenv/config';

export const databaseConfig = {
  uri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/physics_lab',
};
