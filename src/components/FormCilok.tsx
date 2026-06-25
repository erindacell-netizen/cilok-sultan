// import { useState, useEffect } from "react";
// import type { CilokItem } from "../types";

// type Props = {
//   kirimData: (data: CilokItem[]) => void;
// };
// const defaultItems: CilokItem[] = [
//   { nama: "Telur", jml: "", sisa: "" },
//   { nama: "Jamur", jml: "", sisa: "" },
//   { nama: "Keju", jml: "", sisa: "" },
//   { nama: "Tahu", jml: "", sisa: "" },
//   { nama: "Pang", jml: "", sisa: "" },
// ];

// export default function FormCilok({ kirimData }: Props) {
//   const [items, setItems] = useState<CilokItem[]>(() => {
//     try {
//       const saved = localStorage.getItem("cilokData");

//       if (!saved) return defaultItems;

//       const parsed = JSON.parse(saved);

//       return defaultItems.map((item, index) => ({
//         ...item,
//         ...(parsed[index] || {}),
//       }));
//     } catch {
//       return defaultItems;
//     }
//   });

//   const handleChange = (
//     index: number,
//     field: keyof CilokItem,
//     value: string,
//   ) => {
//     const newItems = [...items];

//     if (field === "nama") {
//       newItems[index][field] = value as never;
//     } else {
//       newItems[index][field] = (value === "" ? 0 : Number(value)) as never;
//     }

//     setItems(newItems);
//   };

//   const totalJml = items.reduce((a, b) => a + Number(b.jml || 0), 0);

//   const totalSisa = items.reduce((a, b) => a + Number(b.sisa || 0), 0);

//   const totalLaku = items.reduce(
//     (a, b) => a + (Number(b.jml || 0) - Number(b.sisa || 0)),
//     0,
//   );

//   // simpan ke localStorage setiap data berubah
//   useEffect(() => {
//     localStorage.setItem("cilokData", JSON.stringify(items));

//     kirimData(items);
//   }, [items, kirimData]);

//   return (
//     <div className="w-fit rounded-md p-4 text-sm border border-amber-400">
//       <h1 className="text-xl font-bold mb-4">Cilok</h1>
//       {/* Header */}
//       <div className="grid grid-cols-4 pb-3 text-center">
//         <div></div>
//         <div className="border-l border-gray-500">jml</div>
//         <div className="border-l border-gray-500">sisa</div>
//         <div className="border-l border-gray-500">laku</div>
//       </div>

//       <div className="border-t border-gray-500">
//         {items.map((item, index) => {
//           const laku = Number(item.jml) - Number(item.sisa);

//           return (
//             <div
//               key={index}
//               className="grid grid-cols-4 items-center text-center"
//             >
//               <input
//                 type="text"
//                 value={item.nama}
//                 onChange={(e) => handleChange(index, "nama", e.target.value)}
//                 className="w-full bg-transparent p-1 outline-none"
//               />

//               <input
//                 type="text"
//                 value={item.jml}
//                 onChange={(e) => handleChange(index, "jml", e.target.value)}
//                 className="w-full border-l border-gray-500 bg-transparent p-1 text-center outline-none"
//               />

//               <input
//                 type="text"
//                 value={item.sisa}
//                 onChange={(e) => handleChange(index, "sisa", e.target.value)}
//                 className="w-full border-l border-gray-500 bg-transparent p-1 text-center outline-none"
//               />

//               <div className="border-l border-gray-500 p-1">{laku}</div>
//             </div>
//           );
//         })}

//         {/* Total */}
//         <div className="grid grid-cols-4 border-t border-gray-500 text-center font-medium">
//           <div className="p-1">Total</div>

//           <div className="border-l border-gray-500 p-1">{totalJml}</div>

//           <div className="border-l border-gray-500 p-1">{totalSisa}</div>

//           <div className="border-l border-gray-500 p-1">{totalLaku}</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // =============================
// import { useMemo, useState } from "react";

// type CilokItem = {
//   nama: string;
//   jumlah: number | "";
//   sisa: number | "";
// };

// const DATA_AWAL: CilokItem[] = [
//   { nama: "Telur", jumlah: "", sisa: "" },
//   { nama: "Tahu", jumlah: "", sisa: "" },
//   { nama: "Pangsit", jumlah: "", sisa: "" },
//   { nama: "Keju", jumlah: "", sisa: "" },
//   { nama: "Jamur", jumlah: "", sisa: "" },
// ];

// export default function FormCilok() {
//   const [data, setData] = useState<CilokItem[]>(DATA_AWAL);

//   const ubahData = (index: number, field: "jumlah" | "sisa", value: string) => {
//     const baru = [...data];
//     baru[index] = {
//       ...baru[index],
//       [field]: value === "" ? "" : Number(value),
//     };
//     setData(baru);
//   };

//   const total = useMemo(() => {
//     return data.reduce((sum, item) => {
//       const jumlah = Number(item.jumlah) || 0;
//       const sisa = Number(item.sisa) || 0;
//       return sum + (jumlah - sisa);
//     }, 0);
//   }, [data]);

//   return (
//     <form className="space-y-3">
//       <div className="grid grid-cols-4 gap-2 font-semibold">
//         <div>Nama</div>
//         <div>Jumlah</div>
//         <div>Sisa</div>
//         <div>Laku</div>
//       </div>

//       {data.map((item, index) => {
//         const laku = (Number(item.jumlah) || 0) - (Number(item.sisa) || 0);

//         return (
//           <div key={item.nama} className="grid grid-cols-4 gap-2">
//             <input
//               value={item.nama}
//               readOnly
//               className="border p-2 rounded bg-gray-100"
//             />

//             <input
//               type="number"
//               value={item.jumlah}
//               onChange={(e) => ubahData(index, "jumlah", e.target.value)}
//               className="border p-2 rounded"
//             />

//             <input
//               type="number"
//               value={item.sisa}
//               onChange={(e) => ubahData(index, "sisa", e.target.value)}
//               className="border p-2 rounded"
//             />

//             <input
//               value={laku}
//               readOnly
//               className="border p-2 rounded bg-gray-100"
//             />
//           </div>
//         );
//       })}

//       <div className="flex justify-end border-t pt-3 font-bold text-lg">
//         Total Laku: {total}
//       </div>
//     </form>
//   );
// }

// ========================================
// import { useState } from "react";

// type Item = {
//   nama: string;
//   jumlahs: string[];
//   sisa: number | "";
// };

// const initialData: Item[] = [
//   { nama: "Telur", jumlahs: [""], sisa: "" },
//   { nama: "Tahu", jumlahs: [""], sisa: "" },
//   { nama: "Pangsit", jumlahs: [""], sisa: "" },
//   { nama: "Keju", jumlahs: [""], sisa: "" },
//   { nama: "Jamur", jumlahs: [""], sisa: "" },
// ];

// export default function FormCilok() {
//   const [data, setData] = useState(initialData);

//   const handleJumlahChange = (
//     rowIndex: number,
//     inputIndex: number,
//     value: string,
//   ) => {
//     const newData = [...data];
//     const jumlahs = [...newData[rowIndex].jumlahs];

//     jumlahs[inputIndex] = value;

//     // tambah input baru jika input terakhir diisi
//     if (inputIndex === jumlahs.length - 1 && value.trim() !== "") {
//       jumlahs.push("");
//     }

//     // hapus input kosong kecuali yang terakhir
//     const filtered = jumlahs.filter(
//       (v, i) => v !== "" || i === jumlahs.length - 1,
//     );

//     newData[rowIndex].jumlahs = filtered;
//     setData(newData);
//   };

//   const handleSisaChange = (rowIndex: number, value: string) => {
//     const newData = [...data];
//     newData[rowIndex].sisa = value === "" ? "" : Number(value);
//     setData(newData);
//   };

//   return (
//     <div className="space-y-4">
//       {data.map((item, rowIndex) => {
//         const totalJumlah = item.jumlahs.reduce(
//           (sum, val) => sum + (Number(val) || 0),
//           0,
//         );

//         const laku = totalJumlah - (Number(item.sisa) || 0);

//         return (
//           <div key={item.nama} className="border rounded p-3 space-y-2">
//             <h3 className="font-bold">{item.nama}</h3>

//             <div>
//               <label>Jumlah</label>

//               <div className="flex flex-wrap gap-2 mt-1">
//                 {item.jumlahs.map((jml, inputIndex) => (
//                   <input
//                     key={inputIndex}
//                     type="number"
//                     value={jml}
//                     onChange={(e) =>
//                       handleJumlahChange(rowIndex, inputIndex, e.target.value)
//                     }
//                     className="w-24 border rounded p-2"
//                     placeholder="0"
//                   />
//                 ))}
//               </div>

//               <p className="text-sm mt-1">Total Jumlah: {totalJumlah}</p>
//             </div>

//             <div>
//               <label>Sisa</label>
//               <input
//                 type="number"
//                 value={item.sisa}
//                 onChange={(e) => handleSisaChange(rowIndex, e.target.value)}
//                 className="w-24 border rounded p-2 ml-2"
//               />
//             </div>

//             <div>
//               <strong>Laku: {laku}</strong>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// =========================
// import { useMemo, useState } from "react";

// type Item = {
//   nama: string;
//   jumlahs: string[];
//   sisas: string[];
// };

// const initialData: Item[] = [
//   { nama: "Telur", jumlahs: [""], sisas: [""] },
//   { nama: "Tahu", jumlahs: [""], sisas: [""] },
//   { nama: "Pangsit", jumlahs: [""], sisas: [""] },
//   { nama: "Keju", jumlahs: [""], sisas: [""] },
//   { nama: "Jamur", jumlahs: [""], sisas: [""] },
// ];

// export default function FormCilok() {
//   const [data, setData] = useState<Item[]>(initialData);

//   const handleDynamicInput = (
//     rowIndex: number,
//     field: "jumlahs" | "sisas",
//     inputIndex: number,
//     value: string,
//   ) => {
//     const newData = [...data];
//     const inputs = [...newData[rowIndex][field]];

//     inputs[inputIndex] = value;

//     // Tambah input baru jika input terakhir diisi
//     if (inputIndex === inputs.length - 1 && value.trim() !== "") {
//       inputs.push("");
//     }

//     // Hapus input kosong kecuali yang terakhir
//     const filtered = inputs.filter(
//       (item, index) => item !== "" || index === inputs.length - 1,
//     );

//     newData[rowIndex][field] = filtered;
//     setData(newData);
//   };

//   const grandTotalJumlah = useMemo(() => {
//     return data.reduce((total, item) => {
//       return (
//         total + item.jumlahs.reduce((sum, val) => sum + (Number(val) || 0), 0)
//       );
//     }, 0);
//   }, [data]);

//   const grandTotalSisa = useMemo(() => {
//     return data.reduce((total, item) => {
//       return (
//         total + item.sisas.reduce((sum, val) => sum + (Number(val) || 0), 0)
//       );
//     }, 0);
//   }, [data]);

//   const grandTotalLaku = useMemo(() => {
//     return grandTotalJumlah - grandTotalSisa;
//   }, [grandTotalJumlah, grandTotalSisa]);

//   return (
//     <div className="space-y-4">
//       <h2 className="text-xl font-bold">Form Cilok</h2>

//       {data.map((item, rowIndex) => {
//         const totalJumlah = item.jumlahs.reduce(
//           (sum, val) => sum + (Number(val) || 0),
//           0,
//         );

//         const totalSisa = item.sisas.reduce(
//           (sum, val) => sum + (Number(val) || 0),
//           0,
//         );

//         const laku = totalJumlah - totalSisa;

//         return (
//           <div key={item.nama} className="border rounded-lg p-4 shadow-sm">
//             <h3 className="font-semibold text-lg mb-3">{item.nama}</h3>

//             {/* JUMLAH */}
//             <div className="mb-4">
//               <label className="block font-medium mb-2">Jumlah</label>

//               <div className="flex flex-wrap gap-2">
//                 {item.jumlahs.map((value, inputIndex) => (
//                   <input
//                     key={inputIndex}
//                     type="number"
//                     min="0"
//                     value={value}
//                     placeholder="0"
//                     onChange={(e) =>
//                       handleDynamicInput(
//                         rowIndex,
//                         "jumlahs",
//                         inputIndex,
//                         e.target.value,
//                       )
//                     }
//                     className="w-24 border rounded-md px-3 py-2"
//                   />
//                 ))}
//               </div>

//               <p className="mt-2 text-sm font-medium">
//                 Total Jumlah: {totalJumlah}
//               </p>
//             </div>

//             {/* SISA */}
//             <div className="mb-4">
//               <label className="block font-medium mb-2">Sisa</label>

//               <div className="flex flex-wrap gap-2">
//                 {item.sisas.map((value, inputIndex) => (
//                   <input
//                     key={inputIndex}
//                     type="number"
//                     min="0"
//                     value={value}
//                     placeholder="0"
//                     onChange={(e) =>
//                       handleDynamicInput(
//                         rowIndex,
//                         "sisas",
//                         inputIndex,
//                         e.target.value,
//                       )
//                     }
//                     className="w-24 border rounded-md px-3 py-2"
//                   />
//                 ))}
//               </div>

//               <p className="mt-2 text-sm font-medium">
//                 Total Sisa: {totalSisa}
//               </p>
//             </div>

//             {/* LAKU */}
//             <div className="bg-gray-100 rounded-md p-3">
//               <span className="font-semibold">Laku: {laku}</span>
//             </div>
//           </div>
//         );
//       })}

//       {/* TOTAL SEMUA */}
//       <div className="sticky bottom-0 bg-white border rounded-lg p-4 shadow">
//         <h3 className="text-lg font-bold mb-3">Rekap Keseluruhan</h3>

//         <div className="grid grid-cols-3 gap-4">
//           <div className="border rounded p-3">
//             <p className="text-sm text-gray-500">Total Jumlah</p>
//             <p className="text-2xl font-bold">{grandTotalJumlah}</p>
//           </div>

//           <div className="border rounded p-3">
//             <p className="text-sm text-gray-500">Total Sisa</p>
//             <p className="text-2xl font-bold">{grandTotalSisa}</p>
//           </div>

//           <div className="border rounded p-3">
//             <p className="text-sm text-gray-500">Total Laku</p>
//             <p className="text-2xl font-bold">{grandTotalLaku}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// ===================================
// import { useEffect, useMemo, useState } from "react";

// type Item = {
//   nama: string;
//   jumlahs: string[];
//   sisas: string[];
// };

// const STORAGE_KEY = "form-cilok-data";

// const initialData: Item[] = [
//   { nama: "Telur", jumlahs: [""], sisas: [""] },
//   { nama: "Tahu", jumlahs: [""], sisas: [""] },
//   { nama: "Pangsit", jumlahs: [""], sisas: [""] },
//   { nama: "Keju", jumlahs: [""], sisas: [""] },
//   { nama: "Jamur", jumlahs: [""], sisas: [""] },
// ];

// export default function FormCilok() {
//   const [data, setData] = useState<Item[]>(() => {
//     const saved = localStorage.getItem(STORAGE_KEY);

//     if (saved) {
//       try {
//         return JSON.parse(saved);
//       } catch {
//         return initialData;
//       }
//     }

//     return initialData;
//   });

//   // Simpan ke localStorage setiap data berubah
//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
//   }, [data]);

//   const handleDynamicInput = (
//     rowIndex: number,
//     field: "jumlahs" | "sisas",
//     inputIndex: number,
//     value: string,
//   ) => {
//     const newData = [...data];
//     const inputs = [...newData[rowIndex][field]];

//     inputs[inputIndex] = value;

//     if (inputIndex === inputs.length - 1 && value.trim() !== "") {
//       inputs.push("");
//     }

//     const filtered = inputs.filter(
//       (item, index) => item !== "" || index === inputs.length - 1,
//     );

//     newData[rowIndex][field] = filtered;
//     setData(newData);
//   };

//   const grandTotalJumlah = useMemo(() => {
//     return data.reduce((total, item) => {
//       return (
//         total + item.jumlahs.reduce((sum, val) => sum + (Number(val) || 0), 0)
//       );
//     }, 0);
//   }, [data]);

//   const grandTotalSisa = useMemo(() => {
//     return data.reduce((total, item) => {
//       return (
//         total + item.sisas.reduce((sum, val) => sum + (Number(val) || 0), 0)
//       );
//     }, 0);
//   }, [data]);

//   const grandTotalLaku = useMemo(() => {
//     return grandTotalJumlah - grandTotalSisa;
//   }, [grandTotalJumlah, grandTotalSisa]);

//   const resetData = () => {
//     localStorage.removeItem(STORAGE_KEY);
//     setData(initialData);
//   };

//   return (
//     <div className="space-y-4">
//       <div className="flex justify-between items-center">
//         <h2 className="text-xl font-bold">Form Cilok</h2>

//         <button
//           onClick={resetData}
//           className="px-4 py-2 bg-red-500 text-white rounded"
//         >
//           Reset Data
//         </button>
//       </div>

//       {/* isi form tetap sama seperti kode Anda */}

//       <div className="sticky bottom-0 bg-white border rounded-lg p-4 shadow">
//         <h3 className="text-lg font-bold mb-3">Rekap Keseluruhan</h3>

//         <div className="grid grid-cols-3 gap-4">
//           <div className="border rounded p-3">
//             <p className="text-sm text-gray-500">Total Jumlah</p>
//             <p className="text-2xl font-bold">{grandTotalJumlah}</p>
//           </div>

//           <div className="border rounded p-3">
//             <p className="text-sm text-gray-500">Total Sisa</p>
//             <p className="text-2xl font-bold">{grandTotalSisa}</p>
//           </div>

//           <div className="border rounded p-3">
//             <p className="text-sm text-gray-500">Total Laku</p>
//             <p className="text-2xl font-bold">{grandTotalLaku}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// =====================

// import { useEffect, useMemo, useState } from "react";

// type Item = {
//   nama: string;
//   jumlahs: string[];
//   sisas: string[];
// };

// const STORAGE_KEY = "form-cilok-data";

// const initialData: Item[] = [
//   { nama: "Telur", jumlahs: [""], sisas: [""] },
//   { nama: "Tahu", jumlahs: [""], sisas: [""] },
//   { nama: "Pangsit", jumlahs: [""], sisas: [""] },
//   { nama: "Keju", jumlahs: [""], sisas: [""] },
//   { nama: "Jamur", jumlahs: [""], sisas: [""] },
// ];

// export default function FormCilok() {
//   const [data, setData] = useState<Item[]>(initialData);
//   const [isLoaded, setIsLoaded] = useState(false);

//   // Load data dari localStorage
//   useEffect(() => {
//     const savedData = localStorage.getItem(STORAGE_KEY);

//     if (savedData) {
//       try {
//         setData(JSON.parse(savedData));
//       } catch (error) {
//         console.error("Gagal membaca localStorage:", error);
//       }
//     }

//     setIsLoaded(true);
//   }, []);

//   // Simpan otomatis ke localStorage
//   useEffect(() => {
//     if (!isLoaded) return;

//     localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
//   }, [data, isLoaded]);

//   const handleDynamicInput = (
//     rowIndex: number,
//     field: "jumlahs" | "sisas",
//     inputIndex: number,
//     value: string,
//   ) => {
//     setData((prev) => {
//       const newData = [...prev];
//       const inputs = [...newData[rowIndex][field]];

//       inputs[inputIndex] = value;

//       // Tambah input baru jika input terakhir diisi
//       if (inputIndex === inputs.length - 1 && value.trim() !== "") {
//         inputs.push("");
//       }

//       // Hapus input kosong kecuali yang terakhir
//       const filtered = inputs.filter(
//         (item, index) => item !== "" || index === inputs.length - 1,
//       );

//       newData[rowIndex][field] = filtered;

//       return newData;
//     });
//   };

//   const grandTotalJumlah = useMemo(() => {
//     return data.reduce((total, item) => {
//       return (
//         total + item.jumlahs.reduce((sum, val) => sum + (Number(val) || 0), 0)
//       );
//     }, 0);
//   }, [data]);

//   const grandTotalSisa = useMemo(() => {
//     return data.reduce((total, item) => {
//       return (
//         total + item.sisas.reduce((sum, val) => sum + (Number(val) || 0), 0)
//       );
//     }, 0);
//   }, [data]);

//   const grandTotalLaku = useMemo(() => {
//     return grandTotalJumlah - grandTotalSisa;
//   }, [grandTotalJumlah, grandTotalSisa]);

//   const resetData = () => {
//     if (!confirm("Yakin ingin menghapus semua data?")) return;

//     localStorage.removeItem(STORAGE_KEY);
//     setData(initialData);
//   };

//   return (
//     <div className="max-w-5xl mx-auto p-4 space-y-4">
//       <div className="flex items-center justify-between">
//         <h2 className="text-2xl font-bold">Form Cilok</h2>

//         <button
//           onClick={resetData}
//           className="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600"
//         >
//           Reset Data
//         </button>
//       </div>

//       {data.map((item, rowIndex) => {
//         const totalJumlah = item.jumlahs.reduce(
//           (sum, val) => sum + (Number(val) || 0),
//           0,
//         );

//         const totalSisa = item.sisas.reduce(
//           (sum, val) => sum + (Number(val) || 0),
//           0,
//         );

//         const laku = totalJumlah - totalSisa;

//         return (
//           <div
//             key={item.nama}
//             className="border rounded-lg p-4 shadow-sm bg-white"
//           >
//             <h3 className="font-semibold text-lg mb-4">{item.nama}</h3>

//             {/* JUMLAH */}
//             <div className="mb-4">
//               <label className="block font-medium mb-2">Jumlah</label>

//               <div className="flex flex-wrap gap-2">
//                 {item.jumlahs.map((value, inputIndex) => (
//                   <input
//                     key={inputIndex}
//                     type="number"
//                     min="0"
//                     value={value}
//                     placeholder="0"
//                     onChange={(e) =>
//                       handleDynamicInput(
//                         rowIndex,
//                         "jumlahs",
//                         inputIndex,
//                         e.target.value,
//                       )
//                     }
//                     className="w-24 border rounded-md px-3 py-2"
//                   />
//                 ))}
//               </div>

//               <p className="mt-2 text-sm font-medium">
//                 Total Jumlah: {totalJumlah}
//               </p>
//             </div>

//             {/* SISA */}
//             <div className="mb-4">
//               <label className="block font-medium mb-2">Sisa</label>

//               <div className="flex flex-wrap gap-2">
//                 {item.sisas.map((value, inputIndex) => (
//                   <input
//                     key={inputIndex}
//                     type="number"
//                     min="0"
//                     value={value}
//                     placeholder="0"
//                     onChange={(e) =>
//                       handleDynamicInput(
//                         rowIndex,
//                         "sisas",
//                         inputIndex,
//                         e.target.value,
//                       )
//                     }
//                     className="w-24 border rounded-md px-3 py-2"
//                   />
//                 ))}
//               </div>

//               <p className="mt-2 text-sm font-medium">
//                 Total Sisa: {totalSisa}
//               </p>
//             </div>

//             {/* LAKU */}
//             <div className="bg-gray-100 rounded-md p-3">
//               <span className="font-semibold">Laku: {laku}</span>
//             </div>
//           </div>
//         );
//       })}

//       {/* REKAP */}
//       <div className="sticky bottom-0 bg-white border rounded-lg p-4 shadow-lg">
//         <h3 className="text-lg font-bold mb-3">Rekap Keseluruhan</h3>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div className="border rounded p-3">
//             <p className="text-sm text-gray-500">Total Jumlah</p>
//             <p className="text-2xl font-bold">{grandTotalJumlah}</p>
//           </div>

//           <div className="border rounded p-3">
//             <p className="text-sm text-gray-500">Total Sisa</p>
//             <p className="text-2xl font-bold">{grandTotalSisa}</p>
//           </div>

//           <div className="border rounded p-3">
//             <p className="text-sm text-gray-500">Total Laku</p>
//             <p className="text-2xl font-bold">{grandTotalLaku}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// ==========================
// import { useEffect, useMemo, useState } from "react";
// import type { CilokItem } from "../types";

// type Item = {
//   nama: string;
//   jumlahs: string[];
//   sisas: string[];
// };

// type FormCilokProps = {
//   kirimData: (data: CilokItem[]) => void;
// };

// const STORAGE_KEY = "form-cilok-data";

// const initialData: Item[] = [
//   { nama: "Telur", jumlahs: [""], sisas: [""] },
//   { nama: "Tahu", jumlahs: [""], sisas: [""] },
//   { nama: "Pangsit", jumlahs: [""], sisas: [""] },
//   { nama: "Keju", jumlahs: [""], sisas: [""] },
//   { nama: "Jamur", jumlahs: [""], sisas: [""] },
// ];

// export default function FormCilok({ kirimData }: FormCilokProps) {
//   const [data, setData] = useState<Item[]>(initialData);

//   // Ambil data dari localStorage saat pertama render
//   useEffect(() => {
//     const saved = localStorage.getItem(STORAGE_KEY);

//     if (saved) {
//       try {
//         setData(JSON.parse(saved));
//       } catch (error) {
//         console.error("Gagal membaca localStorage:", error);
//       }
//     }
//   }, []);

//   // Simpan ke localStorage + kirim ke parent
//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

//     const hasil: CilokItem[] = data.map((item) => {
//       const jumlah = item.jumlahs.reduce(
//         (sum, val) => sum + (Number(val) || 0),
//         0,
//       );

//       const sisa = item.sisas.reduce((sum, val) => sum + (Number(val) || 0), 0);

//       return {
//         nama: item.nama,
//         jumlah,
//         sisa,
//         laku: jumlah - sisa,
//       };
//     });

//     kirimData(hasil);
//   }, [data, kirimData]);

//   const handleDynamicInput = (
//     rowIndex: number,
//     field: "jumlahs" | "sisas",
//     inputIndex: number,
//     value: string,
//   ) => {
//     const newData = [...data];
//     const inputs = [...newData[rowIndex][field]];

//     inputs[inputIndex] = value;

//     // tambah input baru jika input terakhir diisi
//     if (inputIndex === inputs.length - 1 && value.trim() !== "") {
//       inputs.push("");
//     }

//     // hapus input kosong di tengah
//     const filtered = inputs.filter(
//       (item, index) => item !== "" || index === inputs.length - 1,
//     );

//     newData[rowIndex][field] = filtered;
//     setData(newData);
//   };

//   const resetData = () => {
//     localStorage.removeItem(STORAGE_KEY);
//     setData(initialData);
//   };

//   const grandTotalJumlah = useMemo(() => {
//     return data.reduce((total, item) => {
//       return (
//         total + item.jumlahs.reduce((sum, val) => sum + (Number(val) || 0), 0)
//       );
//     }, 0);
//   }, [data]);

//   const grandTotalSisa = useMemo(() => {
//     return data.reduce((total, item) => {
//       return (
//         total + item.sisas.reduce((sum, val) => sum + (Number(val) || 0), 0)
//       );
//     }, 0);
//   }, [data]);

//   const grandTotalLaku = useMemo(() => {
//     return grandTotalJumlah - grandTotalSisa;
//   }, [grandTotalJumlah, grandTotalSisa]);

//   return (
//     <div className="space-y-4">
//       <div className="flex items-center justify-between">
//         <h2 className="text-xl font-bold">Form Cilok</h2>

//         <button
//           type="button"
//           onClick={resetData}
//           className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
//         >
//           Reset
//         </button>
//       </div>

//       {data.map((item, rowIndex) => {
//         const totalJumlah = item.jumlahs.reduce(
//           (sum, val) => sum + (Number(val) || 0),
//           0,
//         );

//         const totalSisa = item.sisas.reduce(
//           (sum, val) => sum + (Number(val) || 0),
//           0,
//         );

//         const laku = totalJumlah - totalSisa;

//         return (
//           <div key={item.nama} className="rounded-lg border p-4 shadow-sm">
//             <h3 className="mb-3 text-lg font-semibold">{item.nama}</h3>

//             {/* JUMLAH */}
//             <div className="mb-4">
//               <label className="mb-2 block font-medium">Jumlah</label>

//               <div className="flex flex-wrap gap-2">
//                 {item.jumlahs.map((value, inputIndex) => (
//                   <input
//                     key={inputIndex}
//                     type="number"
//                     min="0"
//                     value={value}
//                     placeholder="0"
//                     onChange={(e) =>
//                       handleDynamicInput(
//                         rowIndex,
//                         "jumlahs",
//                         inputIndex,
//                         e.target.value,
//                       )
//                     }
//                     className="w-24 rounded border px-3 py-2"
//                   />
//                 ))}
//               </div>

//               <p className="mt-2 text-sm font-medium">
//                 Total Jumlah: {totalJumlah}
//               </p>
//             </div>

//             {/* SISA */}
//             <div className="mb-4">
//               <label className="mb-2 block font-medium">Sisa</label>

//               <div className="flex flex-wrap gap-2">
//                 {item.sisas.map((value, inputIndex) => (
//                   <input
//                     key={inputIndex}
//                     type="number"
//                     min="0"
//                     value={value}
//                     placeholder="0"
//                     onChange={(e) =>
//                       handleDynamicInput(
//                         rowIndex,
//                         "sisas",
//                         inputIndex,
//                         e.target.value,
//                       )
//                     }
//                     className="w-24 rounded border px-3 py-2"
//                   />
//                 ))}
//               </div>

//               <p className="mt-2 text-sm font-medium">
//                 Total Sisa: {totalSisa}
//               </p>
//             </div>

//             {/* LAKU */}
//             <div className="rounded bg-gray-100 p-3">
//               <span className="font-semibold">Laku: {laku}</span>
//             </div>
//           </div>
//         );
//       })}

//       {/* TOTAL KESELURUHAN */}
//       <div className="sticky bottom-0 rounded-lg border bg-white p-4 shadow">
//         <h3 className="mb-3 text-lg font-bold">Rekap Keseluruhan</h3>

//         <div className="grid grid-cols-3 gap-4">
//           <div className="rounded border p-3">
//             <p className="text-sm text-gray-500">Total Jumlah</p>
//             <p className="text-2xl font-bold">{grandTotalJumlah}</p>
//           </div>

//           <div className="rounded border p-3">
//             <p className="text-sm text-gray-500">Total Sisa</p>
//             <p className="text-2xl font-bold">{grandTotalSisa}</p>
//           </div>

//           <div className="rounded border p-3">
//             <p className="text-sm text-gray-500">Total Laku</p>
//             <p className="text-2xl font-bold">{grandTotalLaku}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// ===================================
import { useEffect, useMemo, useState } from "react";
import type { CilokItem } from "../types";

type Item = {
  nama: string;
  jumlahs: string[];
  sisas: string[];
};

type FormCilokProps = {
  kirimData: (data: CilokItem[]) => void;
};

const STORAGE_KEY = "form-cilok-data";

const initialData: Item[] = [
  { nama: "Telur", jumlahs: [""], sisas: [""] },
  { nama: "Tahu", jumlahs: [""], sisas: [""] },
  { nama: "Pangsit", jumlahs: [""], sisas: [""] },
  { nama: "Keju", jumlahs: [""], sisas: [""] },
  { nama: "Jamur", jumlahs: [""], sisas: [""] },
];

export default function FormCilok({ kirimData }: FormCilokProps) {
  const [data, setData] = useState<Item[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (error) {
        console.error("Gagal membaca localStorage:", error);
      }
    }

    return initialData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    const hasil: CilokItem[] = data.map((item) => {
      const jumlah = item.jumlahs.reduce(
        (sum, val) => sum + (Number(val) || 0),
        0,
      );

      const sisa = item.sisas.reduce((sum, val) => sum + (Number(val) || 0), 0);

      return {
        nama: item.nama,
        jumlah,
        sisa,
        laku: jumlah - sisa,
      };
    });

    kirimData(hasil);
  }, [data, kirimData]);

  const handleDynamicInput = (
    rowIndex: number,
    field: "jumlahs" | "sisas",
    inputIndex: number,
    value: string,
  ) => {
    setData((prev) => {
      const newData = [...prev];

      const inputs = [...newData[rowIndex][field]];
      inputs[inputIndex] = value;

      // Tambah input baru jika input terakhir diisi
      if (inputIndex === inputs.length - 1 && value.trim() !== "") {
        inputs.push("");
      }

      // Sisakan 1 input kosong paling belakang
      const filtered = inputs.filter(
        (item, index) => item !== "" || index === inputs.length - 1,
      );

      newData[rowIndex] = {
        ...newData[rowIndex],
        [field]: filtered,
      };

      return newData;
    });
  };

  const resetData = () => {
    localStorage.removeItem(STORAGE_KEY);

    setData([
      { nama: "Telur", jumlahs: [""], sisas: [""] },
      { nama: "Tahu", jumlahs: [""], sisas: [""] },
      { nama: "Pangsit", jumlahs: [""], sisas: [""] },
      { nama: "Keju", jumlahs: [""], sisas: [""] },
      { nama: "Jamur", jumlahs: [""], sisas: [""] },
    ]);
  };

  const grandTotalJumlah = useMemo(() => {
    return data.reduce((total, item) => {
      return (
        total + item.jumlahs.reduce((sum, val) => sum + (Number(val) || 0), 0)
      );
    }, 0);
  }, [data]);

  const grandTotalSisa = useMemo(() => {
    return data.reduce((total, item) => {
      return (
        total + item.sisas.reduce((sum, val) => sum + (Number(val) || 0), 0)
      );
    }, 0);
  }, [data]);

  const grandTotalLaku = useMemo(() => {
    return grandTotalJumlah - grandTotalSisa;
  }, [grandTotalJumlah, grandTotalSisa]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Form Cilok</h2>

        {/* <button
          type="button"
          onClick={resetData}
          className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
        >
          Reset
        </button> */}
      </div>

      {data.map((item, rowIndex) => {
        const totalJumlah = item.jumlahs.reduce(
          (sum, val) => sum + (Number(val) || 0),
          0,
        );

        const totalSisa = item.sisas.reduce(
          (sum, val) => sum + (Number(val) || 0),
          0,
        );

        const laku = totalJumlah - totalSisa;

        return (
          <div key={item.nama} className="rounded-lg border p-4 shadow-sm">
            <h3 className="mb-3 text-lg font-semibold">{item.nama}</h3>

            {/* JUMLAH */}
            <div className="mb-4">
              <label className="mb-2 block font-medium">Jumlah</label>

              <div className="flex flex-wrap gap-2">
                {item.jumlahs.map((value, inputIndex) => (
                  <input
                    key={inputIndex}
                    type="number"
                    min="0"
                    value={value}
                    placeholder="0"
                    onChange={(e) =>
                      handleDynamicInput(
                        rowIndex,
                        "jumlahs",
                        inputIndex,
                        e.target.value,
                      )
                    }
                    className="w-24 rounded border px-3 py-2"
                  />
                ))}
              </div>

              <p className="mt-2 text-sm font-medium">
                Total Jumlah: {totalJumlah}
              </p>
            </div>

            {/* SISA */}
            <div className="mb-4">
              <label className="mb-2 block font-medium">Sisa</label>

              <div className="flex flex-wrap gap-2">
                {item.sisas.map((value, inputIndex) => (
                  <input
                    key={inputIndex}
                    type="number"
                    min="0"
                    value={value}
                    placeholder="0"
                    onChange={(e) =>
                      handleDynamicInput(
                        rowIndex,
                        "sisas",
                        inputIndex,
                        e.target.value,
                      )
                    }
                    className="w-24 rounded border px-3 py-2"
                  />
                ))}
              </div>

              <p className="mt-2 text-sm font-medium">
                Total Sisa: {totalSisa}
              </p>
            </div>

            {/* LAKU */}
            <div className="rounded bg-gray-100 p-3">
              <span className="font-semibold">Laku: {laku}</span>
            </div>
          </div>
        );
      })}

      <div className="sticky bottom-0 rounded-lg border bg-white p-4 shadow">
        <h3 className="mb-3 text-lg font-bold">Rekap Keseluruhan</h3>

        <div className="grid grid-cols-3 gap-4">
          <div className="rounded border p-3">
            <p className="text-sm text-gray-500">Total Jumlah</p>
            <p className="text-2xl font-bold">{grandTotalJumlah}</p>
          </div>

          <div className="rounded border p-3">
            <p className="text-sm text-gray-500">Total Sisa</p>
            <p className="text-2xl font-bold">{grandTotalSisa}</p>
          </div>

          <div className="rounded border p-3">
            <p className="text-sm text-gray-500">Total Laku</p>
            <p className="text-2xl font-bold">{grandTotalLaku}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
