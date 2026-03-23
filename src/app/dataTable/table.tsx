// components/TableRecords.tsx
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DrainEntry } from "@/app/DataInput/dataInputGroup";

interface Props {
  entries: DrainEntry[];
}

export function TableRecords({ entries }: Props) {
  return (
    <div className="w-full h-auto">
      <Table className="w-full">
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead className="text-center">Drain 1 (mL)</TableHead>
            <TableHead className="text-center">Drain 2 (mL)</TableHead>
            <TableHead className="text-center">Drain 3 (mL)</TableHead>
            <TableHead className="text-center">Drain 4 (mL)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map((entry, i) => (
            <TableRow key={i}>
              <TableCell className="font-medium">{format(entry.date, "PPP")}</TableCell>
              <TableCell className="text-center">{entry.drain1 ?? "—"}</TableCell>
              <TableCell className="text-center">{entry.drain2 ?? "—"}</TableCell>
              <TableCell className="text-center">{entry.drain3 ?? "—"}</TableCell>
              <TableCell className="text-center">{entry.drain4 ?? "—"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}