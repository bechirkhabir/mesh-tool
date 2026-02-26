import { useState } from "react";
import FilePicker from "./FilePicker";

export default function App() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow-lg p-4 text-center" style={{ width: "420px" }}>
        <h3 className="mb-4">Mesh Geometry Extractor</h3>

        <FilePicker onFileSelected={setFile} />

        {file && (
          <div className="mt-4">
            <div><strong>Selected:</strong> {file.name}</div>
            <div><strong>Size:</strong> {file.size.toLocaleString()} bytes</div>
          </div>
        )}
      </div>
    </div>
  );
}