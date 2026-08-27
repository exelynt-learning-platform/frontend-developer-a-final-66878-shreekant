import { EmployeeList } from "@/feature/employees/components/employee-list";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-8 bg-zinc-50 px-4 py-8 sm:px-8 dark:bg-zinc-950">
      <header className="mx-auto w-full max-w-5xl space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Employee Management
        </h1>
        <p className="text-muted-foreground">
          Search, add, update and delete employees.
        </p>
      </header>

      <div className="mx-auto w-full max-w-5xl">
        <EmployeeList />
      </div>
    </main>
  );
}
