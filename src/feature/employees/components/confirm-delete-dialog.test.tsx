import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ConfirmDeleteDialog } from "@/feature/employees/components/confirm-delete-dialog";
import type { Employee } from "@/feature/employees/types/employee.types";

const employee: Employee = {
  id: "1",
  name: "Jane Doe",
  email: "jane@example.com",
  mobile: "9876543210",
  country: "India",
  state: "Maharashtra",
  district: "Pune",
};

describe("ConfirmDeleteDialog", () => {
  it("shows the employee name in the confirmation message", () => {
    render(
      <ConfirmDeleteDialog
        employee={employee}
        isPending={false}
        onConfirm={() => {}}
        onClose={() => {}}
      />,
    );
    expect(
      screen.getByText(/Are you sure you want to delete/i),
    ).toBeInTheDocument();
    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
  });

  it("calls onConfirm when Delete is accepted", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(
      <ConfirmDeleteDialog
        employee={employee}
        isPending={false}
        onConfirm={onConfirm}
        onClose={() => {}}
      />,
    );

    await user.click(screen.getByRole("button", { name: /^delete$/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when cancelled", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <ConfirmDeleteDialog
        employee={employee}
        isPending={false}
        onConfirm={() => {}}
        onClose={onClose}
      />,
    );

    await user.click(screen.getByRole("button", { name: /cancel/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
