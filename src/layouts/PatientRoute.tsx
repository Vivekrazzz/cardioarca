// import { Outlet, Navigate } from 'react-router-dom'
// import { useSelector } from 'react-redux'
// import type { RootState } from '@/store/store'

// const PatientRoute = () => {
//     const { user } = useSelector((state: RootState) => state.auth)

//     const isPatient = user?.role === 'patient'

//     if (!isPatient) {
//         return (
//             <Navigate
//                 to="/"
//                 replace
//             />
//         )
//     }

//     return (
//         <div>
//             <Outlet />
//         </div>
//     )
// }

// export default PatientRoute
