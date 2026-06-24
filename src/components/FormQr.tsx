// import { useEffect, useState } from "react";

// type Props = {
//   kirimData: (data: number[]) => void;
// };

// const STORAGE_KEY = "dataQr";

// export default function FormQr({ kirimData }: Props) {
//   const [data, setData] = useState<number[]>(() => {
//     const simpan = localStorage.getItem(STORAGE_KEY);

//     if (simpan) {
//       const hasil = JSON.parse(simpan);

//       return hasil.length ? [...hasil, 0] : [0];
//     }

//     return [0];
//   });

//   const ubahData = (index: number, value: string) => {
//     let baru = [...data];

//     // jika dikosongkan atau 0, hapus kotaknya
//     if (value === "" || Number(value) === 0) {
//       baru.splice(index, 1);
//     } else {
//       baru[index] = Number(value);
//     }

//     // pastikan selalu ada 1 input kosong di akhir
//     if (baru.length === 0 || baru[baru.length - 1] !== 0) {
//       baru.push(0);
//     }

//     setData(baru);
//   };

//   useEffect(() => {
//     const hasil = data.filter((item) => item !== 0);

//     localStorage.setItem(STORAGE_KEY, JSON.stringify(hasil));

//     kirimData(hasil);
//   }, [data, kirimData]);

//   const total = data.filter((item) => item !== 0).reduce((a, b) => a + b, 0);

//   return (
//     <div className="p-5 border border-amber-200">
//       <h2 className="font-bold">QR</h2>
//       <div className="grid grid-cols-5 gap-2">
//         {data.map((item, index) => (
//           <input
//             key={index}
//             type="number"
//             value={item || ""}
//             placeholder={`QR ${index + 1}`}
//             onChange={(e) => ubahData(index, e.target.value)}
//             className="border p-2 rounded w-full"
//           />
//         ))}
//       </div>
//       <div className="font-bold">Total: {total.toLocaleString()}</div>
//     </div>
//   );
// }

// ================
// FormQr.tsx

import { useEffect, useState } from "react";

import type { QrItem } from "../types";

type Props = {
  kirimData: React.Dispatch<React.SetStateAction<QrItem[]>>;
};

const STORAGE_KEY = "dataQr";

export default function FormQr({ kirimData }: Props) {
  const [data, setData] = useState<QrItem[]>(() => {
    const simpan = localStorage.getItem(STORAGE_KEY);

    if (!simpan) return [0];

    const hasil = JSON.parse(simpan);

    return hasil.length ? [...hasil, 0] : [0];
  });

  const ubahData = (index: number, value: string) => {
    let baru = [...data];

    // hapus kotak jika kosong atau 0
    if (value === "" || Number(value) === 0) {
      baru.splice(index, 1);
    } else {
      baru[index] = Number(value);
    }

    // selalu sediakan 1 kotak kosong di akhir
    if (baru.length === 0 || baru[baru.length - 1] !== 0) {
      baru.push(0);
    }

    setData(baru);
  };

  useEffect(() => {
    const hasil = data.filter((item) => item !== 0);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(hasil));

    kirimData(hasil);
  }, [data, kirimData]);

  const total = data.filter((item) => item !== 0).reduce((a, b) => a + b, 0);

  return (
    <div className="p-5 border border-amber-200 space-y-3">
      <h2 className="font-bold">QR</h2>

      <div className="grid grid-cols-5 gap-2">
        {data.map((item, index) => (
          <input
            key={index}
            type="number"
            value={item || ""}
            placeholder={`QR ${index + 1}`}
            onChange={(e) => ubahData(index, e.target.value)}
            className="w-full border p-2 rounded"
          />
        ))}
      </div>

      <div className="font-bold">Total: {total.toLocaleString()}</div>
    </div>
  );
}
