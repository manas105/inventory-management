import bcrypt from 'bcrypt';
import User from './model/User.js';
import dotenv from 'dotenv';
import connectDB from './db/connection.js';

dotenv.config();

const createTestUser = async () => {
  try {
    await connectDB();
    
    const testUser = {
      name: 'Test Admin',
      email: 'admin@example.com',
      password: await bcrypt.hash('admin123', 10),
      role: 'admin'
    };

    // Remove existing test user if any
    await User.deleteOne({ email: testUser.email });
    
    // Create new test user
    const user = new User(testUser);
    await user.save();
    
    console.log('Test user created successfully:');
    console.log('Email:', testUser.email);
    console.log('Password: admin123');
    process.exit(0);
  } catch (error) {
    console.error('Error creating test user:', error);
    process.exit(1);
  }
};

createTestUser();
