"use client";

import { Plus, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCountries } from "@/feature/countries/hooks/use-countries";
import { ConfirmDeleteDialog } from "@/feature/employees/components/confirm-delete-dialog";
import { EmployeeFormDialog } from "@/feature/employees/components/employee-form-dialog";
import { EmployeeTable } from "@/feature/employees/components/employee-table";
import {
  useCreateEmployee,
  useDeleteEmployee,
  useEmployee,
  useEmployees,
  useUpdateEmployee,
} from "@/feature/employees/hooks/use-employees";
import type { EmployeeFormValues } from "@/feature/employees/schemas/employee.schema";
import type { Employee } from "@/feature/employees/types/employee.types";
import {
  EmptyState,
  ErrorState,
  LoadingTable,
  NotFoundState,
} from "@/feature/shared/components/states";

export function EmployeeList() {
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchedId, setSearchedId] = useState<string | null>(null);

  const employeesQuery = useEmployees();
  const countriesQuery = useCountries();
  const createEmployee = useCreateEmployee();
  const updateEmployee = useUpdateEmployee();
  const deleteEmployee = useDeleteEmployee();
  const searchedEmployee = useEmployee(searchedId);

  const countries = countriesQuery.data ?? [];

  const getCountryId = (countryName: string) =>
    countries.find((country) => country.country === countryName)?.id;

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (employee: Employee) => {
    setEditing(employee);
    setFormOpen(true);
  };

  const handleSubmit = (values: EmployeeFormValues) => {
    const payload = {
      name: values.name,
      email: values.email,
      mobile: values.mobile,
      country: values.country,
      countryId: values.country ? getCountryId(values.country) : undefined,
      state: values.state,
      district: values.district,
    };

    if (editing) {
      updateEmployee.mutate(
        { id: editing.id, payload },
        {
          onSuccess: () => {
            setFormOpen(false);
            setEditing(null);
          },
        },
      );
    } else {
      createEmployee.mutate(payload, {
        onSuccess: () => {
          setFormOpen(false);
          setEditing(null);
        },
      });
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) {
      return;
    }
    deleteEmployee.mutate(deleteTarget.id, {
      onSuccess: () => {
        setDeleteTarget(null);
        if (searchedId === deleteTarget.id) {
          setSearchedId(null);
          setSearchTerm("");
        }
      },
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    setSearchedId(trimmed || null);
  };

  const resetSearch = () => {
    setSearchTerm("");
    setSearchedId(null);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-xl">Employees</CardTitle>
          <Button onClick={openCreate}>
            <Plus className="size-4" />
            Add employee
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          <ScrollableSearchBar
            searchTerm={searchTerm}
            onSearchTermChange={setSearchTerm}
            onSearch={handleSearch}
            onReset={resetSearch}
          />

          {searchedId ? (
            <SearchResult
              query={searchedEmployee}
              onEdit={openEdit}
              onDelete={setDeleteTarget}
              onClearSearch={resetSearch}
            />
          ) : (
            <EmployeeCollection
              query={employeesQuery}
              onEdit={openEdit}
              onDelete={setDeleteTarget}
            />
          )}
        </CardContent>
      </Card>

      <EmployeeFormDialog
        open={formOpen}
        employee={editing}
        countries={countries}
        isSubmitting={createEmployee.isPending || updateEmployee.isPending}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) {
            setEditing(null);
          }
        }}
        onSubmit={handleSubmit}
      />

      <ConfirmDeleteDialog
        employee={deleteTarget}
        isPending={deleteEmployee.isPending}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}

interface SearchBarProps {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  onSearch: (e: React.FormEvent) => void;
  onReset: () => void;
}

function ScrollableSearchBar({
  searchTerm,
  onSearchTermChange,
  onSearch,
  onReset,
}: SearchBarProps) {
  return (
    <form
      onSubmit={onSearch}
      className="flex flex-col gap-2 sm:flex-row sm:items-center"
    >
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchTerm}
          onChange={(e) => onSearchTermChange(e.target.value)}
          placeholder="Search employee by ID..."
          className="pl-9"
        />
      </div>
      <Button type="submit" variant="secondary">
        Search by ID
      </Button>
      {searchTerm && (
        <Button type="button" variant="ghost" onClick={onReset}>
          Clear
        </Button>
      )}
    </form>
  );
}

interface SearchResultProps {
  query: ReturnType<typeof useEmployee>;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
  onClearSearch: () => void;
}

function SearchResult({
  query,
  onEdit,
  onDelete,
  onClearSearch,
}: SearchResultProps) {
  if (query.isPending) {
    return <LoadingTable rows={1} />;
  }

  if (query.isError) {
    return (
      <NotFoundState
        message={`No employee found with the given ID. Search for a valid employee ID or clear the search to view all employees.`}
      />
    );
  }

  if (!query.data) {
    return <NotFoundState message="No employee matched your search." />;
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Showing search result —{" "}
        <Button variant="link" className="h-auto p-0" onClick={onClearSearch}>
          clear search
        </Button>
      </p>
      <EmployeeTable
        employees={[query.data]}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
}

interface EmployeeCollectionProps {
  query: ReturnType<typeof useEmployees>;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

function EmployeeCollection({
  query,
  onEdit,
  onDelete,
}: EmployeeCollectionProps) {
  if (query.isPending) {
    return <LoadingTable />;
  }

  if (query.isError) {
    return (
      <ErrorState
        message="We couldn't load the employee list. Please try again."
        onRetry={() => query.refetch()}
      />
    );
  }

  const employees = query.data ?? [];

  if (employees.length === 0) {
    return (
      <EmptyState
        title="No employees yet"
        description="Get started by adding your first employee."
      />
    );
  }

  return (
    <EmployeeTable employees={employees} onEdit={onEdit} onDelete={onDelete} />
  );
}
