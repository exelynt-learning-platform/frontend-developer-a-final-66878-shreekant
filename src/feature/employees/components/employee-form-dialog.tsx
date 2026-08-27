"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Country } from "@/feature/countries/types/country.types";
import {
  type EmployeeFormValues,
  employeeSchema,
} from "@/feature/employees/schemas/employee.schema";
import type { Employee } from "@/feature/employees/types/employee.types";
import { FieldError } from "@/feature/shared/components/field-error";

interface EmployeeFormDialogProps {
  open: boolean;
  employee: Employee | null;
  countries: Country[];
  isSubmitting: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: EmployeeFormValues) => void;
}

export function EmployeeFormDialog({
  open,
  employee,
  countries,
  isSubmitting,
  onOpenChange,
  onSubmit,
}: EmployeeFormDialogProps) {
  const isEditing = Boolean(employee);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      name: "",
      email: "",
      mobile: "",
      country: "",
      state: "",
      district: "",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: employee?.name ?? "",
        email: employee?.email ?? "",
        mobile: employee?.mobile ?? "",
        country: employee?.country || employee?.countryId || "",
        state: employee?.state ?? "",
        district: employee?.district ?? "",
      });
    }
  }, [open, employee, reset]);

  const handleFormSubmit = handleSubmit((values) => onSubmit(values));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit employee" : "Add employee"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update the details below and save your changes."
              : "Fill in the details below to register a new employee."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleFormSubmit} className="grid gap-4" noValidate>
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="John Doe"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
            <FieldError message={errors.name?.message} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
            <FieldError message={errors.email?.message} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="mobile">Mobile</Label>
            <Input
              id="mobile"
              type="tel"
              placeholder="9876543210"
              aria-invalid={Boolean(errors.mobile)}
              {...register("mobile")}
            />
            <FieldError message={errors.mobile?.message} />
          </div>

          <div className="grid gap-2">
            <Label>Country</Label>
            <Controller
              control={control}
              name="country"
              render={({ field }) => (
                <Select
                  value={field.value || undefined}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    aria-invalid={Boolean(errors.country)}
                    className="w-full"
                  >
                    <SelectValue placeholder="Select a country" />
                  </SelectTrigger>
                  <SelectContent className="max-h-56">
                    {countries.map((country) => (
                      <SelectItem
                        key={country.id}
                        value={country.country}
                        className="w-full"
                      >
                        {country.country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError message={errors.country?.message} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="state">State</Label>
            <Input
              id="state"
              placeholder="Maharashtra"
              aria-invalid={Boolean(errors.state)}
              {...register("state")}
            />
            <FieldError message={errors.state?.message} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="district">District</Label>
            <Input
              id="district"
              placeholder="Pune"
              aria-invalid={Boolean(errors.district)}
              {...register("district")}
            />
            <FieldError message={errors.district?.message} />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? isEditing
                  ? "Saving..."
                  : "Adding..."
                : isEditing
                  ? "Save changes"
                  : "Add employee"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
