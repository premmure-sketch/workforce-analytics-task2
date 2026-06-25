import type{ WorkforceKPI } from "../types/workforce";
import LineChartCard from "./charts/LineChartCard";
import AreaChartCard from "./charts/AreaChartCard";
import PieChartCard from "./charts/PieChartCard";
import DonutChartCard from "./charts/DonutChartCard";
import { toChartData } from "../utils/toChartData";

export default function KpiCard({ kpi }: { kpi: WorkforceKPI }) {
  const chartData = toChartData(kpi.trend);

  const renderChart = () => {
    switch (kpi.type) {
      case "line":
        return <LineChartCard data={chartData} />;
      case "area":
        return <AreaChartCard data={chartData} />;
      case "pie":
        return <PieChartCard data={chartData} />;
      case "donut":
        return <DonutChartCard data={chartData} />;
      default:
        return null;
    }
  };

  return (
    <div className="kpi-card">
      <h4>{kpi.title}</h4>
      <h2>{kpi.value}</h2>
      {renderChart()}
    </div>
  );
}