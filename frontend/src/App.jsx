import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import EmployeesPage from './pages/EmployeesPage';
import EmployeeDetailsPage from './pages/EmployeeDetailsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
        path = "/"
        element = {<Navigate to = "/employees" replace/>}
        />

        <Route
        path = "/employees"
        element = {<EmployeesPage/>}
        />

        <Route
        path = "/employees/:id_employee"
        element = {<EmployeeDetailsPage/>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;