export interface Employee {
  id: string;
  name: string;
  email: string;
  mobile: string;
  country: string;
  countryId?: string;
  state: string;
  district: string;
  avatar?: string;
  createdAt?: string;
}

export interface EmployeePayload {
  name: string;
  email: string;
  mobile: string;
  country: string;
  countryId?: string;
  state: string;
  district: string;
}
