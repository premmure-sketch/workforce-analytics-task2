export type Department = {
  id: string;
  name: string;
  head: string;
  employeeCount: number;
};

export type Employee = {
  id: string;
  name: string;
  age: number;
  role: string;
  departmentId: string;
  skillLevel: "Junior" | "Mid" | "Senior";
  status: "Active" | "Inactive";
  joiningDate: string;
};

export type WorkforceKPI = {
  id: string;
  title: string;
  value: number;
  type: "line" | "area" | "pie" | "donut";
  trend: number[];
};

export type ApiResponse<T> = {
  data: T;
  status: "success" | "error";
  message?: string;
};