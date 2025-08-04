import { NextResponse } from 'next/server';
import connectDB from '@/config/database';
import User from '@/models/User';

/**
 * POST /api/setup/owner
 * Manually create owner user (development only)
 */
export async function POST(request) {
    try {
        // Only allow in development
        if (process.env.NODE_ENV === 'production') {
            return NextResponse.json({
                success: false,
                message: 'Owner setup endpoint not available in production'
            }, { status: 403 });
        }

        await connectDB();

        const existingOwner = await User.findOne({ role: 'owner' });

        if (existingOwner) {
            return NextResponse.json({
                success: true,
                message: 'Owner user already exists',
                data: {
                    owner: {
                        id: existingOwner._id,
                        email: existingOwner.email,
                        name: existingOwner.getFullName(),
                        role: existingOwner.role
                    }
                }
            });
        }

        const ownerEmail = process.env.OWNER_EMAIL;
        const ownerPassword = process.env.OWNER_PASSWORD;
        const ownerFirstName = process.env.OWNER_FIRST_NAME || 'Admin';
        const ownerLastName = process.env.OWNER_LAST_NAME || 'User';

        if (!ownerEmail || !ownerPassword) {
            return NextResponse.json({
                success: false,
                message: 'Owner setup failed. Check environment variables.',
                requiredEnvVars: [
                    'OWNER_EMAIL',
                    'OWNER_PASSWORD',
                    'OWNER_FIRST_NAME (optional)',
                    'OWNER_LAST_NAME (optional)'
                ]
            }, { status: 400 });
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

        return NextResponse.json({
            success: true,
            message: 'Owner user setup completed',
            data: {
                owner: {
                    id: owner._id,
                    email: owner.email,
                    name: owner.getFullName(),
                    role: owner.role
                }
            }
        });

    } catch (error) {
        console.error('Setup endpoint error:', error);

        if (error.code === 11000) {
            return NextResponse.json({
                success: false,
                message: 'Owner user already exists (duplicate email)'
            }, { status: 409 });
        }

        return NextResponse.json({
            success: false,
            message: 'Setup failed',
            error: error.message
        }, { status: 500 });
    }
} 