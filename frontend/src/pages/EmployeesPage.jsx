import { useState, useEffect } from 'react'
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmployeesTable from '../components/Employees/EmployeesTable';
import { fetchEmployeeById, fetchEmployees, searchEmployees, sortEmployees } from "../services/employeesService";
import { Link, useParams } from 'react-router-dom';


function EmployeesPage() {
  const { id_employee } =useParams();
  const [employees, setEmployees] = useState([]);
  const [documents, setDocuments] =useState([]);
  const [documentsLoading, setDocumentsLoading] =useState(true);
  const [documentsError, setDocumentsError] =useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  
  useEffect(() => {
    async function loadEmployees() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchEmployees();
        setEmployees(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadEmployees();

  }, []);

  // Проверка загрузки сотрудника
  if (loading) {
    return <p>Загрузка информации о сотруднике...</p>;
  }

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <Link to="/employees">Назад к списку сотрудников</Link>
      </div>
    );
  }

  // Функцию поиска:
  async function handleSearch(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const data = await searchEmployees(searchValue);
      setEmployees(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSort(sortOrder) {
    try {
      setLoading(true);
      setError("");

      setSortOrder(sortOrder);

      const data = await sortEmployees(sortOrder);
      setEmployees(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (employees.length === 0) {
    return <EmptyMessage />;
  }

  return (
    <div className="container">
      <h1>Сотрудники</h1>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Введите имя или фамилию"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
        />
        <button type="submit">Найти</button>
      </form>

      <div className="sort_container">
        <label>Сортировка по фамилии:</label>
        <button onClick={() => handleSort('asc')}>
          А → Я
        </button>
        <button onClick={() => handleSort('desc')}>
          Я → А
          </button>
      </div>

      <EmployeesTable employees={employees} />
    </div>
  );
}

export default EmployeesPage;