import type{ Department } from "../types/workforce";

export default function DepartmentSummary({ departments }: { departments: Department[] }) {
  return (
    <div className="dept-grid">
      <h3>DEPARTMENT SUMMARY</h3>

      <div className="dept-cards">
        {departments.map(dep => (
          <div key={dep.id} className="dept-card">
            <h4>{dep.name}</h4>
            <p>Head: {dep.head}</p>
            <p>Employees: {dep.employeeCount}</p>
          </div>
        ))}
      </div>
    </div>
  );
}