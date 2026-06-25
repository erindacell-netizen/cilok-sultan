import { useEffect, useState } from "react";

type FormUangProps = {
  kirimData: (data: number) => void;
};

export default function FormUang({ kirimData }: FormUangProps) {
  const [uang, setUang] = useState<string>(() => {
    return localStorage.getItem("uang") || "";
  });

  useEffect(() => {
    const nilai = Number(uang) || 0;

    kirimData(nilai);
    localStorage.setItem("uang", uang);
  }, [uang, kirimData]);

  return (
    <div className="p-4 border rounded-lg shadow-sm">
      <label className="block mb-2 font-semibold">Uang</label>

      <input
        type="number"
        value={uang}
        onChange={(e) => setUang(e.target.value)}
        placeholder="Masukkan jumlah uang"
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}
