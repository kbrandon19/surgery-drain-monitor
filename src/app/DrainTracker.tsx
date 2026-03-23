"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { type ChartData } from "chart.js";
import Chart from "./Chart/chart";
import DataInputFields, { DrainEntry } from "./DataInput/dataInputGroup";
import { TableRecords } from "./dataTable/table";
import { Button } from "@/components/ui/button";

export default function DrainTracker() {
  const [entries, setEntries] = useState<DrainEntry[]>([]);
  const [showRecords, setShowRecords] = useState(false);

  // Load entries from JSON file on mount
  useEffect(() => {
    fetch("/api/entries")
      .then((res) => res.json())
      .then((data) => {
        // Dates come back as strings from JSON, convert them back to Date objects
        const parsed = data.map((e: Omit<DrainEntry, "date"> & { date: string }) => ({
          ...e,
          date: new Date(e.date),
        }));
        setEntries(parsed);
      });
  }, []);

  const handleSubmit = async (entry: DrainEntry) => {
    await fetch("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    });
    setEntries((prev) =>
      [...prev, entry].sort((a, b) => a.date.getTime() - b.date.getTime())
    );
  };

  const handleReset = async () => {
    await fetch("/api/entries", { method: "DELETE" });
    setEntries([]);
  };

  const chartData: ChartData<"line"> | undefined =
    entries.length > 0
      ? {
          labels: entries.map((e) => format(e.date, "MMM d")),
          datasets: [
            { label: "Drain 1", data: entries.map((e) => e.drain1 ?? 0), borderColor: "rgb(99, 102, 241)", backgroundColor: "rgba(99, 102, 241, 0.1)", tension: 0.4, fill: true },
            { label: "Drain 2", data: entries.map((e) => e.drain2 ?? 0), borderColor: "rgb(234, 88, 12)",  backgroundColor: "rgba(234, 88, 12, 0.1)",  tension: 0.4, fill: true },
            { label: "Drain 3", data: entries.map((e) => e.drain3 ?? 0), borderColor: "rgb(22, 163, 74)",  backgroundColor: "rgba(22, 163, 74, 0.1)",  tension: 0.4, fill: true },
            { label: "Drain 4", data: entries.map((e) => e.drain4 ?? 0), borderColor: "rgb(202, 138, 4)",  backgroundColor: "rgba(202, 138, 4, 0.1)",  tension: 0.4, fill: true },
          ],
        }
      : undefined;

  return (
    <>
      <div className="w-full mx-auto h-auto bg-background">
        <Chart data={chartData} />
      </div>

      <DataInputFields onSubmit={handleSubmit} onReset={handleReset} onViewRecords={() => setShowRecords((prev) => !prev)} hasEntries={entries.length > 0} />


      {showRecords && entries.length > 0 && (
        <div className="w-full mt-4 px-4">
          <TableRecords entries={entries} />
        </div>
      )}
    </>
  );
}
