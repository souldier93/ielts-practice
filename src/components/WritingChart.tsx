import type { WritingChartData } from '@/lib/types';

export function WritingChart({ data }: { data: WritingChartData }) {
  const ticks = [0, 20, 40, 60, 80, 90].filter((t) => t <= data.maxValue);

  return (
    <div className="min-w-0 max-w-full space-y-5">
      {/* Accessible Visual Grouped Bar Chart */}
      <figure
        aria-label={data.title}
        className="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4"
      >
        <figcaption className="mb-3">
          <h3 className="text-sm font-bold text-slate-900 sm:text-base">
            {data.title}
          </h3>
          <p className="text-xs text-slate-600">{data.subtitle}</p>
        </figcaption>

        {/* Legend */}
        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
          {data.series.map((s) => (
            <span key={s.name} className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-3 w-3 rounded-xs"
                style={{ backgroundColor: s.color }}
                aria-hidden="true"
              />
              {s.name}
            </span>
          ))}
        </div>

        {/* Responsive SVG Bar Chart */}
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 560 250"
            role="img"
            aria-label={`${data.title} — ${data.subtitle}`}
            className="h-auto w-full min-w-[300px]"
          >
            {/* Horizontal grid lines & Y axis labels */}
            {ticks.map((tick) => {
              const y = 205 - (tick / data.maxValue) * 170;
              return (
                <g key={tick}>
                  <line
                    x1={46}
                    y1={y}
                    x2={540}
                    y2={y}
                    stroke="#cbd5e1"
                    strokeDasharray={tick === 0 ? undefined : '3 3'}
                    strokeWidth={tick === 0 ? 1.5 : 1}
                  />
                  <text
                    x={38}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="11"
                    fill="#475569"
                    fontWeight="600"
                  >
                    {tick}
                    {data.unit}
                  </text>
                </g>
              );
            })}

            {/* Category Bar Groups */}
            {data.categories.map((cat, catIdx) => {
              const groupWidth = 490 / data.categories.length;
              const groupCenter = 50 + catIdx * groupWidth + groupWidth / 2;
              const barWidth = 30;
              const gap = 8;
              const totalBarsWidth =
                data.series.length * barWidth + (data.series.length - 1) * gap;
              const startX = groupCenter - totalBarsWidth / 2;

              return (
                <g key={cat}>
                  {data.series.map((serie, sIdx) => {
                    const val = serie.values[catIdx] ?? 0;
                    const barHeight = Math.max(
                      2,
                      (val / data.maxValue) * 170
                    );
                    const x = startX + sIdx * (barWidth + gap);
                    const y = 205 - barHeight;

                    return (
                      <g key={serie.name}>
                        <rect
                          x={x}
                          y={y}
                          width={barWidth}
                          height={barHeight}
                          rx={4}
                          fill={serie.color}
                        />
                        <text
                          x={x + barWidth / 2}
                          y={y - 6}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fill="#0f172a"
                        >
                          {val}
                          {data.unit}
                        </text>
                      </g>
                    );
                  })}

                  <text
                    x={groupCenter}
                    y={228}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#1e293b"
                  >
                    {cat}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </figure>

      {/* Detailed Statistical Data Table */}
      <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
          <caption className="bg-slate-50 px-4 py-2.5 text-left text-xs font-bold text-slate-800">
            Bảng phân rã chi tiết theo nguồn năng lượng (%)
          </caption>
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              {data.tableHeaders.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-3 py-2.5 font-semibold whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white text-slate-800">
            {data.tableRows.map((row, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className={`px-3 py-2 whitespace-nowrap ${
                      cellIdx === 0 || cellIdx === row.length - 1
                        ? 'font-semibold text-slate-900'
                        : 'text-slate-700'
                    }`}
                  >
                    {cell}
                    {typeof cell === 'number' ? '%' : ''}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
