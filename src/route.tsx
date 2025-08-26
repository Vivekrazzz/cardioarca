import { createBrowserRouter } from 'react-router-dom'
import PrivateRoute from './layouts/PrivateRoute'
import App from './App'
import StudentRoute from './layouts/PatientRoute'
import LoginPage from './pages/auth/login/LoginPage'

const router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />
    },

    // add routes here which dont need login

    {
        path: '/',
        element: <PrivateRoute />,
        children: [
            { index: true, element: <App /> },
            {
                path: '/dashboard',
                element: <StudentRoute />,

                children: [
                    // { index: true, element: <Dashboard /> },
                    // {
                    //   path: "analysis",
                    //   element: <Analysis />,   // <-----
                    // },
                ]
            }
            // Add routes here which need login
        ]
    }
])

export default router

// /dashboard/anlayis
