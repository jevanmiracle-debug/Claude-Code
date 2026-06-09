import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Financial from './pages/Financial'
import Clients from './pages/Clients'
import Users from './pages/Users'
import Roles from './pages/Roles'
import Contractors from './pages/Contractors'
import FieldVisits from './pages/FieldVisits'
import Maintenance from './pages/Maintenance'
import Documents from './pages/Documents'
import Settings from './pages/Settings'
import Employee from './pages/Employee'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/financial" element={<Financial />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/users" element={<Users />} />
        <Route path="/roles" element={<Roles />} />
        <Route path="/contractors" element={<Contractors />} />
        <Route path="/field-visits" element={<FieldVisits />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/employee" element={<Employee />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
