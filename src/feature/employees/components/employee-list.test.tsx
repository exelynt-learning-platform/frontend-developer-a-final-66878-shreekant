import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Employee } from "@/feature/employees/types/employee.types";

const h = vi.hoisted(() => {
  const sampleEmployee: Employee = {
    id: "1",
    name: "Jane Doe",
    email: "jane@example.com",
    mobile: "9876543210",
    country: "India",
    countryId: "32",
    state: "Maharashtra",
    district: "Pune",
  };
  return {
    sampleEmployee,
    deleteMutate: vi.fn(),
  };
});

vi.mock("@/feature/employees/hooks/use-employees", () => ({
  useEmployees: vi.fn(() => ({
    data: [h.sampleEmployee],
    isPending: false,
    isError: false,
    refetch: vi.fn(),
  })),
  useEmployee: vi.fn(() => ({
    data: undefined,
    isPending: false,
    isError: true,
    refetch: vi.fn(),
  })),
  useCreateEmployee: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useUpdateEmployee: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useDeleteEmployee: vi.fn(() => ({
    mutate: h.deleteMutate,
    isPending: false,
  })),
}));

vi.mock("@/feature/countries/hooks/use-countries", () => ({
  useCountries: vi.fn(() => ({
    data: [{ id: "32", country: "India" }],
    isPending: false,
    isError: false,
  })),
}));

import { EmployeeList } from "@/feature/employees/components/employee-list";

describe("EmployeeList", () => {
  beforeEach(() => {
    h.deleteMutate.mockReset();
  });

  it("renders the employee list from the mocked query", () => {
    render(<EmployeeList />);
    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
    expect(screen.getByText("jane@example.com")).toBeInTheDocument();
    expect(screen.getByText("India")).toBeInTheDocument();
  });

  it("shows a not-found message when searching for an unknown employee ID", async () => {
    const user = userEvent.setup();
    render(<EmployeeList />);

    await user.type(
      screen.getByPlaceholderText(/search employee by id/i),
      "9999",
    );
    await user.click(screen.getByRole("button", { name: /search by id/i }));

    expect(
      await screen.findByText(/no employee found with the given id/i),
    ).toBeInTheDocument();
  });

  it("opens the delete confirmation and calls the delete mutation on confirm", async () => {
    const user = userEvent.setup();
    render(<EmployeeList />);

    await user.click(screen.getByRole("button", { name: /^delete$/i }));

    const dialog = await screen.findByRole("alertdialog");
    expect(dialog).toHaveTextContent(/Are you sure you want to delete/i);

    await user.click(within(dialog).getByRole("button", { name: /^delete$/i }));

    await waitFor(() => {
      expect(h.deleteMutate).toHaveBeenCalledWith("1", expect.anything());
    });
  });
});
