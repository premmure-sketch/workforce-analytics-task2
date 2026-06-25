import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AreaChartCard({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={120}>
      <AreaChart data={data}>
        <XAxis dataKey="name" hide />
        <Tooltip />
        <Area type="monotone" dataKey="value" stroke="#10b981" fill="#a7f3d0" />
      </AreaChart>
    </ResponsiveContainer>
  );
}