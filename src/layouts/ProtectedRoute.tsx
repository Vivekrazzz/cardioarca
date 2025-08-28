// src/layouts/ProtectedRoute.tsx
import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

interface ProtectedRouteProps {
    allowedRole: 'patient' | 'doctor'
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRole }) => {
    const token = localStorage.getItem('access_token')
    const role = localStorage.getItem('role')

    if (!token) {
        // Not logged in
        return (
            <Navigate
                to="/login"
                replace
            />
        )
    }

    if (role !== allowedRole) {
        // Logged in but wrong role
        return (
            <Navigate
                to={`/${role}/dashboard`}
                replace
            />
        )
    }

    return <Outlet /> // Render nested routes
}
