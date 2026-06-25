import { useState } from "react";

import FileUpload from "./components/FileUpload";
import ColumnSelector from "./components/ColumnSelector";
import DataGrid from "./components/DataGrid";

function App() {
  const [headers, setHeaders] = useState<string[]>([]);

  const [rowData, setRowData] = useState<any[]>([]);

  const [selectedColumns, setSelectedColumns] = useState<string[]>([]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-blue-100 text-slate-900 py-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_45%)]" />
      <div className="pointer-events-none absolute right-0 top-32 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(16,185,129,0.18),_transparent_50%)] blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="overflow-hidden rounded-[28px] border border-slate-200 bg-white/95 p-8 shadow-[0_35px_120px_-40px_rgba(15,23,42,0.25)] backdrop-blur-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">
                CSV Data Viewer
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Explore your CSV data with speed, clarity, and style.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                Drop in a CSV and instantly inspect rows, filter columns, and preview your dataset.
              </p>
            </div>
            <div className="rounded-[32px] bg-slate-100 px-5 py-4 text-sm text-slate-700 shadow-inner shadow-slate-100">
              Ready for data discovery — no install required.
            </div>
          </div>

          {/* <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm shadow-sm shadow-slate-100">
              <p className="font-semibold text-slate-900">Smart upload</p>
              <p className="mt-2 text-slate-500">Automatic CSV parsing with clean headers.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm shadow-sm shadow-slate-100">
              <p className="font-semibold text-slate-900">Flexible selection</p>
              <p className="mt-2 text-slate-500">Pick exactly which columns you want to analyze.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm shadow-sm shadow-slate-100">
              <p className="font-semibold text-slate-900">Responsive preview</p>
              <p className="mt-2 text-slate-500">Fast table layout with filtering and sorting.</p>
            </div>
          </div> */}
        </header>

        <main className="mt-7 space-y-6">
          <FileUpload
            setHeaders={setHeaders}
            setRowData={setRowData}
            setSelectedColumns={setSelectedColumns}
          />

          {headers.length > 0 && (
            <ColumnSelector
              headers={headers}
              selectedColumns={selectedColumns}
              setSelectedColumns={setSelectedColumns}
            />
          )}

          {headers.length > 0 && selectedColumns.length === 0 && (
            <div className="rounded-3xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700 shadow-sm">
              Please select at least one column to display.
            </div>
          )}

          {selectedColumns.length > 0 && (
            <DataGrid rowData={rowData} selectedColumns={selectedColumns} />
          )}

          <div className="rounded-[28px] border border-slate-200 bg-white/90 px-6 py-5 text-sm text-slate-500 shadow-sm shadow-slate-200/50 backdrop-blur-sm">
            <p>
              Pro tip: use the column selector to focus on the fields that matter most. Your data insights become clearer when you keep the grid lean.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;