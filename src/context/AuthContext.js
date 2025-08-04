"use client";
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for existing token and user on app load
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            try {
                setToken(storedToken);
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error('Error parsing stored user data:', error);
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            }
        }

        setLoading(false);
    }, []);

    const login = (userData, userToken) => {
        setUser(userData);
        setToken(userToken);
        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/signin';
    };

    const updateUser = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const isAuthenticated = () => {
        return !!token && !!user;
    };

    const hasRole = (role) => {
        return user?.role === role;
    };

    const hasPermission = (permission) => {
        if (!user) return false;

        // Owner has all permissions
        if (user.role === 'owner') return true;

        // Team members have specific permissions
        if (user.role === 'team' && user.permissions) {
            return user.permissions.includes(permission);
        }

        return false;
    };

    const canAccess = (resource) => {
        if (!user) return false;

        // Owner has access to everything
        if (user.role === 'owner') return true;

        // Team members have access based on their permissions
        if (user.role === 'team') {
            const permissionMap = {
                'creators': 'manage_creators',
                'campaigns': 'manage_campaigns',
                'analytics': 'view_analytics',
                'users': 'manage_users',
                'finance': 'manage_finance',
                'content': 'manage_content'
            };
            return hasPermission(permissionMap[resource]);
        }

        // Creators have limited access
        if (user.role === 'creator') {
            return ['profile', 'campaigns', 'analytics', 'earnings'].includes(resource);
        }

        // Sellers have limited access
        if (user.role === 'seller') {
            return ['profile', 'campaigns', 'analytics', 'creators'].includes(resource);
        }

        return false;
    };

    const getUserType = () => {
        return user?.role || null;
    };

    const isOwner = () => hasRole('owner');
    const isCreator = () => hasRole('creator');
    const isSeller = () => hasRole('seller');
    const isTeam = () => hasRole('team');

    const value = {
        user,
        token,
        loading,
        login,
        logout,
        updateUser,
        isAuthenticated,
        hasRole,
        hasPermission,
        canAccess,
        getUserType,
        isOwner,
        isCreator,
        isSeller,
        isTeam
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
} 