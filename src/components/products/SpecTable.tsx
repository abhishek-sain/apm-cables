import type { SpecTableData } from "@/types/product";

export default function SpecTable({ table }: { table: SpecTableData }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full price-table bg-white rounded-lg overflow-hidden shadow">
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.note && <p className="text-sm text-gray-600 mt-3">{table.note}</p>}
    </div>
  );
}
