"use client";

import React, { useState } from "react";
import { FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";

export interface DrainEntry {
  date: Date;
  drain1: number | null;
  drain2: number | null;
  drain3: number | null;
  drain4: number | null;
}

interface Props {
  onSubmit: (entry: DrainEntry) => void;
  onReset: () => void;
  onViewRecords: () => void;  // add this
  hasEntries: boolean;        // add this — hides button when no data
}

export default function DataInputGroup({ onSubmit, onReset, onViewRecords, hasEntries  }: Props) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [drains, setDrains] = useState({ drain1: "", drain2: "", drain3: "", drain4: "" });

  const handleDrainChange = (key: keyof typeof drains, value: string) => {
    setDrains((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!date) return;

    const entry: DrainEntry = {
      date,
      drain1: drains.drain1 !== "" ? Number(drains.drain1) : null,
      drain2: drains.drain2 !== "" ? Number(drains.drain2) : null,
      drain3: drains.drain3 !== "" ? Number(drains.drain3) : null,
      drain4: drains.drain4 !== "" ? Number(drains.drain4) : null,
    };

    onSubmit(entry);

    // Reset inputs after submit
    setDrains({ drain1: "", drain2: "", drain3: "", drain4: "" });
  };

  const drainKeys = ["drain1", "drain2", "drain3", "drain4"] as const;

    const handleReset = () => {
    setDrains({ drain1: "", drain2: "", drain3: "", drain4: "" });
    setDate(new Date());
    onReset(); // clears entries in parent
  };


  return (
    <>
      <div className="w-full h-auto p-4 flex flex-col md:flex-row items-center justify-around bg-background rounded-lg mt-8">
        {/* Date Picker */}
        <div className="flex flex-col items-center justify-center p-2">
          <FieldLabel htmlFor="date-picker-simple">Date</FieldLabel>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                id="date-picker-simple"
                className="justify-start font-normal"
              >
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                defaultMonth={date}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Drain Inputs */}
        {drainKeys.map((key, i) => (
          <div className="flex flex-col items-center justify-center p-2" key={key}>
            <FieldLabel htmlFor={key}>Drain {i + 1}</FieldLabel>
            <Input
              id={key}
              type="number"
              placeholder="Enter amount in mL"
              value={drains[key]}
              onChange={(e) => handleDrainChange(key, e.target.value)}
            />
          </div>
        ))}
        </div>
       
       
       

      <div className="w-full h-auto p-4 flex gap-4 justify-center">
        <Button onClick={handleSubmit} disabled={!date} >
          Submit
        </Button>
        <Button onClick={onViewRecords} variant="outline" disabled={!hasEntries}>
    View Records
  </Button>
        <Button onClick={handleReset} variant="outline">Reset</Button>
      </div>
      
    </>
  );
}