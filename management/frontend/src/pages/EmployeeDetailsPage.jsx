import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

import { fetchEmployeeById } from "../services/employeesService";
import Loading from '../components/Loading'; 
import ErrorMessage from '../components/ErrorMessage';

function EmployeeDetailsPage() {
    const {id_employee} = useParams();
    console.log(id_employee)
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [employee, setEmployee] =useState(null);
    const [documents, setDocuments] =useState([]);

    useEffect(() => {
        async function loadEmployees() {
          try {
            const data = await fetchEmployeeById(id_employee);
            setEmployee(data);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        }

        loadEmployees();
    }, [id_employee]);

    useEffect(() => {
        async function loadEmployeeDocument() {
          try {
            const data = await fetchEmployeeDocument(id_employee);
            setDocuments(data);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        }

        loadEmployeeDocument();
    }, [id_employee]);

    if (loading) {
        return <Loading />;
    }

    if (!employee) {
        return <ErrorMessage message={"Сотрудник не найден"}/>;
    }

    console.log(employee)
    return (
    <>
        <h1>vddgd</h1>
    </>
    )
}
export default EmployeeDetailsPage