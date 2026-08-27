import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EmployeeTable } from "@/feature/employees/components/employee-table";
import type { Employee } from "@/feature/employees/types/employee.types";

const employees: Employee[] = [
  {
    id: "1",
    name: "Jane Doe",
    email: "jane@example.com",
    mobile: "9876543210",
    country: "India",
    state: "Maharashtra",
    district: "Pune",
  },
  {
    id: "2",
    name: "John Smith",
    email: "john@example.com",
    mobile: "1234567890",
    country: "Singapore",
    state: "Central",
    district: "Raffles",
  },
];

describe("EmployeeTable", () => {
  it("renders employee name, email, mobile and country", () => {
    render(
      <EmployeeTable
        employees={employees}
        onEdit={() => {}}
        onDelete={() => {}}
      />,
    );

    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
    expect(screen.getByText("jane@example.com")).toBeInTheDocument();
    expect(screen.getByText("9876543210")).toBeInTheDocument();
    expect(screen.getByText("India")).toBeInTheDocument();

    expect(screen.getByText("John Smith")).toBeInTheDocument();
    expect(screen.getByText("Singapore")).toBeInTheDocument();
  });

  it("calls onEdit with the employee when edit is clicked", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(
      <EmployeeTable
        employees={employees}
        onEdit={onEdit}
        onDelete={() => {}}
      />,
    );

    const editButtons = screen.getAllByRole("button");
    await user.click(editButtons[0]);
    expect(onEdit).toHaveBeenCalledWith(employees[0]);
  });

  it("calls onDelete with the employee when delete is clicked", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(
      <EmployeeTable
        employees={employees}
        onEdit={() => {}}
        onDelete={onDelete}
      />,
    );

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[1]);
    expect(onDelete).toHaveBeenCalledWith(employees[0]);
  });
});
