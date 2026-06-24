import { useMemo, useState, useEffect } from "react";
import type { GelasData } from "../types";

type Props = {
  kirimData: (data: GelasData) => void;
};

// export default function FormGelas() {
export default function FormGelas({ kirimData }: Props) {
  // ES
  const [jumlahEs, setJumlahEs] = useState("");
  const [hargaSatuan, setHargaSatuan] = useState("8000");

  const totalHarga = useMemo(() => {
    return Number(jumlahEs || 0) * Number(hargaSatuan || 0);
  }, [jumlahEs, hargaSatuan]);

  // GLASS
  const [jmlGelas, setJmlGelas] = useState("");
  const [sisaGelas, setSisaGelas] = useState("");
  const [rasaGelas, setRasaGelas] = useState("");
  const [rusakGelas, setRusakGelas] = useState("");

  // laku = (jml - sisa) - rusak
  const lakuGelas = useMemo(() => {
    return (
      Number(jmlGelas || 0) - Number(sisaGelas || 0) - Number(rusakGelas || 0)
    );
  }, [jmlGelas, sisaGelas, rusakGelas]);

  const hargaTehOri = 3000;
  const hargaTehRasa = 5000;

  // teh ori = laku - rasa
  const tehOri = useMemo(() => {
    return lakuGelas - Number(rasaGelas || 0);
  }, [lakuGelas, rasaGelas]);

  // total teh ori
  const totalTehOri = useMemo(() => {
    return tehOri * hargaTehOri;
  }, [tehOri]);

  // total teh rasa
  const totalTehRasa = useMemo(() => {
    return Number(rasaGelas || 0) * hargaTehRasa;
  }, [rasaGelas]);

  // total pendapatan glass
  const totalPendapatan = useMemo(() => {
    return totalTehOri + totalTehRasa;
  }, [totalTehOri, totalTehRasa]);

  // uang teh
  const uangTeh = useMemo(() => {
    return totalPendapatan - totalHarga;
  }, [totalPendapatan, totalHarga]);

  //
  useEffect(() => {
    kirimData({
      jumlahEs: Number(jumlahEs || 0),
      hargaEs: Number(hargaSatuan || 0),

      jml: Number(jmlGelas || 0),
      sisa: Number(sisaGelas || 0),

      rasa: Number(rasaGelas || 0),
      rusak: Number(rusakGelas || 0),

      laku: lakuGelas,

      tehOri,

      totalTehOri,

      totalTehRasa,

      total: totalPendapatan,

      uangTeh,
    });
  }, [
    jumlahEs,
    hargaSatuan,

    jmlGelas,
    sisaGelas,

    rasaGelas,
    rusakGelas,

    lakuGelas,

    tehOri,

    totalTehOri,

    totalTehRasa,

    totalPendapatan,

    uangTeh,

    kirimData,
  ]);

  return (
    <div className="max-w-md p-5 bg-white rounded-xl shadow-md space-y-6">
      {/* FORM ES */}
      <div className="border-t pt-5">
        <h2 className="text-xl font-bold mb-4">ES</h2>

        <div className="flex">
          {/* Jumlah ES */}
          <div className="mb-4">
            <label className="block mb-1 font-medium">Jumlah ES</label>

            <input
              type="text"
              value={jumlahEs}
              onChange={(e) => setJumlahEs(e.target.value.replace(/\D/g, ""))}
              placeholder="Masukkan jumlah ES"
              className="w-full border rounded-lg p-2"
            />
          </div>

          {/* Harga per ES */}
          <div className="mb-4">
            <label className="block mb-1 font-medium">Harga per ES</label>

            <input
              type="text"
              value={
                hargaSatuan ? Number(hargaSatuan).toLocaleString("id-ID") : ""
              }
              onChange={(e) =>
                setHargaSatuan(e.target.value.replace(/\D/g, ""))
              }
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>

        {/* Total */}
        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-sm text-gray-500">Total Harga</p>

          <p className="text-2xl font-bold text-blue-600">
            Rp {totalHarga.toLocaleString("id-ID")}
          </p>
        </div>
      </div>

      {/* GLASS */}
      <div className="border-t pt-5">
        <h2 className="text-xl font-bold mb-4">GLASS</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Jml</label>

            <input
              type="text"
              value={jmlGelas}
              onChange={(e) => setJmlGelas(e.target.value.replace(/\D/g, ""))}
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Sisa</label>

            <input
              type="text"
              value={sisaGelas}
              onChange={(e) => setSisaGelas(e.target.value.replace(/\D/g, ""))}
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Rasa</label>

            <input
              type="text"
              value={rasaGelas}
              onChange={(e) => setRasaGelas(e.target.value.replace(/\D/g, ""))}
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Rusak</label>

            <input
              type="text"
              value={rusakGelas}
              onChange={(e) => setRusakGelas(e.target.value.replace(/\D/g, ""))}
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>

        {/*  */}
        <div className="mt-4 bg-green-50 p-3 rounded-lg">
          <p className="text-sm text-gray-500">Laku</p>

          <h1 className="text-2xl font-bold text-green-600">{lakuGelas}</h1>
        </div>

        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-sm text-gray-500">Teh Ori</p>

          <p>
            {tehOri} × Rp {hargaTehOri.toLocaleString("id-ID")}
          </p>

          <h2 className="text-xl font-bold text-blue-600">
            Rp {totalTehOri.toLocaleString("id-ID")}
          </h2>
        </div>

        <div className="bg-purple-50 p-3 rounded-lg">
          <p className="text-sm text-gray-500">Teh Rasa</p>

          <p>
            {rasaGelas} × Rp {hargaTehRasa.toLocaleString("id-ID")}
          </p>

          <h2 className="text-xl font-bold text-purple-600">
            Rp {totalTehRasa.toLocaleString("id-ID")}
          </h2>
        </div>

        <div className="bg-orange-50 p-3 rounded-lg">
          <p className="text-sm text-gray-500">Total</p>

          <h2 className="text-2xl font-bold text-orange-600">
            Rp {totalPendapatan.toLocaleString("id-ID")}
          </h2>
        </div>

        <div className="bg-red-50 p-3 rounded-lg">
          <p className="text-sm text-gray-500">Uang Teh</p>

          <p>
            Rp {totalPendapatan.toLocaleString("id-ID")} - Rp{" "}
            {totalHarga.toLocaleString("id-ID")}
          </p>

          <h2 className="text-2xl font-bold text-red-600">
            Rp {uangTeh.toLocaleString("id-ID")}
          </h2>
        </div>
      </div>
    </div>
  );
}
