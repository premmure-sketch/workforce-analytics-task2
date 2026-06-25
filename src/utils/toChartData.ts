export type ChartPoint = {
  name: string;
  value: number;
};

export const toChartData = (trend: number[]): ChartPoint[] => {
  return trend.map((value, index) => ({
    name: `T${index + 1}`,
    value,
  }));
};