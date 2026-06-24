// import FormCilok from "./components/FormCilok";
// import FormGelas from "./components/FormGelas";
// import Struk from "./components/Struk";

// function App() {
//   const cilok = [
//     { nama: "Telur", jml: "100", sisa: "70" },
//     { nama: "Jamur", jml: "100", sisa: "20" },
//     { nama: "Keju", jml: "100", sisa: "10" },
//     { nama: "Tahu", jml: "100", sisa: "70" },
//     { nama: "Pang", jml: "100", sisa: "30" },
//   ];

//   const gelas = {
//     laku: 66,
//     rasa: 4,
//     es: 10000,
//   };

//   return (
//     <>
//       <div className="flex justify-center p-5">
//         <Struk cilok={cilok} gelas={gelas} />
//       </div>
//       <div className="flex min-h-screen items-center justify-center">
//         <FormCilok />
//       </div>
//       <FormGelas />
//     </>
//   );
// }

// export default App;

// =======================

import { useState } from "react";

import FormCilok from "./components/FormCilok";
import FormGelas from "./components/FormGelas";
import Struk from "./components/Struk";

import type { QrItem, CilokItem, GelasData } from "./types";
import FormQr from "./components/FormQr";

function App() {
  const [qr, setQr] = useState<QrItem[]>([]);

  const [cilok, setCilok] = useState<CilokItem[]>([]);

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

      <FormQr kirimData={setQr} />

      <FormCilok kirimData={setCilok} />

      <FormGelas kirimData={setGelas} />
    </>
  );
}

export default App;
