import type { WritingChartData } from '@/lib/types';

function buildYAxisTicks(maxValue: number): number[] {
  if (maxValue <= 0) return [0];
  const step =
    maxValue <= 50
      ? 10
      : maxValue <= 60
      ? 15
      : maxValue <= 100
      ? 20
      : Math.ceil(maxValue / 5 / 10) * 10;
  const ticks: number[] = [];
  for (let v = 0; v <= maxValue; v += step) {
    ticks.push(v);
  }
  if (ticks[ticks.length - 1] !== maxValue) {
    ticks.push(maxValue);
  }
  return ticks;
}

export function WritingChart({ data }: { data: WritingChartData }) {
  const ticks = buildYAxisTicks(data.maxValue);
  const isLine = data.chartType === 'line';
  const unitSuffix = data.unit ?? '';

  return (
    <div className="min-w-0 max-w-full space-y-5">
      {/* Accessible Visual Chart (Grouped Bar or Multi-Series Line) */}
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
                className={
                  isLine
                    ? 'inline-block h-1.5 w-4 rounded-full'
                    : 'inline-block h-3 w-3 rounded-xs'
                }
                style={{ backgroundColor: s.color }}
                aria-hidden="true"
              />
              {s.name}
            </span>
          ))}
        </div>

        {/* Responsive SVG Chart */}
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
                    x1={48}
                    y1={y}
                    x2={540}
                    y2={y}
                    stroke="#cbd5e1"
                    strokeDasharray={tick === 0 ? undefined : '3 3'}
                    strokeWidth={tick === 0 ? 1.5 : 1}
                  />
                  <text
                    x={40}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="11"
                    fill="#475569"
                    fontWeight="600"
                  >
                    {tick}
                    {unitSuffix}
                  </text>
                </g>
              );
            })}

            {isLine ? (
              <>
                {/* X-axis category labels for line chart */}
                {data.categories.map((cat, catIdx) => {
                  const xStep =
                    data.categories.length > 1
                      ? 450 / (data.categories.length - 1)
                      : 0;
                  const x = 68 + catIdx * xStep;
                  return (
                    <g key={cat}>
                      <line
                        x1={x}
                        y1={205}
                        x2={x}
                        y2={211}
                        stroke="#94a3b8"
                        strokeWidth={1.2}
                      />
                      <text
                        x={x}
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

                {/* Series polylines and point markers */}
                {data.series.map((serie, sIdx) => {
                  const xStep =
                    data.categories.length > 1
                      ? 450 / (data.categories.length - 1)
                      : 0;
                  const points = data.categories.map((_, catIdx) => {
                    const val = serie.values[catIdx] ?? 0;
                    const x = 68 + catIdx * xStep;
                    const y = 205 - (val / data.maxValue) * 170;
                    return { x, y, val };
                  });
                  const polylineStr = points
                    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
                    .join(' ');

                  return (
                    <g key={serie.name}>
                      <polyline
                        fill="none"
                        stroke={serie.color}
                        strokeWidth={2.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={polylineStr}
                      />
                      {points.map((pt, ptIdx) => (
                        <g key={`${serie.name}-${ptIdx}`}>
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={4.2}
                            fill="#ffffff"
                            stroke={serie.color}
                            strokeWidth={2.5}
                          />
                          <text
                            x={pt.x}
                            y={pt.y - (sIdx % 2 === 0 ? 9 : 10)}
                            textAnchor="middle"
                            fontSize="10"
                            fontWeight="700"
                            fill={serie.color}
                          >
                            {pt.val}
                            {unitSuffix}
                          </text>
                        </g>
                      ))}
                    </g>
                  );
                })}
              </>
            ) : (
              /* Category Bar Groups */
              data.categories.map((cat, catIdx) => {
                const groupWidth = 486 / Math.max(1, data.categories.length);
                const groupCenter = 52 + catIdx * groupWidth + groupWidth / 2;
                const gap = data.series.length >= 4 ? 4 : 7;
                const barWidth = Math.max(
                  14,
                  Math.min(
                    30,
                    Math.floor(
                      (groupWidth - 18 - (data.series.length - 1) * gap) /
                        Math.max(1, data.series.length)
                    )
                  )
                );
                const totalBarsWidth =
                  data.series.length * barWidth +
                  (data.series.length - 1) * gap;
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
                            rx={3}
                            fill={serie.color}
                          />
                          <text
                            x={x + barWidth / 2}
                            y={y - 5}
                            textAnchor="middle"
                            fontSize={data.series.length >= 4 ? '9.5' : '11'}
                            fontWeight="700"
                            fill="#0f172a"
                          >
                            {val}
                            {unitSuffix}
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
              })
            )}
          </svg>
        </div>
      </figure>

      {/* Detailed Statistical Data Table */}
      <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
          <caption className="bg-slate-50 px-4 py-2.5 text-left text-xs font-bold text-slate-800">
            {data.tableTitle ?? `Bảng số liệu chi tiết — ${data.title}`}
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
                    {typeof cell === 'number' ? unitSuffix : ''}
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
