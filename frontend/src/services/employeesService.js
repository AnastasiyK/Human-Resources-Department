const API_URL = import.meta.env.VITE_API_URL;

export async function fetchEmployees() {
    const response = await fetch(`${API_URL}/employees/`)

    if (!response.ok) {
        throw new Error("Не удалось загрузить сотрудников")
    }

    return response.json()
}

export async function searchEmployees(searchValue) {
  const params = new URLSearchParams();

  const search = searchValue.trim();

  if (search) {
    params.append("search", search);
  }

  const response = await fetch(
    `${API_URL}/employees/search?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Не удалось найти сотрудников");
  }

  return response.json();
}

export async function sortEmployees(sortOrder = "asc") {
  const response = await fetch(
    `${API_URL}/employees/sort?sort_order=${sortOrder}`
  );

  if (!response.ok) {
    throw new Error("Не удалось отсортировать сотрудников");
  }

  return response.json();
}

export async function fetchEmployeeById(id_employee) {
  const responce = await fetch(
    `${API_URL}/employees/${id_employee}`
  );

  if (!responce.ok) {
    throw new Error ("Не удалось загрузить информацию о сотруднике");
  }

  return responce.json()
}

export async function fetchEmployeeDocument(id_employee) {
  const responce = await fetch(
    `${API_URL}/employee-documents/by-employee/${id_employee}`
  );

  if (!responce.ok) {
    throw new Error ("Не удалось загрузить информацию о сотруднике");
  }

  return responce.json()
}
