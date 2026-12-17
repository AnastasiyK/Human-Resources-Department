import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

import { fetchEmployeeById, fetchEmployeeDocument } from "../services/employeesService";
import Loading from '../components/Loading'; 
import ErrorMessage from '../components/ErrorMessage';

import avatarSrc from './../assets/avatar.jpg'
import EditEmployee from '../components/EditEmployee';

import './EmployeeDetailsPage.css'

import calendarIcon from '../icons/calendar.svg';
import locationIcon from '../icons/location.svg';
import bagIcon from '../icons/bag.svg';
import documentsIcon from '../icons/documents.svg';

import './EmployeesPage.css'

function EmployeeDetailsPage() {
    const {id_employee} = useParams();
    console.log("наш Id",id_employee)
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [employee, setEmployee] = useState(null);
    const [document, setDocument] = useState([]);
	const [isEditing, setIsEditing] = useState(false); 

    useEffect(() => {
        async function loadData() {
          try {
            setLoading(true);
            setError("");

            const employeeData = await fetchEmployeeById(id_employee);
            const documentData = await fetchEmployeeDocument(id_employee);
            
            setEmployee(employeeData);
            setDocument(documentData);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        }

        loadData();
    }, [id_employee]);


    if (loading) {
      return <Loading />;
    }

   {error && <p>Возникла ошибка: {error}</p>}

    if (!employee) {
      return <ErrorMessage message={"Сотрудник не найден"}/>;
    }
	

    return (
    <div className="details_page">
      {isEditing ? <EditEmployee/> : (
        <>
          <Link to="/employees" className='details_back_btn'>
            ← Вернуться назад
          </Link>

          <div className="details_card">
            <img 
              src={avatarSrc} 
              alt={`Фотография сотрудника ${employee.last_name} ${employee.first_name} ${employee.middle_name}`}
              style={{
                width: '200px', 
                height: '200px', 
                objectFit: 'contain', 
                borderRadius: '100%'
              }}
            />

            <h1 className='details_title'>
              {employee.last_name} {employee.first_name} {employee.middle_name}
            </h1>

            <h2 className="details_section_title">ЛИЧНАЯ ИНФОРМАЦИЯ</h2>
            <p className="details_row">
              <img src={calendarIcon} alt="Календарь" className='details_icon'/>
              <span className="details_label">Дата рождения:</span>{' '}
              {employee.birth_date || 'Не указана'}
            </p>
            <p className="details_row">
              <img src={locationIcon} alt="Место" className='details_icon'/>
              <span className="details_label">Место рождения:</span>{' '}
              {employee.birth_place || 'Не указана'}
            </p>

            <h2 className="details_section_title">РАБОЧАЯ ИНФОРМАЦИЯ</h2>
            <p className="details_row">
              <img src={bagIcon} alt="Прием на работу" className='details_icon'/>
              <span className="details_label">Дата приема на работу:</span>{' '}
              {employee.hire_date}
            </p>
            <p className="details_row">
              <img src={bagIcon} alt="Прием на работу" className='details_icon'/>
              <span className="details_label">Дата увольнения:</span>{' '}
              {employee.fire_date || 'Работает по наст. вр.'}
            </p>

            <h2 className="details_section_title">ДОКУМЕНТЫ</h2>
            {document ? (
              <div>
                <p className="details_row">
                  <img src={documentsIcon} alt="Календарь" className='details_icon'/>
                  <span className="details_label">ИНН:</span> {document.inn}
                </p>
                <p className="details_row">
                  <img src={documentsIcon} alt="Календарь" className='details_icon'/>
                  <span className="details_label">СНИЛС:</span> {document.snils}
                </p>
                <p className="details_row">
                  <img src={documentsIcon} alt="Календарь" className='details_icon'/>
                  <span className="details_label">Медицинский полис:</span>{' '}
                  {document.medical_insurance}
                </p>
              </div>
            ) : (
              <p className="details_row">Нет документов</p>
            )}
          </div>
        </>
      )}

      <button
        className="details_edit_btn"
        onClick={() => setIsEditing(!isEditing)}
      >
        {isEditing ? 'Сохранить и выйти' : 'Редактировать'}
      </button>
    </div>
  );
    
			
				
				

				
}
export default EmployeeDetailsPage