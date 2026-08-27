import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getCountries } from "@/feature/countries/services/country.api";
import {
  createEmployee,
  deleteEmployee,
  getEmployeeById,
  getEmployees,
  updateEmployee,
} from "@/feature/employees/services/employee.api";

const API_BASE = "https://669b3f09276e45187d34eb4e.mockapi.io/api/v1";

const okResponse = (body: unknown): Response =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });

describe("employee.api", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    fetchMock.mockReset();
  });

  it("getEmployees fetches all employees", async () => {
    fetchMock.mockResolvedValue(okResponse([{ id: "1", name: "Jane" }]));
    const data = await getEmployees();
    expect(fetchMock).toHaveBeenCalledWith(`${API_BASE}/employee`);
    expect(data).toEqual([{ id: "1", name: "Jane" }]);
  });

  it("getEmployees throws on failure", async () => {
    fetchMock.mockResolvedValue(new Response("error", { status: 500 }));
    await expect(getEmployees()).rejects.toThrow();
  });

  it("getEmployeeById calls the correct endpoint", async () => {
    fetchMock.mockResolvedValue(okResponse({ id: "42", name: "Jane" }));
    const data = await getEmployeeById("42");
    expect(fetchMock).toHaveBeenCalledWith(`${API_BASE}/employee/42`);
    expect(data).toEqual({ id: "42", name: "Jane" });
  });

  it("createEmployee POSTs the payload", async () => {
    const payload = {
      name: "Jane",
      email: "jane@example.com",
      mobile: "9876543210",
      country: "india",
      state: "Maharashtra",
      district: "Pune",
    };
    fetchMock.mockResolvedValue(okResponse({ id: "new", ...payload }));
    const data = await createEmployee(payload);
    expect(fetchMock).toHaveBeenCalledWith(
      `${API_BASE}/employee`,
      expect.objectContaining({ method: "POST" }),
    );
    expect(data.name).toBe("Jane");
  });

  it("updateEmployee PUTs to the correct id", async () => {
    const payload = {
      name: "Jane",
      email: "jane@example.com",
      mobile: "9876543210",
      country: "india",
      state: "Maharashtra",
      district: "Pune",
    };
    fetchMock.mockResolvedValue(okResponse({ id: "7", ...payload }));
    await updateEmployee("7", payload);
    expect(fetchMock).toHaveBeenCalledWith(
      `${API_BASE}/employee/7`,
      expect.objectContaining({ method: "PUT" }),
    );
  });

  it("deleteEmployee DELETEs the employee", async () => {
    fetchMock.mockResolvedValue(okResponse({ id: "7" }));
    await deleteEmployee("7");
    expect(fetchMock).toHaveBeenCalledWith(
      `${API_BASE}/employee/7`,
      expect.objectContaining({ method: "DELETE" }),
    );
  });

  it("deleteEmployee throws on failure", async () => {
    fetchMock.mockResolvedValue(new Response("error", { status: 500 }));
    await expect(deleteEmployee("7")).rejects.toThrow();
  });
});

describe("country.api", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    fetchMock.mockReset();
  });

  it("getCountries fetches countries", async () => {
    fetchMock.mockResolvedValue(okResponse([{ id: "1", country: "India" }]));
    const data = await getCountries();
    expect(fetchMock).toHaveBeenCalledWith(`${API_BASE}/country`);
    expect(data).toEqual([{ id: "1", country: "India" }]);
  });

  it("getCountries throws on failure", async () => {
    fetchMock.mockResolvedValue(new Response("error", { status: 500 }));
    await expect(getCountries()).rejects.toThrow();
  });
});
