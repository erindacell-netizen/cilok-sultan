// export type CilokItem = {
//   nama: string;
//   jml: string;
//   sisa: string;
// };

export type CilokItem = {
  nama: string;
  jumlah: number;
  sisa: number;
  laku: number;
};

// export type QrItem = {
//   total: string;
// };

export type QrItem = number;

export type GelasData = {
  // ES
  jumlahEs: number;
  hargaEs: number;

  // GELAS
  jml: number;
  sisa: number;
  rasa: number;
  rusak: number;

  // HASIL PERHITUNGAN
  laku: number;

  tehOri: number;

  totalTehOri: number;
  totalTehRasa: number;

  total: number;

  uangTeh: number;
};

export type StrukProps = {
  cilok: CilokItem[];
  gelas: GelasData;
};
