import type {
  Employee,
  EmployeePayload,
} from "@/feature/employees/types/employee.types";

const API_BASE = "https://669b3f09276e45187d34eb4e.mockapi.io/api/v1";

export async function getEmployees(): Promise<Employee[]> {
  const response = await fetch(`${API_BASE}/employee`);
  if (!response.ok) {
    throw new Error(`Failed to fetch employees (${response.status})`);
  }
  return response.json();
}

export async function getEmployeeById(id: string): Promise<Employee> {
  const response = await fetch(`${API_BASE}/employee/${id}`);
  if (!response.ok) {
    throw new Error(`Employee with id "${id}" could not be found.`);
  }
  return response.json();
}

export async function createEmployee(
  payload: EmployeePayload,
): Promise<Employee> {
  const response = await fetch(`${API_BASE}/employee`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error("Failed to create employee.");
  }
  return response.json();
}

export async function updateEmployee(
  id: string,
  payload: EmployeePayload,
): Promise<Employee> {
  const response = await fetch(`${API_BASE}/employee/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error("Failed to update employee.");
  }
  return response.json();
}

export async function deleteEmployee(id: string): Promise<Employee> {
  const response = await fetch(`${API_BASE}/employee/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete employee.");
  }
  return response.json();
}
