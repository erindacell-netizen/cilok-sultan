import { useState } from "react";

import FormCilok from "./components/FormCilok";
import FormGelas from "./components/FormGelas";
import Struk from "./components/Struk";

import FormQr from "./components/FormQr";
import type { QrItem, CilokItem, GelasData } from "./types";
import FormUang from "./components/FormUang";

function App() {
  const [uang, setUang] = useState<number>(0);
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

  // const dataqr = localStorage.getItem("dataQr");
  // console.log(dataqr);

  return (
    <>
      <div className="flex justify-center p-5">
        <Struk cilok={cilok} gelas={gelas} qr={qr} uang={uang} />
      </div>

      <div className="p-5 border border-blue-700">
        <FormUang kirimData={setUang} />

        <div className="mt-4">Total Uang: {uang.toLocaleString("id-ID")}</div>
      </div>

      <FormQr kirimData={setQr} />

      <FormCilok kirimData={setCilok} />
      {/* <FormCilok /> */}

      <FormGelas kirimData={setGelas} />
    </>
  );
}

export default App;
