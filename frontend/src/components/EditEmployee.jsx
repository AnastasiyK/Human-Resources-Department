import './EditEmployee.css'

function EditEmployee() {
    return (
    <>
    <div className="edit_container">
      <p className="edit_heading">Вы перешли в режим редактирования</p>

      <form className="edit_form">
        <input className="edit_input" type="text" placeholder="Имя" />
        <input className="edit_input" type="text" placeholder="Отчество" />
        <input className="edit_input" type="text" placeholder="Фамилия" />
        <input className="edit_input" type="text" placeholder="Должность" />
        <input className="edit_input" type="email" placeholder="Email" />
        <input className="edit_input" type="tel" placeholder="Телефон" />
      </form>
    </div>
    </>)
}

export default EditEmployee