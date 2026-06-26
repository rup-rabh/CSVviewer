import { AgGridReact } from "ag-grid-react";
import {
  ModuleRegistry,
  AllCommunityModule,
} from "ag-grid-community";

ModuleRegistry.registerModules([
  AllCommunityModule,
]);

interface DataGridProps {
  rowData: any[];
  selectedColumns: string[];
}

const DataGrid = ({
  rowData,
  selectedColumns,
}: DataGridProps) => {
  if (!rowData.length) return null;

  const sampleRow = rowData[0];

  const columnDefs = selectedColumns.map((column) => {
    const value = sampleRow[column];
    let filter = "agTextColumnFilter";

    // if (typeof value === "Number") {
    if (typeof value === "number") {
    filter = "agNumberColumnFilter";
    }
    // if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.text(value)) {
    // if (typeof value === "string" && /\d{4}-\d{2}-\d{2}/.test(value)) {
    if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
      filter = "agDateColumnFilter";
    }

    return {
      field: column,
      sortable: true,
      filter,
      floatingFilter: true,
      resizable: true,
    };
  });

  return (
    <section className="overflow-hidden rounded-[32px] border border-blue-200 bg-white shadow-sm shadow-slate-200/50">
      <div className="border-b border-blue-200 bg-slate-50 px-6 py-5 sm:px-8">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Data Preview</h2>
            <p className="text-sm text-slate-500">
              Browse and filter your selected CSV columns with enhanced grid styling.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700 shadow-sm">
            {rowData.length.toLocaleString()} rows loaded
          </span>
        </div>
      </div>

      <div className="ag-theme-alpine h-[540px] w-full bg-blue-50">
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          // pagination={true}
          defaultColDef={{
            flex: 1,
            filter: true,
            floatingFilter: true,
            sortable: true,
            resizable: true,
          }}
          animateRows={true}
          rowHeight={48}
          headerHeight={52}
        />
      </div>
    </section>
  );
};

export default DataGrid;