import type { SpecTable as SpecTableData } from "@/data/products";

type SpecTableProps = {
  data: SpecTableData;
  caption: string;
};

export function SpecTable({ data, caption }: SpecTableProps) {
  return (
    <figure className="m-0">
      <div className="overflow-x-auto rounded-card border border-charcoal/12" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full min-w-[560px] border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="bg-charcoal text-white">
              <th scope="col" className="px-5 py-4 text-label font-semibold uppercase">
                Grade
              </th>
              {data.columns.map((column) => (
                <th key={column} scope="col" className="px-5 py-4 text-label font-semibold uppercase">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row) => (
              <tr key={row.grade} className="border-t border-charcoal/10 odd:bg-white even:bg-tint">
                <th scope="row" className="px-5 py-4 font-display font-medium whitespace-nowrap">
                  {row.grade}
                </th>
                {row.values.map((value, index) => (
                  <td key={`${row.grade}-${data.columns[index]}`} className="px-5 py-4 tabular-nums whitespace-nowrap text-charcoal/80">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.note ? <figcaption className="mt-3 text-sm text-charcoal/70">{data.note}</figcaption> : null}
    </figure>
  );
}
