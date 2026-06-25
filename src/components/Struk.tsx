import { useMemo } from "react";

import type { QrItem, CilokItem, GelasData } from "../types";

type Props = {
  qr: QrItem[];
  cilok: CilokItem[];
  gelas: GelasData;
  uang: number;
};

export default function Struk({ cilok, gelas, qr, uang }: Props) {
  const sekarang = useMemo(() => new Date(), []);

  const tanggal = sekarang.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const jam = sekarang.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // ================= QR =================

  const totalQr = qr.reduce((total, item) => total + Number(item), 0);

  // ================= CILOK =================

  const totalJml = cilok.reduce((t, i) => t + Number(i.jumlah), 0);

  const totalSisa = cilok.reduce((t, i) => t + Number(i.sisa), 0);

  const totalLaku = cilok.reduce(
    (t, i) => t + (Number(i.jumlah) - Number(i.sisa)),
    0,
  );

  // ================= ES =================

  const totalEs = gelas.jumlahEs * gelas.hargaEs;

  // ================= UANG =================
  // console.log(totalLaku * 1000); // total uang cilok
  // console.log(gelas.uangTeh); // total uang teh
  // console.log(uang); // uang yang di pegang
  // console.log(totalQr * 1000); // uang QR

  const uangCilok = totalLaku * 1000;
  const uangTeh = gelas.uangTeh;
  const uangDipegang = uang;
  const uangQr = totalQr * 1000;

  const uangSisa = uangDipegang + uangQr - (uangTeh + uangCilok);
  // console.log("data struck", uangSisa);

  // ================= SHARE =================

  const textShare = `
STRUK PENJUALAN

Tanggal : ${tanggal}
Jam     : ${jam}

=========================
QR
=========================

Total QR : Rp ${totalQr.toLocaleString("id-ID")}

=========================
CILOK
=========================

${cilok
  .map((item) => {
    const laku = Number(item.jumlah) - Number(item.sisa);

    return `${item.nama} : ${item.jumlah} / ${item.sisa} / ${laku}`;
  })
  .join("\n")}

Total Jml  : ${totalJml}
Total Sisa : ${totalSisa}
Total Laku : ${totalLaku}

=========================
TEH
=========================

Jml Gelas  : ${gelas.jml}
Sisa Gelas : ${gelas.sisa}
Rusak      : ${gelas.rusak}
Laku       : ${gelas.laku}

Teh Ori    : ${gelas.tehOri}
Teh Rasa   : ${gelas.rasa}

Teh Ori    : Rp ${gelas.totalTehOri.toLocaleString("id-ID")}
Teh Rasa   : Rp ${gelas.totalTehRasa.toLocaleString("id-ID")}

Total      : Rp ${gelas.total.toLocaleString("id-ID")}

Es         : Rp ${totalEs.toLocaleString("id-ID")}

Uang Teh   : Rp ${gelas.uangTeh.toLocaleString("id-ID")}
Uang       : Rp ${uangDipegang}
Uang Sisa      : Rp ${uangSisa}

`;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Struk Penjualan",
          text: textShare,
        });

        return;
      }

      await navigator.clipboard.writeText(textShare);

      alert("Struk berhasil disalin");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-105 rounded-lg border bg-white p-5 shadow">
      {/* HEADER */}

      <h1 className="text-center text-2xl font-bold">STRUK PENJUALAN</h1>

      <div className="my-4 border-b pb-3 text-sm">
        <div className="flex justify-between">
          <span>Tanggal</span>

          <span>{tanggal}</span>
        </div>

        <div className="flex justify-between">
          <span>Jam</span>

          <span>{jam}</span>
        </div>
      </div>

      {/* QR */}

      <h2 className="mb-2 text-lg font-bold">QR</h2>
      <div className="space-y-1 text-sm mb-5">
        <div className="flex">
          {qr.map((item, index) => (
            <div key={index} className="flex justify-between p-1">
              {/* <span>QR {index + 1}</span> */}

              {/* <span>Rp {item.toLocaleString("id-ID")}</span> */}
              <span>{item.toLocaleString("id-ID")},</span>
            </div>
          ))}
        </div>

        <div className="flex justify-between border-t pt-2 font-bold">
          <span>Total QR</span>

          <span>Rp {totalQr.toLocaleString("id-ID")}</span>
        </div>
      </div>

      {/* CILOK */}

      <h2 className="mb-2 text-lg font-bold">CILOK</h2>

      <div className="space-y-1 text-sm">
        {cilok.map((item, index) => {
          const laku = Number(item.jumlah) - Number(item.sisa);

          return (
            <div key={index} className="flex justify-between">
              <span>{item.nama}</span>

              <span>
                {item.jumlah} / {item.sisa} / {laku}
              </span>
            </div>
          );
        })}
      </div>

      <div className="my-3 border-t pt-3 text-sm">
        <div className="flex justify-between">
          <span>Total Jml</span>

          <span>{totalJml}</span>
        </div>

        <div className="flex justify-between">
          <span>Total Sisa</span>

          <span>{totalSisa}</span>
        </div>

        <div className="flex justify-between font-bold">
          <span>Total Laku</span>

          <span>{totalLaku}</span>
        </div>
      </div>

      {/* TEH */}

      <h2 className="mb-2 text-lg font-bold">TEH</h2>

      <div className="space-y-1 text-sm">
        <div className="flex justify-between">
          <span>Jml Gelas</span>

          <span>{gelas.jml}</span>
        </div>

        <div className="flex justify-between">
          <span>Sisa Gelas</span>

          <span>{gelas.sisa}</span>
        </div>

        <div className="flex justify-between">
          <span>Rusak</span>

          <span>{gelas.rusak}</span>
        </div>

        <div className="flex justify-between font-bold">
          <span>Laku</span>

          <span>{gelas.laku}</span>
        </div>

        <div className="border-t my-2" />

        <div className="flex justify-between">
          <span>Teh Ori ({gelas.tehOri} × 3.000)</span>

          <span>Rp {gelas.totalTehOri.toLocaleString("id-ID")}</span>
        </div>

        <div className="flex justify-between">
          <span>Teh Rasa ({gelas.rasa} × 5.000)</span>

          <span>Rp {gelas.totalTehRasa.toLocaleString("id-ID")}</span>
        </div>

        <div className="flex justify-between">
          <span>Total</span>

          <span>Rp {gelas.total.toLocaleString("id-ID")}</span>
        </div>

        <div className="flex justify-between">
          <span>Es</span>

          <span>- Rp {totalEs.toLocaleString("id-ID")}</span>
        </div>

        <div className="flex justify-between border-t pt-2 text-base font-bold">
          <span>Uang Teh</span>

          <span>Rp {gelas.uangTeh.toLocaleString("id-ID")}</span>
        </div>

        {/* Uang */}
        <div>
          <h1>Uang = {uang.toLocaleString("id-ID")}</h1>

          {/* 
          uang sisa = uang - (uang cilok + uang teh)
          */}
          <h1>Uang Sisa = {uangSisa.toLocaleString("id-ID")}</h1>
        </div>
      </div>

      {/* BUTTON */}

      <div className="mt-5 flex gap-3">
        <button
          onClick={handleShare}
          className="flex-1 rounded bg-blue-600 px-4 py-2 text-white"
        >
          Share
        </button>

        <button
          onClick={() => window.print()}
          className="flex-1 rounded bg-green-600 px-4 py-2 text-white"
        >
          Cetak
        </button>
      </div>
    </div>
  );
}
