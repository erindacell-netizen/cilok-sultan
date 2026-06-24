import { useState, useEffect } from "react";
import type { CilokItem } from "../types";

type Props = {
  kirimData: (data: CilokItem[]) => void;
};
const defaultItems: CilokItem[] = [
  { nama: "Telur", jml: "", sisa: "" },
  { nama: "Jamur", jml: "", sisa: "" },
  { nama: "Keju", jml: "", sisa: "" },
  { nama: "Tahu", jml: "", sisa: "" },
  { nama: "Pang", jml: "", sisa: "" },
];

export default function FormCilok({ kirimData }: Props) {
  const [items, setItems] = useState<CilokItem[]>(() => {
    try {
      const saved = localStorage.getItem("cilokData");

      if (!saved) return defaultItems;

      const parsed = JSON.parse(saved);

      return defaultItems.map((item, index) => ({
        ...item,
        ...(parsed[index] || {}),
      }));
    } catch {
      return defaultItems;
    }
  });

  const handleChange = (
    index: number,
    field: keyof CilokItem,
    value: string,
  ) => {
    const newItems = [...items];

    if (field === "nama") {
      newItems[index][field] = value as never;
    } else {
      newItems[index][field] = (value === "" ? 0 : Number(value)) as never;
    }

    setItems(newItems);
  };

  const totalJml = items.reduce((a, b) => a + Number(b.jml || 0), 0);

  const totalSisa = items.reduce((a, b) => a + Number(b.sisa || 0), 0);

  const totalLaku = items.reduce(
    (a, b) => a + (Number(b.jml || 0) - Number(b.sisa || 0)),
    0,
  );

  // simpan ke localStorage setiap data berubah
  useEffect(() => {
    localStorage.setItem("cilokData", JSON.stringify(items));

    kirimData(items);
  }, [items, kirimData]);

  return (
    <div className="w-fit rounded-md p-4 text-sm">
      <h1 className="text-xl font-bold mb-4">Cilok</h1>
      {/* Header */}
      <div className="grid grid-cols-4 pb-3 text-center">
        <div>nama</div>
        <div className="border-l border-gray-500">jml</div>
        <div className="border-l border-gray-500">sisa</div>
        <div className="border-l border-gray-500">laku</div>
      </div>

      <div className="border-t border-gray-500">
        {items.map((item, index) => {
          const laku = Number(item.jml) - Number(item.sisa);

          return (
            <div
              key={index}
              className="grid grid-cols-4 items-center text-center"
            >
              <input
                type="text"
                value={item.nama}
                onChange={(e) => handleChange(index, "nama", e.target.value)}
                className="w-full bg-transparent p-1 outline-none"
              />

              <input
                type="text"
                value={item.jml}
                onChange={(e) => handleChange(index, "jml", e.target.value)}
                className="w-full border-l border-gray-500 bg-transparent p-1 text-center outline-none"
              />

              <input
                type="text"
                value={item.sisa}
                onChange={(e) => handleChange(index, "sisa", e.target.value)}
                className="w-full border-l border-gray-500 bg-transparent p-1 text-center outline-none"
              />

              <div className="border-l border-gray-500 p-1">{laku}</div>
            </div>
          );
        })}

        {/* Total */}
        <div className="grid grid-cols-4 border-t border-gray-500 text-center font-medium">
          <div className="p-1">Total</div>

          <div className="border-l border-gray-500 p-1">{totalJml}</div>

          <div className="border-l border-gray-500 p-1">{totalSisa}</div>

          <div className="border-l border-gray-500 p-1">{totalLaku}</div>
        </div>
      </div>
    </div>
  );
}
