// src/layouts/PrivateRoute.tsx
import { Navigate, Outlet, useLocation } from 'react-router-dom'

const PrivateRoute = () => {
    const location = useLocation()

    // Check if user is logged in
    const accessToken = localStorage.getItem('access_token')
    const role = localStorage.getItem('role') // 'patient' or 'doctor'

    if (!accessToken) {
        // Not logged in → redirect to login
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        )
    }

    // Role-based redirect logic
    if (location.pathname.startsWith('/doctor') && role !== 'doctor') {
        return (
            <Navigate
                to="/patient"
                replace
            />
        )
    }

    if (location.pathname.startsWith('/patient') && role !== 'patient') {
        return (
            <Navigate
                to="/doctor"
                replace
            />
        )
    }

    // Authorized → render child routes
    return <Outlet />
}

export default PrivateRoute
