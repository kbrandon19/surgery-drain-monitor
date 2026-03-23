// components/LineChart.tsx
"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const options: ChartOptions<"line"> = {
  responsive: true,
  aspectRatio: 2.5,
  plugins: {
    legend: { position: "top" },
    title: { display: true, text: "Drain Amounts" },
  },
};

interface Props {
  data?: ChartData<"line">;
}

// app/Chart/chart.tsx
export default function LineChart({ data }: Props) {
  if (!data) {
    return (
      <p className="text-muted-foreground text-sm">
        No data yet — submit an entry to see the chart.
      </p>
    );
  }

  return <Line options={options} data={data} />;
}