import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/Login';
import Layout from './components/Layout';
import Dashboard from "./pages/Dashboard";
import { AuthProvider } from './context/AuthProvider';
import ProtectedRoute from './components/ProtectedRoute';
import Doctor from './pages/Doctor';
import Admin from './pages/Admin';
import  Patient from './pages/Patient';
import  Queue from './pages/Queue';
import  Receptionist from './pages/Receptionist';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/login" element={<LoginPage />} />

          <Route path="/" element={

            <ProtectedRoute >
              
              <Layout/>

            </ProtectedRoute>
            
            }>
            <Route index element={<Dashboard />} />
            <Route path='admin' element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Admin/>
              </ProtectedRoute>
              } />

            <Route path='doctor' element={
              <ProtectedRoute allowedRoles={['doctor', 'admin']}>
                <Doctor/>
              </ProtectedRoute>
              } />

            <Route path='patient' element={
               <ProtectedRoute allowedRoles={['patient', 'admin']}>
                 <Patient />
               </ProtectedRoute>
              } />

              <Route path='queue' element={
               <ProtectedRoute allowedRoles={['doctor', 'receptionist', 'admin']}>
                 <Queue />
               </ProtectedRoute>
              } />

               <Route path='receptionist' element={
               <ProtectedRoute allowedRoles={['receptionist', 'admin']}>
                 <Receptionist />
               </ProtectedRoute>
              } />


          </Route>

        </Routes>
      </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App