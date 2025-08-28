// src/layouts/DoctorLayout.tsx
import React from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'

export const DoctorLayout: React.FC = () => {
    const navigate = useNavigate()

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? 'font-bold text-blue-600 block py-2 px-4 rounded bg-gray-200' : 'text-gray-700 block py-2 px-4 rounded hover:bg-gray-100'

    const handleLogout = () => {
        // Clear tokens and role
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        localStorage.removeItem('role')

        // Redirect to login
        navigate('/login')
    }

    return (
        <div className="flex h-screen">
            {/* Sidebar */}
            <div className="w-64 bg-gray-100 p-4 flex flex-col">
                <h2 className="text-xl font-bold mb-6">Doctor Dashboard</h2>
                <nav className="flex flex-col gap-1 flex-1">
                    <NavLink
                        to="dashboard"
                        className={navLinkClass}>
                        Dashboard
                    </NavLink>
                    <NavLink
                        to="patients"
                        className={navLinkClass}>
                        Patients
                    </NavLink>
                    <NavLink
                        to="appointments"
                        className={navLinkClass}>
                        Appointments
                    </NavLink>
                    <NavLink
                        to="prescriptions"
                        className={navLinkClass}>
                        Prescriptions
                    </NavLink>
                    <NavLink
                        to="reports"
                        className={navLinkClass}>
                        Reports
                    </NavLink>
                </nav>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="mt-auto py-2 px-4 rounded bg-red-500 text-white hover:bg-red-600">
                    Logout
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 bg-white overflow-auto">
                <Outlet />
            </div>
        </div>
    )
}
