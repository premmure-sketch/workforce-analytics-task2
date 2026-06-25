import type{ Employee } from "../types/workforce";

type Props = {
  employees: Employee[];
};

export default function EmployeeTable({ employees }: Props) {
  return (
    <div className="table-container">
      <h3>EMPLOYEE TABLE</h3>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Skill</th>
            <th>Status</th>
            <th>Join Date</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.role}</td>
              <td>{emp.skillLevel}</td>
              <td className={emp.status === "Active" ? "active" : "inactive"}>
                {emp.status}
              </td>
              <td>{emp.joiningDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}