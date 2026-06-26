interface ColumnSelectorProps {
  headers: string[];
  selectedColumns: string[];
  setSelectedColumns: React.Dispatch<
    React.SetStateAction<string[]>
  >;
}

const ColumnSelector = ({
  headers,
  selectedColumns,
  setSelectedColumns,
}: ColumnSelectorProps) => {
  const handleToggle = (column: string) => {
    setSelectedColumns((prev) =>
      prev.includes(column)
        ? prev.filter((item) => item !== column)
        : [...prev, column]
    );
  };
  // const handleToggle = (column: string) => {
  //   setSelectedColumns((prev) =>
  //   {
  //     if (prev.includes(column)) {
  //       return prev.filter((item) => item !== column);
  //     } else {
  //       return [...prev, column];
  //     }
  //   }
  //   );
  // };
  
  return (
    <section className="rounded-[32px] border border-blue-200 bg-white p-6 shadow-sm shadow-slate-200/50">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Select Columns</h2>
          <p className="mt-2 text-sm text-slate-500">
            Pick the fields you want to display in the grid. You can select all or clear your current selection.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedColumns(headers)}
            className="rounded-full bg-blue-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Select All
          </button>
          <button
            onClick={() => setSelectedColumns([])}
            className="rounded-full border border-blue-300 bg-white px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-slate-50"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {headers.map((header) => {
          const isSelected = selectedColumns.includes(header);

          return (
            <label
              key={header}
              className={`relative flex cursor-pointer items-center justify-between gap-3 rounded-3xl border px-4 py-3 text-sm transition ${
                isSelected
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900 shadow-sm"
                  : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-slate-100"
              }`}
            >
              <span className="truncate">{header}</span>
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm font-semibold transition ${
                  isSelected
                    ? "border-emerald-300 bg-emerald-100 text-emerald-800"
                    : "border-slate-300 bg-white text-slate-500"
                }`}
              >
                {isSelected ? "✓" : "+"}
              </span>
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handleToggle(header)}
                className="pointer-events-none absolute opacity-0"
              />
            </label>
          );
        })}
      </div>
    </section>
  );
};

export default ColumnSelector;