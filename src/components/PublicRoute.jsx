import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function PublicRoute({ children }) {
    const { currentUser } = useAuth();

    // If the user is already logged in, redirect them to the dashboard
    if (currentUser) {
        return <Navigate to="/" replace />;
    }

    return children;
}
