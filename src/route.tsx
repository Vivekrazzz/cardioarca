// src/router.tsx
import { createBrowserRouter } from 'react-router-dom'
import PrivateRoute from './layouts/PrivateRoute'
import LoginPage from './pages/auth/login/LoginPage'
import { PatientLayout } from './layouts/PatientLayout'
import { PatientDashboard } from './pages/auth/login/patient/Dashboard'
import { DoctorLayout } from './layouts/DoctorLayout'
import { DoctorDashboard } from './pages/auth/login/doctor/Dashboard'

const router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />
    },
    {
        path: '/',
        element: <PrivateRoute />, // checks if logged in
        children: [
            {
                path: '/patient',
                element: <PatientLayout />,
                children: [
                    { index: true, element: <PatientDashboard /> }, // default child
                    { path: 'dashboard', element: <PatientDashboard /> },
                    { path: 'medication', element: <div>Medication Page</div> },
                    { path: 'device', element: <div>Device Page</div> },
                    { path: 'prescription', element: <div>Prescription Page</div> },
                    { path: 'report', element: <div>Report Page</div> }
                ]
            },
            {
                path: '/doctor',
                element: <DoctorLayout />,
                children: [
                    { index: true, element: <DoctorDashboard /> }, // default child
                    { path: 'dashboard', element: <DoctorDashboard /> }, // default child
                    { path: 'patients', element: <div>Patients Page</div> },
                    { path: 'appointments', element: <div>Appointments Page</div> },
                    { path: 'prescriptions', element: <div>Prescriptions Page</div> },
                    { path: 'reports', element: <div>Reports Page</div> }
                ]
            }
        ]
    }
])

export default router
