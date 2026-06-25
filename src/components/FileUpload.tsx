import Papa from "papaparse";
import { useDropzone } from "react-dropzone";

interface FileUploadProps {
  setHeaders: React.Dispatch<React.SetStateAction<string[]>>;
  setRowData: React.Dispatch<React.SetStateAction<any[]>>;
  setSelectedColumns: React.Dispatch<React.SetStateAction<string[]>>;
}

const FileUpload = ({
  setHeaders,
  setRowData,
  setSelectedColumns,
}: FileUploadProps) => {
  const processFile = (file: File) => {
    if (!file.name.endsWith(".csv")) {
      alert("Please upload a valid CSV file");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
        dynamicTyping: true, // IMPORTANT

      complete: (result) => {
        const data = result.data as any[];

        if (!data.length) {
          alert("CSV is empty");
          return;
        }

        const extractedHeaders = Object.keys(data[0]);

        setHeaders(extractedHeaders);
        setRowData(data);
        setSelectedColumns(extractedHeaders);
      },

      error: () => {
        alert("Failed to parse CSV");
      },
    });
  };

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];

    if (!file) return;

    processFile(file);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
    },
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      className="group rounded-[32px] border-2 border-dashed border-blue-300 bg-slate-50 px-6 py-16 text-center transition hover:border-blue-400 hover:bg-slate-150"
    >
      <input {...getInputProps()} />

      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-200 text-3xl text-slate-700 transition group-hover:bg-slate-300">
          ⬆️
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Upload your CSV</h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Drag & drop a CSV file here, or click to browse your computer.
          </p>
        </div>
        <p className="text-sm text-slate-500">
          Only <span className="font-semibold text-slate-900">.csv</span> files are supported.
        </p>
      </div>
    </div>
  );
};

export default FileUpload;