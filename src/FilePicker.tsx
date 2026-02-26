import { useRef } from "react";

type FilePickerProps = {
  onFileSelected: (file: File | null) => void;
};

export default function FilePicker({ onFileSelected }: FilePickerProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    onFileSelected(file);
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        onChange={handleChange}
        style={{ display: "none" }}
        accept=".mesh,.stl"
      />

      <button onClick={handleClick} style={{ padding: "10px 14px" }}>
        Browse for file…
      </button>
    </>
  );
}