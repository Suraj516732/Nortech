"use client";

import { useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { SpecTable as SpecTableData } from "@/data/products";

type Range = { min: number; max: number };

function parseRange(value: string): Range | null {
  const match = value.replace(/%/g, "").match(/([\d.]+)\s*[–-]\s*([\d.]+)/);
  if (!match) return null;
  return { min: Number(match[1]), max: Number(match[2]) };
}

function buildGauge(data: SpecTableData) {
  const column = data.gaugeColumn;
  if (!column) return null;
  const index = data.columns.indexOf(column);
  if (index < 0) return null;

  const ranges = data.rows.map((row) => {
    const parsed = parseRange(row.values[index] ?? "");
    return parsed ? { grade: row.grade, ...parsed, label: row.values[index]! } : null;
  });
  if (ranges.some((r) => r === null)) return null;
  const valid = ranges as (Range & { grade: string; label: string })[];
  if (valid.length === 0) return null;

  const scaleMin = Math.floor(Math.min(...valid.map((r) => r.min)) - 5);
  const scaleMax = Math.ceil(Math.max(...valid.map((r) => r.max)) + 5);
  return { column, index, rows: valid, scaleMin, scaleMax };
}

type ProductSpecsProps = {
  data: SpecTableData;
  caption: string;
};

/** Grade tabs + optional main-element gauge + full table (desktop) / grade cards (mobile). */
export function ProductSpecs({ data, caption }: ProductSpecsProps) {
  const reduce = Boolean(useReducedMotion());
  const gauge = useMemo(() => buildGauge(data), [data]);
  const [active, setActive] = useState(0);
  const activeGrade = data.rows[active]?.grade ?? data.rows[0]?.grade;
  const activeRange = gauge?.rows[active];
  const activeRow = data.rows[active];

  const toPct = (value: number) => {
    if (!gauge) return 0;
    return ((value - gauge.scaleMin) / (gauge.scaleMax - gauge.scaleMin)) * 100;
  };

  return (
    <div>
      <div
        className="max-md:grid max-md:grid-cols-2 max-md:gap-2 md:-mx-0 md:flex md:flex-wrap md:gap-2 md:overflow-visible"
        role="tablist"
        aria-label="Grades"
      >
        {data.rows.map((row, i) => {
          const on = active === i;
          return (
            <button
              key={row.grade}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={`rounded-control px-4 py-2.5 text-[14px] font-semibold transition-colors duration-300 ease-precise max-md:w-full max-md:px-2 max-md:text-[13px] md:shrink-0 ${
                on ? "bg-scarlet text-white" : "bg-tint text-charcoal/75 hover:bg-charcoal/8 hover:text-charcoal"
              }`}
            >
              {row.grade}
            </button>
          );
        })}
      </div>

      {gauge && activeRange ? (
        <div className="mt-6 rounded-card border border-charcoal/10 bg-tint px-5 py-5 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-charcoal/55 uppercase">
              {gauge.column} range · {activeRange.grade}
            </p>
            <p className="font-display text-[22px] leading-none font-bold tabular-nums text-scarlet sm:text-[26px]">
              {activeRange.label}
            </p>
          </div>
          <div className="relative mt-5 h-3 overflow-hidden rounded-full bg-charcoal/10" aria-hidden="true">
            <span
              className={`absolute top-0 bottom-0 rounded-full bg-scarlet ${
                reduce ? "" : "transition-[left,width] duration-500 ease-precise"
              }`}
              style={{
                left: `${toPct(activeRange.min)}%`,
                width: `${Math.max(toPct(activeRange.max) - toPct(activeRange.min), 2)}%`,
              }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[12px] tabular-nums text-charcoal/45">
            <span>{gauge.scaleMin}%</span>
            <span>{gauge.scaleMax}%</span>
          </div>
        </div>
      ) : null}

      {/* Mobile: only the selected grade card; chemistry in 3 columns */}
      {activeRow ? (
        <div className="mt-6 md:hidden" aria-label={caption}>
          <div className="rounded-[14px] border border-scarlet/40 bg-scarlet/[0.04] p-4 shadow-[0_12px_28px_-20px_rgb(162_26_26/0.45)]">
            <p className="font-display text-[18px] font-bold text-scarlet">{activeRow.grade}</p>
            <dl className="mt-3 grid grid-cols-3 gap-x-2 gap-y-3">
              {data.columns.map((column, ci) => (
                <div key={column}>
                  <dt className="text-[11px] font-semibold tracking-[0.08em] text-charcoal/45 uppercase">{column}</dt>
                  <dd className="mt-0.5 text-[13px] tabular-nums text-charcoal/80">{activeRow.values[ci]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      ) : null}

      {/* Desktop / tablet: full table with highlighted row */}
      <figure className="m-0 mt-6 hidden md:block">
        <div className="overflow-hidden rounded-card border border-charcoal/12" role="region" aria-label={caption}>
          <table className="w-full border-collapse text-left">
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
              {data.rows.map((row, i) => {
                const on = row.grade === activeGrade;
                return (
                  <tr
                    key={row.grade}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActive(i);
                      }
                    }}
                    tabIndex={0}
                    className={`cursor-pointer border-t border-charcoal/10 transition-colors duration-300 ease-precise ${
                      on ? "bg-scarlet/[0.07]" : "odd:bg-white even:bg-tint hover:bg-scarlet/[0.04]"
                    }`}
                  >
                    <th
                      scope="row"
                      className={`px-5 py-4 font-display font-medium whitespace-nowrap ${on ? "text-scarlet" : ""}`}
                    >
                      {row.grade}
                    </th>
                    {row.values.map((value, index) => (
                      <td
                        key={`${row.grade}-${data.columns[index]}`}
                        className={`px-5 py-4 tabular-nums whitespace-nowrap ${
                          on && gauge && data.columns[index] === gauge.column
                            ? "font-semibold text-scarlet"
                            : "text-charcoal/80"
                        }`}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {data.note ? <figcaption className="mt-3 text-sm text-charcoal/70">{data.note}</figcaption> : null}
      </figure>
      {data.note ? <p className="mt-3 text-sm text-charcoal/70 md:hidden">{data.note}</p> : null}
    </div>
  );
}
