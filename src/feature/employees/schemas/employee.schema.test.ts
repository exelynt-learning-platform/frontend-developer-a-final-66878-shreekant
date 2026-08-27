import { describe, expect, it } from "vitest";
import { employeeSchema } from "@/feature/employees/schemas/employee.schema";

const validInput = {
  name: "John Doe",
  email: "john@example.com",
  mobile: "9876543210",
  country: "32",
  state: "Maharashtra",
  district: "Pune",
};

describe("employeeSchema", () => {
  it("accepts a fully valid employee", () => {
    const result = employeeSchema.safeParse(validInput);
    expect(result.success).toBe(true);
  });

  describe("name", () => {
    it("rejects a missing name", () => {
      const result = employeeSchema.safeParse({ ...validInput, name: "" });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].path).toContain("name");
      }
    });

    it("rejects a name that is too short", () => {
      const result = employeeSchema.safeParse({ ...validInput, name: "A" });
      expect(result.success).toBe(false);
    });

    it("rejects a name that is too long", () => {
      const result = employeeSchema.safeParse({
        ...validInput,
        name: "x".repeat(81),
      });
      expect(result.success).toBe(false);
    });
  });

  describe("email", () => {
    it("rejects a missing email", () => {
      const result = employeeSchema.safeParse({ ...validInput, email: "" });
      expect(result.success).toBe(false);
    });

    it("rejects an invalid email format", () => {
      const result = employeeSchema.safeParse({
        ...validInput,
        email: "not-an-email",
      });
      expect(result.success).toBe(false);
    });

    it("rejects an email that is too long", () => {
      const email = `${"a".repeat(110)}@example.com`;
      const result = employeeSchema.safeParse({ ...validInput, email });
      expect(result.success).toBe(false);
    });
  });

  describe("mobile", () => {
    it("rejects a missing mobile", () => {
      const result = employeeSchema.safeParse({ ...validInput, mobile: "" });
      expect(result.success).toBe(false);
    });

    it("rejects a mobile too short", () => {
      const result = employeeSchema.safeParse({
        ...validInput,
        mobile: "123",
      });
      expect(result.success).toBe(false);
    });

    it("rejects an invalid mobile with letters", () => {
      const result = employeeSchema.safeParse({
        ...validInput,
        mobile: "1234ABC890",
      });
      expect(result.success).toBe(false);
    });

    it("accepts a mobile with spaces and plus (valid symbols)", () => {
      const result = employeeSchema.safeParse({
        ...validInput,
        mobile: "+91 9876543210",
      });
      expect(result.success).toBe(true);
    });
  });

  describe("country", () => {
    it("rejects a missing country", () => {
      const result = employeeSchema.safeParse({ ...validInput, country: "" });
      expect(result.success).toBe(false);
    });
  });

  describe("state and district", () => {
    it("rejects a missing state", () => {
      const result = employeeSchema.safeParse({ ...validInput, state: "" });
      expect(result.success).toBe(false);
    });

    it("rejects a missing district", () => {
      const result = employeeSchema.safeParse({ ...validInput, district: "" });
      expect(result.success).toBe(false);
    });

    it("rejects a state that is too short", () => {
      const result = employeeSchema.safeParse({ ...validInput, state: "M" });
      expect(result.success).toBe(false);
    });
  });
});
