import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { Country } from "@/feature/countries/types/country.types";
import { EmployeeFormDialog } from "@/feature/employees/components/employee-form-dialog";
import type { Employee } from "@/feature/employees/types/employee.types";

const countries: Country[] = [
  { id: "32", country: "India", flag: "" },
  { id: "7", country: "Singapore", flag: "" },
];

const employee: Employee = {
  id: "1",
  name: "Jane Doe",
  email: "jane@example.com",
  mobile: "9876543210",
  country: "India",
  countryId: "32",
  state: "Maharashtra",
  district: "Pune",
};

describe("EmployeeFormDialog", () => {
  it("shows validation errors for empty required fields", async () => {
    const user = userEvent.setup();
    render(
      <EmployeeFormDialog
        open
        employee={null}
        countries={countries}
        isSubmitting={false}
        onOpenChange={() => {}}
        onSubmit={() => {}}
      />,
    );

    await user.click(screen.getByRole("button", { name: /add employee/i }));

    expect(
      await screen.findByText(/Name must be at least 2 characters/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Mobile number is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Country is required/i)).toBeInTheDocument();
  });

  it("shows an email format error for an invalid email", async () => {
    const user = userEvent.setup();
    render(
      <EmployeeFormDialog
        open
        employee={null}
        countries={countries}
        isSubmitting={false}
        onOpenChange={() => {}}
        onSubmit={() => {}}
      />,
    );

    await user.type(screen.getByLabelText(/name/i), "Jane Doe");
    await user.type(screen.getByLabelText(/email/i), "not-an-email");
    await user.type(screen.getByLabelText(/mobile/i), "9876543210");
    await user.type(screen.getByLabelText(/state/i), "Maharashtra");
    await user.type(screen.getByLabelText(/district/i), "Pune");

    await user.click(screen.getByRole("button", { name: /add employee/i }));

    expect(await screen.findByText(/valid email address/i)).toBeInTheDocument();
  });

  it("submits valid values via onSubmit", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(
      <EmployeeFormDialog
        open
        employee={null}
        countries={countries}
        isSubmitting={false}
        onOpenChange={() => {}}
        onSubmit={onSubmit}
      />,
    );

    await user.type(screen.getByLabelText(/name/i), "Jane Doe");
    await user.type(screen.getByLabelText(/email/i), "jane@example.com");
    await user.type(screen.getByLabelText(/mobile/i), "9876543210");
    await user.type(screen.getByLabelText(/state/i), "Maharashtra");
    await user.type(screen.getByLabelText(/district/i), "Pune");

    await user.click(screen.getByRole("combobox"));
    await user.click(await screen.findByRole("option", { name: /india/i }));

    await user.click(screen.getByRole("button", { name: /add employee/i }));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Jane Doe",
        email: "jane@example.com",
        mobile: "9876543210",
        country: "India",
        state: "Maharashtra",
        district: "Pune",
      }),
    );
  });

  it("pre-populates fields when editing an employee", () => {
    render(
      <EmployeeFormDialog
        open
        employee={employee}
        countries={countries}
        isSubmitting={false}
        onOpenChange={() => {}}
        onSubmit={() => {}}
      />,
    );

    expect(screen.getByDisplayValue("Jane Doe")).toBeInTheDocument();
    expect(screen.getByDisplayValue("jane@example.com")).toBeInTheDocument();
    expect(screen.getByDisplayValue("9876543210")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Maharashtra")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Pune")).toBeInTheDocument();

    const combo = screen.getByRole("combobox");
    const hiddenInput = combo.nextElementSibling as HTMLInputElement;
    expect(hiddenInput.value).toBe("India");
    expect(
      screen.getByRole("button", { name: /save changes/i }),
    ).toBeInTheDocument();
  });
});
