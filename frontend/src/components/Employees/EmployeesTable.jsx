import { useNavigate } from "react-router-dom";

function EmployeesTable({ employees }) {
    // console.log("employees", employees)
    const navigate = useNavigate();

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Фамилия</th>
            <th>Имя</th>
            <th>Отчество</th>
            <th>Дата найма</th>
            <th>Дата увольнения</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr 
              key={employee.id_employee}
              onClick = {() =>  
                navigate(`/employees/${employee.id_employee}`)
              }
              style={{ cursor: "pointer"}}>
                
              <td>{employee.last_name}</td>
              <td>{employee.first_name}</td>
              <td>{employee.middle_name}</td>
              <td>{employee.hire_date}</td>
              <td>{employee.fire_date ?? "-"}</td>
            </tr>
          ))}


        </tbody>
      </table>
    </div>
  );
}

export default EmployeesTable;