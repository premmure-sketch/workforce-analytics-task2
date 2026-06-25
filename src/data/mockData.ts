import type { Employee, Department, WorkforceKPI } from "../types/workforce";

export const departments: Department[] = [
  { id: "d1", name: "Engineering", head: "Arun", employeeCount: 2 },
  { id: "d2", name: "HR", head: "Meena", employeeCount: 4 },
  { id: "d3", name: "Frontend", head: "Karthik", employeeCount: 7 },
  { id: "d4", name: "Backend", head: "Divya", employeeCount: 6 },
  { id: "d5", name: "Recruiter", head: "Ravi", employeeCount: 1 }
];

export const employees: Employee[] = [
  { id: "e1", name: "Arun", age: 28, role: "Frontend Dev", departmentId: "d1", skillLevel: "Mid", status: "Active", joiningDate: "2022-01-10" },
  { id: "e2", name: "Sanjay", age: 32, role: "Backend Dev", departmentId: "d1", skillLevel: "Senior", status: "Active", joiningDate: "2020-05-12" },
  { id: "e3", name: "Vijay", age: 25, role: "QA Engineer", departmentId: "d1", skillLevel: "Junior", status: "Active", joiningDate: "2023-02-01" },
  { id: "e4", name: "Priya", age: 29, role: "HR Manager", departmentId: "d2", skillLevel: "Senior", status: "Active", joiningDate: "2019-09-20" },
  { id: "e5", name: "Rohan", age: 26, role: "Recruiter", departmentId: "d2", skillLevel: "Mid", status: "Inactive", joiningDate: "2021-06-11" },
  { id: "e6", name: "Rakini", age: 30, role: "Frontend Dev", departmentId: "d3", skillLevel: "Mid", status: "Active", joiningDate: "2022-07-15" },
  { id: "e7", name: "Vikram", age: 34, role: "Backend Dev", departmentId: "d3", skillLevel: "Senior", status: "Active", joiningDate: "2018-03-10" },
  { id: "e8", name: "Anita", age: 27, role: "Backend Dev", departmentId: "d4", skillLevel: "Mid", status: "Active", joiningDate: "2022-11-22" },
  { id: "e9", name: "Kiran", age: 31, role: "Frontend Dev", departmentId: "d4", skillLevel: "Senior", status: "Active", joiningDate: "2020-08-05" },
  { id: "e10", name: "Suresh", age: 38, role: "Frontend Dev", departmentId: "d5", skillLevel: "Senior", status: "Active", joiningDate: "2017-04-18" },

  { id: "e11", name: "Maya", age: 24, role: "Frontend Dev", departmentId: "d1", skillLevel: "Junior", status: "Active", joiningDate: "2023-01-11" },
  { id: "e12", name: "Dev", age: 29, role: "Backend Dev", departmentId: "d1", skillLevel: "Mid", status: "Active", joiningDate: "2021-12-01" },
  { id: "e13", name: "Latha", age: 33, role: "HR Executive", departmentId: "d2", skillLevel: "Mid", status: "Active", joiningDate: "2020-02-14" },
  { id: "e14", name: "Arjun", age: 28, role: "Backend Dev", departmentId: "d3", skillLevel: "Mid", status: "Inactive", joiningDate: "2021-05-09" },
  { id: "e15", name: "Meera", age: 26, role: "Frontend Dev", departmentId: "d4", skillLevel: "Junior", status: "Active", joiningDate: "2023-03-03" },
  { id: "e16", name: "Prakash", age: 35, role: "Backend Dev", departmentId: "d5", skillLevel: "Senior", status: "Active", joiningDate: "2016-06-21" },
  { id: "e17", name: "Mohamed", age: 27, role: "QA Engineer", departmentId: "d1", skillLevel: "Mid", status: "Active", joiningDate: "2022-09-30" },
  { id: "e18", name: "Nila", age: 29, role: "HR Assistant", departmentId: "d2", skillLevel: "Junior", status: "Active", joiningDate: "2022-04-17" },
  { id: "e19", name: "Rahul", age: 31, role: "Frontend Dev", departmentId: "d3", skillLevel: "Mid", status: "Active", joiningDate: "2020-10-12" },
  { id: "e20", name: "Deepa", age: 32, role: "HR Manager", departmentId: "d4", skillLevel: "Senior", status: "Active", joiningDate: "2019-07-08" }
];

export const kpis: WorkforceKPI[] = [
  { id: "k1", title: "Total Employees", value: 20, type: "pie", trend: [18, 19, 20, 20, 20] },
  { id: "k2", title: "Attrition Rate", value: 8, type: "line", trend: [5, 6, 7, 8, 8] },
  { id: "k3", title: "Hiring Rate", value: 12, type: "area", trend: [6, 8, 10, 11, 12] },
  { id: "k4", title: "Skill Coverage", value: 87, type: "donut", trend: [70, 75, 80, 85, 87] },
  { id: "k5", title: "Active Workforce", value: 18, type: "line", trend: [16, 17, 17, 18, 18] }
];