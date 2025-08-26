import { Outlet, Navigate, useLocation } from 'react-router-dom'
import { getToken } from '@/lib/helpers/tokenStorage.helper'

const PrivateRoute = () => {
    const isAuthenticated = !!getToken()
    const location = useLocation()
    const isHomePage = location.pathname === '/'

    if (!isAuthenticated && !isHomePage) {
        return (
            <Navigate
                to="/login"
                replace
            />
        )
    }

    return (
        <div>
            {/* Student layout code */}

            <Outlet />
        </div>
    )
}

export default PrivateRoute
