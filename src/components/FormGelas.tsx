import { useEffect, useState } from "react";
import type { GelasData } from "../types";

type Props = {
  kirimData: (data: GelasData) => void;
};

const STORAGE_KEY = "form-gelas";

type FormState = {
  jumlahEs: string;
  hargaSatuan: string;

  jmlGelas: string;
  sisaGelas: string;

  rasaGelas: string;
  rusakGelas: string;
};

const initialForm: FormState = {
  jumlahEs: "",
  hargaSatuan: "8000",

  jmlGelas: "",
  sisaGelas: "",

  rasaGelas: "",
  rusakGelas: "",
};

export default function FormGelas({ kirimData }: Props) {
  const [form, setForm] = useState<FormState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved ? JSON.parse(saved) : initialForm;
  });

  // simpan otomatis
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form]);

  const handleChange = (key: keyof FormState, value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: value.replace(/\D/g, ""),
    }));
  };

  // ===== PERHITUNGAN =====

  const jumlahEs = Number(form.jumlahEs || 0);
  const hargaEs = Number(form.hargaSatuan || 0);

  const jml = Number(form.jmlGelas || 0);
  const sisa = Number(form.sisaGelas || 0);

  const rasa = Number(form.rasaGelas || 0);
  const rusak = Number(form.rusakGelas || 0);

  const hargaTehOri = 3000;
  const hargaTehRasa = 5000;

  const totalHarga = jumlahEs * hargaEs;

  const laku = jml - sisa - rusak;

  const tehOri = laku - rasa;

  const totalTehOri = tehOri * hargaTehOri;

  const totalTehRasa = rasa * hargaTehRasa;

  const total = totalTehOri + totalTehRasa;

  const uangTeh = total - totalHarga;

  // kirim data ke parent
  useEffect(() => {
    kirimData({
      jumlahEs,
      hargaEs,

      jml,
      sisa,

      rasa,
      rusak,

      laku,

      tehOri,

      totalTehOri,

      totalTehRasa,

      total,

      uangTeh,
    });
  }, [
    jumlahEs,
    hargaEs,

    jml,
    sisa,

    rasa,
    rusak,

    laku,

    tehOri,

    totalTehOri,

    totalTehRasa,

    total,

    uangTeh,

    kirimData,
  ]);

  // const resetForm = () => {
  //   localStorage.removeItem(STORAGE_KEY);

  //   setForm(initialForm);
  // };

  const fields = [
    {
      key: "jmlGelas",
      label: "Jml",
    },
    {
      key: "sisaGelas",
      label: "Sisa",
    },
    {
      key: "rasaGelas",
      label: "Rasa",
    },
    {
      key: "rusakGelas",
      label: "Rusak",
    },
  ] as const;

  return (
    <div className="max-w-md p-5 bg-white rounded-xl shadow-md space-y-6">
      {/* ES */}

      <div className="border border-amber-500 p-2">
        <h2 className="text-xl font-bold mb-4">ES</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label>Jumlah ES</label>

            <input
              type="text"
              value={form.jumlahEs}
              onChange={(e) => handleChange("jumlahEs", e.target.value)}
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div>
            <label>Harga per ES</label>

            <input
              type="text"
              value={
                form.hargaSatuan
                  ? Number(form.hargaSatuan).toLocaleString("id-ID")
                  : ""
              }
              onChange={(e) => handleChange("hargaSatuan", e.target.value)}
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>

        <div className="mt-4 bg-blue-50 p-3 rounded-lg">
          <p>Total Harga</p>

          <h2 className="text-2xl font-bold text-blue-600">
            Rp {totalHarga.toLocaleString("id-ID")}
          </h2>
        </div>
      </div>

      {/* GLASS */}

      <div className="border border-amber-500 p-2">
        <h2 className="text-xl font-bold mb-4 ">GLASS</h2>

        <div className="grid grid-cols-2 gap-4">
          {fields.map((item) => (
            <div key={item.key}>
              <label>{item.label}</label>

              <input
                type="text"
                value={form[item.key]}
                onChange={(e) => handleChange(item.key, e.target.value)}
                className="w-full border rounded-lg p-2"
              />
            </div>
          ))}
        </div>

        <div className=" mt-4 border border-amber-300 grid grid-cols-2">
          <Box title="Laku" value={laku} />

          <Box
            title="Teh Ori"
            value={`Rp ${totalTehOri.toLocaleString("id-ID")}`}
          />

          <Box
            title="Teh Rasa"
            value={`Rp ${totalTehRasa.toLocaleString("id-ID")}`}
          />

          <Box title="Total" value={`Rp ${total.toLocaleString("id-ID")}`} />

          <Box
            title="Uang Teh"
            value={`Rp ${uangTeh.toLocaleString("id-ID")}`}
          />
        </div>

        {/* <button
          onClick={resetForm}
          className="w-full mt-4 bg-red-500 text-white p-2 rounded-lg"
        >
          Reset
        </button> */}
      </div>
    </div>
  );
}

type BoxProps = {
  title: string;
  value: string | number;
};

function Box({ title, value }: BoxProps) {
  return (
    <div className="p-3 rounded-lg bg-gray-50">
      <p className="text-sm text-gray-500">{title}</p>

      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}
