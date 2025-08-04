import mongoose from 'mongoose';
import User from '@/models/User';

const MONGODB_URI = process.env.MONGO_STRING;

if (!MONGODB_URI) {
    console.error('❌ MONGO_STRING environment variable is not set!');
    console.error('📝 Please create a .env.local file with the following variables:');
    console.error('   MONGO_STRING=mongodb://localhost:27017/appledot-studio');
    console.error('   JWT_SECRET=your-secret-key');
    console.error('   OWNER_EMAIL=admin@appledotstudio.com');
    console.error('   OWNER_PASSWORD=your-password');
    throw new Error('Please define the MONGO_STRING environment variable inside .env.local');
}

// Global variable to cache the connection
let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

/**
 * Create owner user if one doesn't exist
 */
async function setupOwnerUser() {
    try {
        const existingOwner = await User.findOne({ role: 'owner' });

        if (existingOwner) {
            console.log('✅ Owner user already exists');
            return existingOwner;
        }

        const ownerEmail = process.env.OWNER_EMAIL;
        const ownerPassword = process.env.OWNER_PASSWORD;
        const ownerFirstName = process.env.OWNER_FIRST_NAME || 'Admin';
        const ownerLastName = process.env.OWNER_LAST_NAME || 'User';

        if (!ownerEmail || !ownerPassword) {
            console.log('⚠️  Owner setup skipped: Missing OWNER_EMAIL or OWNER_PASSWORD in environment variables');
            console.log('📝 To create an owner user, add these to your .env.local file:');
            console.log('   OWNER_EMAIL=admin@appledotstudio.com');
            console.log('   OWNER_PASSWORD=your-secure-password');
            console.log('   OWNER_FIRST_NAME=Admin (optional)');
            console.log('   OWNER_LAST_NAME=User (optional)');
            return null;
        }

        const owner = new User({
            firstName: ownerFirstName,
            lastName: ownerLastName,
            email: ownerEmail.toLowerCase(),
            password: ownerPassword,
            role: 'owner',
            isActive: true,
            emailVerified: true
        });

        await owner.save();
        console.log('✅ Owner user created successfully!');
        console.log(`📧 Email: ${ownerEmail}`);
        console.log(`👤 Name: ${ownerFirstName} ${ownerLastName}`);
        console.log(`🔑 Role: Owner`);
        return owner;

    } catch (error) {
        console.error('❌ Error creating owner user:', error.message);
        if (error.code === 11000) {
            console.log('ℹ️  Owner user already exists (duplicate email)');
        }
        return null;
    }
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
async function connectDB() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
            maxPoolSize: 10, // Maintain up to 10 socket connections
            serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
            socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
            family: 4 // Use IPv4, skip trying IPv6
        };

        cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
            console.log('✅ Connected to MongoDB');
            return mongoose;
        }).catch((error) => {
            console.error('❌ Failed to connect to MongoDB:', error.message);
            console.error('📝 Please check:');
            console.error('   1. MongoDB is running');
            console.error('   2. MONGO_STRING is correct in .env.local');
            console.error('   3. Network connectivity');
            throw error;
        });
    }

    try {
        cached.conn = await cached.promise;

        // Initialize server setup after first connection
        if (!global.serverInitialized) {
            global.serverInitialized = true;
            console.log('🚀 Initializing AppleDot Studio Partner Center...');

            // Setup owner user
            await setupOwnerUser();

            console.log('✅ Server initialization complete!');
        }

    } catch (e) {
        cached.promise = null;
        console.error('❌ Database connection failed:', e.message);
        throw e;
    }

    return cached.conn;
}

export default connectDB; 