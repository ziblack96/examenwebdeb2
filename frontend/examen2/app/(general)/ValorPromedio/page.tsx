"use client";

import { fetchValorPromedio } from "@/app/services/services";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

export default function Page() {
  const [datachart, setDatachart] = useState({
    labels: [] as string[],
    datasets: [
      {
        data: [] as string[],
        backgroundColor: [] as any,
      },
    ],
  });

  useEffect(() => {
    fetchValorPromedio().then((data) => {
      try {
        const labels = data.map((item: any) => item.category_code);
        const valorpromedio = data.map((item: any) => item["Valor Promedio"]);

        setDatachart({
          labels: labels,
          datasets: [
            {
              data: valorpromedio,
              backgroundColor: ["rgba(255,99,132,0.2)"],
            },
          ],
        });
      } catch (error) {
        console.log("Error al recibir los datos solicitados", error);
      }
    });
  }, []);

  return <Line data={datachart}></Line>;
}
