import KpiCard from "./KpiCard";
import EmployeeTable from "./EmployeeTable";
import DepartmentSummary from "./DepartmentSummary";
import { employees, departments, kpis } from "../data/mockData";

export default function DashboardLayout() {
  return (
    <div className="dashboard">
      <h1>Workforce Analytics Dashboard</h1>

      <div className="kpi-grid">
        {kpis.map(kpi => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      {/* Departments */}
      <DepartmentSummary departments={departments} />

      {/* Employees */}
      <EmployeeTable employees={employees} />
    </div>
  );
}