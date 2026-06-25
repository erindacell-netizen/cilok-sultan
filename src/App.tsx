import { useState } from "react";

import FormCilok from "./components/FormCilok";
import FormGelas from "./components/FormGelas";
import Struk from "./components/Struk";

import FormQr from "./components/FormQr";
import type { QrItem, CilokItem, GelasData } from "./types";

function App() {
  const [cilok, setCilok] = useState<CilokItem[]>([]);
  const [qr, setQr] = useState<QrItem[]>([]);

  const [gelas, setGelas] = useState<GelasData>({
    jumlahEs: 0,
    hargaEs: 8000,

    jml: 0,
    sisa: 0,
    rasa: 0,
    rusak: 0,

    laku: 0,

    tehOri: 0,

    totalTehOri: 0,
    totalTehRasa: 0,

    total: 0,

    uangTeh: 0,
  });

  return (
    <>
      <div className="flex justify-center p-5">
        <Struk cilok={cilok} gelas={gelas} qr={qr} />
      </div>

      {/* jumlah uang */}
      {/* <div className="p-5">
        <h1 className="font-bold mb-2">Jumlah Uang</h1>

        <input
          type="number"
          value={uang}
          onChange={(e) => setUang(e.target.value)}
          placeholder="Masukkan jumlah uang"
          className="w-full max-w-xs border p-2 rounded"
        />

        <p className="mt-2">
          Uang: Rp {Number(uang || 0).toLocaleString("id-ID")}
        </p>
      </div> */}

      <FormQr kirimData={setQr} />

      <FormCilok kirimData={setCilok} />
      {/* <FormCilok /> */}

      <FormGelas kirimData={setGelas} />
    </>
  );
}

export default App;
