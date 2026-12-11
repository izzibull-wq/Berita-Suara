import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Pause,
  Play,
  Search,
  Share2,
  Square,
  Volume2,
  X,
} from "lucide-react";

type Berita = {
  id: number;
  judul: string;
  rubrik: "Nasional" | "Dunia" | "Advertorial";
  waktu: string;
  ringkasan: string;
  isi: string[];
  sumber: string;
};

const DAFTAR_BERITA: Berita[] = [
  {
    id: 1,
    judul: "MPR Siap Pilih Wapres Baru 11 Desember, Dua Nama Bersaing",
    rubrik: "Nasional",
    waktu: "Jumat, 11 Desember 2026 • 07.00 WIB",
    ringkasan:
      "Sidang paripurna MPR dijadwalkan memilih wakil presiden baru pada Jumat, 11 Desember 2026. Dua nama bersaing dalam proses ini, yaitu Andi Amran Sulaiman dan Sugiono. Agenda pemilihan menjadi perhatian karena akan menentukan pendamping presiden hingga akhir masa jabatan.",
    isi: [
      "MPR menjadwalkan sidang paripurna untuk memilih wakil presiden baru pada Jumat, 11 Desember 2026. Agenda tersebut disusun setelah kursi wakil presiden kosong dan perlu diisi melalui mekanisme yang diatur konstitusi.",
      "Dua nama yang bersaing adalah Andi Amran Sulaiman dan Sugiono. Keduanya diajukan melalui proses politik yang melibatkan fraksi dan kelompok anggota MPR.",
      "Sidang paripurna akan diawali dengan penyampaian pandangan, dilanjutkan dengan pemungutan suara. Hasil pemilihan akan langsung ditetapkan dalam sidang dan diumumkan kepada publik.",
      "Masyarakat diimbau mengikuti informasi resmi dari MPR. Berita Suara akan memperbarui hasil sidang setelah penghitungan suara selesai.",
    ],
    sumber: "Sekretariat MPR RI",
  },
  {
    id: 2,
    judul: "Banjir dan Longsor Isolir 12 Desa di Aceh Tengah",
    rubrik: "Nasional",
    waktu: "Jumat, 11 Desember 2026 • 06.40 WIB",
    ringkasan:
      "Banjir dan longsor mengisolir 12 desa di Aceh Tengah. Akses jalan terputus di sejumlah titik sehingga distribusi bantuan harus dilakukan bertahap. Penanganan difokuskan pada keselamatan warga, perbaikan akses, serta penguatan sungai dan sabo dam.",
    isi: [
      "Hujan dengan intensitas tinggi memicu banjir dan longsor di Aceh Tengah. Sebanyak 12 desa dilaporkan terisolir karena jalan utama tertutup material longsor dan genangan air.",
      "Warga di titik terdampak dievakuasi ke tempat yang lebih aman. Petugas membuka jalur darurat dan mendata kebutuhan mendesak seperti makanan, air bersih, dan obat-obatan.",
      "Distribusi bantuan dilakukan bertahap karena medan masih sulit dilalui. Alat berat dikerahkan untuk membersihkan material longsor dan membuka kembali akses antar desa.",
      "Pemerintah daerah menyiapkan penguatan sungai dan pembangunan sabo dam untuk menahan material dari hulu. Warga diminta tetap waspada selama hujan masih berpotensi terjadi.",
    ],
    sumber: "Pemerintah Daerah Aceh Tengah",
  },
  {
    id: 3,
    judul: "BMKG: Hujan Lebat dan Petir di Mayoritas Wilayah",
    rubrik: "Nasional",
    waktu: "Jumat, 11 Desember 2026 • 06.15 WIB",
    ringkasan:
      "BMKG mengingatkan hujan lebat dan petir berpotensi terjadi di mayoritas wilayah. Peringatan dini berlaku untuk 10 sampai 11 Desember. Sebanyak 7 provinsi berstatus Siaga dan masyarakat diminta waspada terhadap banjir, genangan, dan longsor.",
    isi: [
      "Badan Meteorologi, Klimatologi, dan Geofisika mengeluarkan peringatan dini hujan lebat dan petir untuk mayoritas wilayah. Peringatan ini berlaku pada 10 sampai 11 Desember 2026.",
      "Sebanyak 7 provinsi ditetapkan berstatus Siaga. Status tersebut berarti masyarakat perlu meningkatkan kewaspadaan terhadap potensi banjir, genangan, dan longsor.",
      "BMKG meminta warga yang tinggal di dekat sungai, lereng, dan kawasan rawan genangan untuk memantau kondisi cuaca. Aktivitas di luar ruangan sebaiknya ditunda saat hujan deras disertai petir.",
      "Informasi cuaca resmi dapat diikuti melalui kanal resmi BMKG. Masyarakat diminta tidak menyebarkan informasi cuaca yang belum terverifikasi.",
    ],
    sumber: "BMKG",
  },
  {
    id: 4,
    judul: "Pabrik Baterai Kendaraan Listrik Diresmikan di Karawang",
    rubrik: "Nasional",
    waktu: "Jumat, 11 Desember 2026 • 05.55 WIB",
    ringkasan:
      "Pabrik baterai kendaraan listrik diresmikan di Karawang. Kapasitas produksinya mencapai 6,9 GWh per tahun. Investasi proyek ini bernilai Rp12,3 triliun dan menyerap 3.000 pekerja.",
    isi: [
      "Pabrik baterai kendaraan listrik resmi beroperasi di Karawang. Fasilitas ini menjadi bagian dari penguatan rantai pasok kendaraan listrik di dalam negeri.",
      "Kapasitas produksi pabrik mencapai 6,9 GWh per tahun. Baterai yang dihasilkan ditujukan untuk memenuhi kebutuhan industri kendaraan listrik nasional dan pasar ekspor.",
      "Nilai investasi proyek ini mencapai Rp12,3 triliun. Kehadiran pabrik ini menyerap 3.000 pekerja dan membuka peluang usaha pendukung di sekitar kawasan industri.",
      "Pemerintah berharap industri baterai dapat memperkuat daya saing industri otomotif nasional. Tahap berikutnya diarahkan pada peningkatan kandungan dalam negeri dan pengembangan teknologi.",
    ],
    sumber: "Kementerian Perindustrian",
  },
  {
    id: 5,
    judul: "Rupiah Menguat dan IHSG Berbalik Naik",
    rubrik: "Nasional",
    waktu: "Jumat, 11 Desember 2026 • 05.30 WIB",
    ringkasan:
      "Rupiah menguat ke Rp18.389 per dolar pada perdagangan terbaru. IHSG berbalik naik setelah melemah selama enam hari. Pergerakan ini ditopang sentimen pasar dan aksi beli investor.",
    isi: [
      "Nilai tukar rupiah menguat ke Rp18.389 per dolar pada perdagangan terbaru. Penguatan terjadi setelah rupiah sempat tertekan dalam beberapa hari sebelumnya.",
      "Indeks Harga Saham Gabungan berbalik naik dan mengakhiri pelemahan selama enam hari. Aksi beli investor terlihat pada saham-saham berkapitalisasi besar.",
      "Pelaku pasar mencermati perkembangan ekonomi global dan kebijakan suku bunga. Sentimen positif dari dalam negeri turut menjaga pergerakan pasar.",
      "Analis mengingatkan pasar masih bisa bergerak naik turun. Investor diminta menyesuaikan keputusan dengan profil risiko masing-masing.",
    ],
    sumber: "Bursa Efek Indonesia",
  },
  {
    id: 6,
    judul: "Bank Sentral AS Naikkan Suku Bunga dan Isyaratkan Kenaikan Lanjutan 2027",
    rubrik: "Dunia",
    waktu: "Jumat, 11 Desember 2026 • 05.05 WIB",
    ringkasan:
      "Bank sentral Amerika Serikat menaikkan suku bunga. Keputusan itu disampaikan bersama sinyal kenaikan lanjutan pada 2027. Kebijakan tersebut menjadi perhatian pasar keuangan global.",
    isi: [
      "Bank sentral Amerika Serikat memutuskan menaikkan suku bunga. Keputusan ini diambil untuk menjaga inflasi tetap terkendali dan menjaga stabilitas ekonomi.",
      "Dalam keterangan resminya, bank sentral mengisyaratkan peluang kenaikan lanjutan pada 2027. Sinyal tersebut bergantung pada data inflasi, lapangan kerja, dan pertumbuhan ekonomi.",
      "Kebijakan ini langsung memengaruhi pergerakan dolar dan pasar saham global. Investor menyesuaikan strategi karena perubahan suku bunga berdampak pada biaya pinjaman dan aliran modal.",
      "Sejumlah bank sentral negara lain diperkirakan mencermati langkah ini. Koordinasi kebijakan menjadi penting agar gejolak pasar tidak semakin besar.",
    ],
    sumber: "Bank Sentral AS",
  },
  {
    id: 7,
    judul: "Wabah Virus Nipah di India Selatan, 5 Meninggal dan Hampir 700 Dikarantina",
    rubrik: "Dunia",
    waktu: "Jumat, 11 Desember 2026 • 04.45 WIB",
    ringkasan:
      "Wabah virus Nipah dilaporkan di India Selatan. Lima orang meninggal dunia dan hampir 700 orang dikarantina. Otoritas kesehatan memperketat pelacakan kontak dan pengawasan gejala.",
    isi: [
      "Otoritas kesehatan India Selatan melaporkan wabah virus Nipah. Lima orang meninggal dunia akibat infeksi tersebut.",
      "Hampir 700 orang yang memiliki riwayat kontak dengan pasien diminta menjalani karantina dan pemantauan. Petugas kesehatan mendatangi rumah warga untuk memeriksa gejala.",
      "Virus Nipah dapat menular dari hewan ke manusia dan antar manusia melalui kontak dekat. Gejala yang diwaspadai antara lain demam, sakit kepala, dan gangguan pernapasan.",
      "Masyarakat diminta menjaga kebersihan, menghindari kontak dengan hewan yang sakit, dan segera ke fasilitas kesehatan jika muncul gejala. Otoritas kesehatan akan memperbarui jumlah kasus secara berkala.",
    ],
    sumber: "Otoritas Kesehatan India",
  },
  {
    id: 8,
    judul: "Presiden Kolombia Jadi Target Serangan Drone, 1 Orang Tewas",
    rubrik: "Dunia",
    waktu: "Jumat, 11 Desember 2026 • 04.20 WIB",
    ringkasan:
      "Presiden Kolombia menjadi target serangan drone. Satu orang tewas dalam peristiwa tersebut. Aparat keamanan memperketat pengamanan dan menyelidiki pihak yang bertanggung jawab.",
    isi: [
      "Serangan drone menargetkan Presiden Kolombia dalam sebuah peristiwa yang mengejutkan publik. Satu orang dilaporkan tewas akibat serangan tersebut.",
      "Presiden dilaporkan selamat. Aparat keamanan langsung memperketat pengamanan di lokasi dan jalur yang dilalui rombongan presiden.",
      "Penyelidik mengumpulkan serpihan drone dan memeriksa rekaman kamera pengawas. Pihak yang bertanggung jawab atas serangan masih dalam penyelidikan.",
      "Pemerintah Kolombia menyampaikan belasungkawa kepada keluarga korban. Masyarakat diminta tetap tenang dan tidak menyebarkan informasi yang belum terverifikasi.",
    ],
    sumber: "Pemerintah Kolombia",
  },
  {
    id: 9,
    judul: "Rusia Beri Sinyal Caplok Dua Wilayah Ukraina, Ketegangan Meningkat",
    rubrik: "Dunia",
    waktu: "Jumat, 11 Desember 2026 • 03.55 WIB",
    ringkasan:
      "Rusia memberi sinyal akan mencaplok dua wilayah Ukraina. Ketegangan meningkat setelah pernyataan tersebut. Sejumlah negara meminta semua pihak menahan diri dan mengutamakan diplomasi.",
    isi: [
      "Rusia memberi sinyal akan mencaplok dua wilayah Ukraina. Pernyataan tersebut membuat ketegangan di kawasan kembali meningkat.",
      "Ukraina menolak rencana tersebut dan menegaskan wilayahnya tidak dapat diubah secara sepihak. Pemerintah Ukraina meminta dukungan komunitas internasional.",
      "Sejumlah negara menyampaikan keprihatinan dan meminta semua pihak menahan diri. Jalur diplomasi didorong agar konflik tidak meluas.",
      "Perkembangan ini berpotensi memengaruhi situasi keamanan regional dan pasar energi. Pembahasan diplomatik diperkirakan terus berlanjut.",
    ],
    sumber: "Kantor Berita Internasional",
  },
  {
    id: 10,
    judul: "Badai di Paraguay Tewaskan 11 Orang, Ancaman Banjir Kian Besar",
    rubrik: "Dunia",
    waktu: "Jumat, 11 Desember 2026 • 03.30 WIB",
    ringkasan:
      "Badai di Paraguay menewaskan 11 orang. Ancaman banjir kian besar karena hujan masih berpotensi berlanjut. Tim penyelamat mengevakuasi warga dari kawasan rawan.",
    isi: [
      "Badai melanda sejumlah wilayah di Paraguay dan menewaskan 11 orang. Angin kencang merusak atap rumah, menumbangkan pohon, dan memutus aliran listrik.",
      "Ancaman banjir kian besar karena hujan masih berpotensi berlanjut. Sungai-sungai di kawasan terdampak mulai meluap dan menggenangi permukiman.",
      "Tim penyelamat mengevakuasi warga dari kawasan rawan ke tempat penampungan sementara. Bantuan makanan, air bersih, dan selimut mulai disalurkan.",
      "Otoritas setempat meminta warga menjauhi bantaran sungai dan mengikuti arahan evakuasi. Pemulihan listrik dan akses jalan dilakukan setelah cuaca membaik.",
    ],
    sumber: "Otoritas Penanggulangan Bencana Paraguay",
  },
  {
    id: 11,
    judul: "Promosikan Produk Usaha Lewat Berita: Layanan Digital untuk Pelaku Usaha",
    rubrik: "Advertorial",
    waktu: "Jumat, 11 Desember 2026 • 08.00 WIB",
    ringkasan:
      "Layanan digital ini membantu pelaku usaha mempromosikan produk lewat format berita. Pelaku usaha bisa menyampaikan cerita produk, keunggulan, dan cara pemesanan kepada pembaca. Layanan ini ditujukan bagi usaha yang ingin memperkenalkan produk secara lebih terstruktur.",
    isi: [
      "Layanan digital ini menawarkan cara promosi produk lewat format berita untuk pelaku usaha. Materi promosi disusun dari informasi produk, keunggulan, dan cara pemesanan yang disampaikan pemasang iklan.",
      "Pelaku usaha dapat memperkenalkan cerita di balik produknya, mulai dari bahan, proses pembuatan, hingga manfaat bagi pembeli. Format ini membantu pembaca memahami produk sebelum memutuskan memesan.",
      "Pemasang iklan dapat memilih paket sesuai kebutuhan, seperti penayangan selama periode tertentu dan penempatan pada rubrik Advertorial. Setiap materi promosi ditandai sebagai konten bersponsor agar jelas dibedakan dari berita redaksi.",
      "Pelaku usaha yang tertarik dapat menghubungi pemasang iklan untuk mengetahui paket, jadwal tayang, dan ketentuan layanan. Ketersediaan paket dapat berubah sesuai jadwal yang ditetapkan pemasang iklan.",
    ],
    sumber: "Pemasang Iklan — Layanan Digital",
  },
  {
    id: 12,
    judul: "Produk Lokal Usaha Kecil Ini Bisa Dipesan Langsung dari Pembuatnya",
    rubrik: "Advertorial",
    waktu: "Jumat, 11 Desember 2026 • 08.15 WIB",
    ringkasan:
      "Produk lokal dari usaha kecil ini dibuat dalam jumlah terbatas dan bisa dipesan langsung dari pembuatnya. Pembeli dapat memilih varian, menanyakan stok, dan mengatur pengiriman bersama pembuat produk.",
    isi: [
      "Produk lokal ini dibuat oleh usaha kecil dalam jumlah terbatas. Setiap pesanan diproses langsung oleh pembuatnya sehingga pembeli dapat menanyakan varian, stok, dan waktu pengerjaan sebelum membeli.",
      "Pembuat produk menggunakan bahan yang dipilih untuk menjaga kualitas setiap batch. Karena dibuat dalam jumlah terbatas, beberapa varian dapat habis lebih cepat pada periode tertentu.",
      "Pemesanan dilakukan langsung kepada pembuat produk. Pembeli dapat menyampaikan jumlah pesanan, alamat pengiriman, dan waktu yang diinginkan, lalu pembuat produk akan mengonfirmasi ketersediaan dan total biaya.",
      "Informasi harga, stok, dan pengiriman mengikuti ketentuan pemasang iklan. Pembeli disarankan mengonfirmasi detail pesanan kepada pembuat produk sebelum melakukan pembayaran.",
    ],
    sumber: "Pemasang Iklan — Produk Lokal",
  },
];

type Komentar = { beritaId: number; nama: string; isi: string; waktu: string };
const KATA_KASAR = [
  "anjing","bangsat","tolol","goblok","bajingan","kontol","memek","asu","jancuk","brengsek","kampret","tai","bego","idiot",
];
const POLA_LINK = /(https?:\/\/|www\.|\.com|\.net|\.org|\.id\b|bit\.ly|t\.me)/i;
const KECEPATAN = [0.8, 1, 1.25, 1.5] as const;

async function apiCall(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(json.error || `HTTP ${res.status}`);
  return json.data;
}

const KartuBerita = memo(function KartuBerita({
  berita, sedangDiputar, onBuka, onPutar, onBagikan,
}: {
  berita: Berita;
  sedangDiputar: boolean;
  onBuka: (id: number) => void;
  onPutar: (b: Berita) => void;
  onBagikan: (b: Berita) => void;
}) {
  return (
    <article onClick={() => onBuka(berita.id)} className={`cursor-pointer bg-[var(--surface-2)] p-2 ${berita.rubrik === "Advertorial" ? "border-2 border-[var(--accent)]" : "border border-[#2a2a2a]"}`}>
      {berita.rubrik === "Advertorial" && (
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="bg-[var(--accent)] px-2 py-1 text-[10px] font-black tracking-wide text-white">ADVERTORIAL / IKLAN</span>
          <span className="text-[10px] font-bold text-[var(--muted)]">Konten Bersponsor</span>
        </div>
      )}
      <div className="flex gap-2">
        <div aria-hidden="true" className={`flex h-16 w-16 shrink-0 items-center justify-center text-[26px] font-black ${berita.rubrik === "Nasional" ? "bg-[var(--accent)] text-white" : berita.rubrik === "Advertorial" ? "bg-[var(--accent)] text-white" : "border-2 border-[var(--accent)] bg-black text-[var(--accent)]"}`}>
          {berita.rubrik === "Nasional" ? "N" : berita.rubrik === "Advertorial" ? "A" : "D"}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--accent)]">
            {berita.rubrik} <span className="font-normal normal-case text-zinc-500">• {berita.waktu}</span>
          </p>
          <h2 className="mt-0.5 block text-[15px] font-bold leading-snug [overflow-wrap:anywhere]">{berita.judul}</h2>
        </div>
      </div>
      <p className="mt-2 block text-[12px] leading-relaxed text-[var(--muted)] [overflow-wrap:anywhere]">{berita.ringkasan}</p>
      <div className="relative z-10 mt-2 flex gap-2">
        <button type="button" onClick={(e) => { e.stopPropagation(); onPutar(berita); }} className={`flex flex-1 items-center justify-center gap-1 rounded-sm px-2 py-2 text-[12px] font-bold ${sedangDiputar ? "bg-white text-black" : "bg-[var(--accent)] text-white"}`}>
          {sedangDiputar ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          {sedangDiputar ? "Berhenti" : "Dengarkan"}
        </button>
        <button type="button" onClick={(e) => { e.stopPropagation(); onBagikan(berita); }} className="flex flex-1 items-center justify-center gap-1 rounded-sm border border-[#3a3a3a] px-2 py-2 text-[12px] font-bold">
          <Share2 className="h-3.5 w-3.5" /> Bagikan
        </button>
      </div>
    </article>
  );
});

export default function App() {
  const [tab, setTab] = useState<"Semua" | "Nasional" | "Dunia" | "Advertorial">("Semua");
  const [query, setQuery] = useState("");
  const [jumlahTampil, setJumlahTampil] = useState(12);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [rate, setRate] = useState<number>(1);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [playAll, setPlayAll] = useState(false);
  const [ttsTidakTersedia, setTtsTidakTersedia] = useState(false);

  const [komentarList, setKomentarList] = useState<Komentar[]>([]);
  const [namaSamaran, setNamaSamaran] = useState("");
  const [isiKomentar, setIsiKomentar] = useState("");
  const [errorKomentar, setErrorKomentar] = useState<string | null>(null);
  const [savingKomentar, setSavingKomentar] = useState(false);

  const rateRef = useRef(1);
  const queueRef = useRef<number[]>([]);
  const generationRef = useRef(0);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => { rateRef.current = rate; }, [rate]);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const reloadKomentar = useCallback(async () => {
    const data = await apiCall("records.list", { collection: "komentar", limit: 100 });
    const records = (data?.records ?? []) as Array<{ value: Komentar }>;
    setKomentarList(records.map((r) => r.value).filter(Boolean));
  }, []);

  useEffect(() => { reloadKomentar().catch(() => {}); }, [reloadKomentar]);

  const tampilkanToast = (pesan: string) => {
    setToast(pesan);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  };

  const filtered = useMemo(() => DAFTAR_BERITA.filter((b) => {
    if (tab !== "Semua" && b.rubrik !== tab) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (b.judul + " " + b.ringkasan + " " + b.isi.join(" ")).toLowerCase().includes(q);
  }), [tab, query]);

  useEffect(() => { setJumlahTampil(12); }, [tab, query]);

  const beritaTampil = useMemo(() => filtered.slice(0, jumlahTampil), [filtered, jumlahTampil]);
  const masihAda = filtered.length > jumlahTampil;

  const selected = useMemo(() => DAFTAR_BERITA.find((b) => b.id === selectedId) ?? null, [selectedId]);
  const komentarBerita = useMemo(() => selected ? komentarList.filter((k) => k.beritaId === selected.id) : [], [komentarList, selected]);

  const judulH1 = selected ? selected.judul : tab === "Semua" ? "Semua Berita" : tab === "Nasional" ? "Berita Trending Nasional" : tab === "Dunia" ? "Berita Trending Dunia" : "Advertorial";

  const pilihSuaraIndonesia = () => {
    const voices = window.speechSynthesis.getVoices();
    return voices.find((v) => v.lang.toLowerCase().startsWith("id")) || voices.find((v) => v.lang.toLowerCase().includes("indonesia")) || voices.find((v) => v.name.toLowerCase().includes("indonesia")) || null;
  };

  const hentikanSemua = useCallback(() => {
    generationRef.current += 1;
    queueRef.current = [];
    setPlayAll(false);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setPlayingId(null);
    setIsPaused(false);
  }, []);

  const putarDenganAntrean = (berita: Berita, antrean: number[], gen: number) => {
    if (!("speechSynthesis" in window)) { setTtsTidakTersedia(true); return; }
    window.speechSynthesis.cancel();
    const teks = `${berita.judul}. ${berita.ringkasan}. ${berita.isi.join(" ")}`;
    const ucapan = new SpeechSynthesisUtterance(teks);
    ucapan.lang = "id-ID";
    ucapan.rate = rateRef.current;
    const suara = pilihSuaraIndonesia();
    if (suara) ucapan.voice = suara;
    ucapan.onend = () => {
      if (generationRef.current !== gen) return;
      const berikutnya = antrean[antrean.indexOf(berita.id) + 1];
      if (berikutnya) {
        const next = DAFTAR_BERITA.find((b) => b.id === berikutnya);
        if (next) { putarDenganAntrean(next, antrean, gen); return; }
      }
      setPlayingId(null); setIsPaused(false); setPlayAll(false);
    };
    ucapan.onerror = () => { if (generationRef.current !== gen) return; setPlayingId(null); setIsPaused(false); setPlayAll(false); };
    setPlayingId(berita.id); setIsPaused(false);
    try { window.speechSynthesis.speak(ucapan); } catch { setTtsTidakTersedia(true); }
  };

  const putarSatu = useCallback((berita: Berita) => {
    if (!("speechSynthesis" in window)) { setTtsTidakTersedia(true); return; }
    if (playingId === berita.id) { hentikanSemua(); return; }
    generationRef.current += 1;
    const gen = generationRef.current;
    queueRef.current = [];
    setPlayAll(false);
    putarDenganAntrean(berita, [berita.id], gen);
    tampilkanToast("Mendengarkan berita.");
  }, [playingId, hentikanSemua]);

  const putarSemua = () => {
    if (!("speechSynthesis" in window)) { setTtsTidakTersedia(true); return; }
    if (beritaTampil.length === 0) return;
    generationRef.current += 1;
    const gen = generationRef.current;
    const antrean = beritaTampil.map((b) => b.id);
    queueRef.current = antrean;
    setPlayAll(true);
    const pertama = beritaTampil[0];
    if (pertama) putarDenganAntrean(pertama, antrean, gen);
  };

  const jedaAtauLanjut = () => {
    if (!("speechSynthesis" in window) || playingId === null) return;
    if (isPaused) { window.speechSynthesis.resume(); setIsPaused(false); }
    else { window.speechSynthesis.pause(); setIsPaused(true); }
  };

  const gantiKecepatan = (nilai: number) => {
    setRate(nilai); rateRef.current = nilai;
    if (playingId !== null) {
      const berita = DAFTAR_BERITA.find((b) => b.id === playingId);
      if (berita) {
        generationRef.current += 1;
        const gen = generationRef.current;
        putarDenganAntrean(berita, playAll ? queueRef.current : [berita.id], gen);
      }
    }
  };

  const bagikan = async (berita: Berita) => {
    const teks = `${berita.judul}\n\n${berita.ringkasan}\n\n— Berita Suara`;
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try { await navigator.share({ title: berita.judul, text: teks }); tampilkanToast("Dibagikan."); return; } catch {}
    }
    const area = document.createElement("textarea");
    area.value = teks; area.style.position = "fixed"; area.style.opacity = "0";
    document.body.appendChild(area); area.select();
    try { document.execCommand("copy"); tampilkanToast("Tersalin, siap ditempel ke WhatsApp."); }
    catch { tampilkanToast("Gagal menyalin. Salin teks secara manual."); }
    document.body.removeChild(area);
  };

  const bukaBerita = useCallback((id: number) => { setSelectedId(id); setErrorKomentar(null); window.scrollTo({ top: 0 }); }, []);

  const kirimKomentar = async () => {
    if (!selected || savingKomentar) return;
    const nama = namaSamaran.trim();
    const isi = isiKomentar.trim();
    if (!nama || !isi) { setErrorKomentar("Isi nama samaran dan komentar terlebih dahulu."); return; }
    if (nama.length > 30 || isi.length > 500) { setErrorKomentar("Nama maksimal 30 huruf, komentar maksimal 500 huruf."); return; }
    const gabung = `${nama} ${isi}`.toLowerCase();
    if (KATA_KASAR.some((k) => gabung.includes(k))) { setErrorKomentar("Komentar ditolak: mengandung kata kasar."); return; }
    if (POLA_LINK.test(isi) || POLA_LINK.test(nama)) { setErrorKomentar("Komentar ditolak: tidak boleh berisi link."); return; }
    const value: Komentar = { beritaId: selected.id, nama, isi, waktu: "Baru saja" };
    setSavingKomentar(true);
    setErrorKomentar(null);
    try {
      await apiCall("records.create", { collection: "komentar", value, idempotency_key: `k-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` });
      await reloadKomentar();
      setNamaSamaran(""); setIsiKomentar("");
      tampilkanToast("Komentar tersimpan.");
    } catch (e) {
      setErrorKomentar(e instanceof Error ? e.message : "Gagal menyimpan komentar.");
    } finally { setSavingKomentar(false); }
  };

  const beritaSedangDibacakan = DAFTAR_BERITA.find((b) => b.id === playingId);

  return (
    <div data-safe-area-inset-root className="min-h-[100dvh] bg-[var(--surface)] text-white" style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>
      {/* HEADER STATIS: satu wadah sticky, tinggi tetap, tanpa JS scroll / animasi */}
      <header data-safe-area-sticky-top className="sticky z-30 border-b-2 border-[var(--accent)] bg-black" style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto w-full max-w-5xl px-3">
          <div className="flex h-14 items-center gap-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--accent)] text-lg font-black leading-none">BS</div>
            <div className="min-w-0 flex-1">
              <p className="text-[17px] font-black leading-tight">Berita Suara</p>
              <p className="truncate text-[11px] text-[var(--muted)]">Berita Trending Setiap Hari</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden rounded-sm bg-[var(--accent)] px-2 py-1 text-[11px] font-black tracking-wide sm:block">● LIVE Trending</span>
              <span className="text-[12px] text-[var(--muted)]">Jumat, 11 Desember 2026</span>
            </div>
          </div>
          <label className="flex h-11 items-center gap-2 rounded-md border border-[#333] bg-[#151515] px-3">
            <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" />
            <span className="sr-only">Cari Berita</span>
            <input value={query} onChange={(e) => { setQuery(e.target.value); if (selectedId !== null) setSelectedId(null); }} placeholder="Cari Berita" className="w-full bg-transparent text-[14px] text-white outline-none placeholder:text-zinc-500" />
            {query && <button type="button" aria-label="Hapus pencarian" onClick={() => setQuery("")} className="shrink-0 text-zinc-400"><X className="h-4 w-4" /></button>}
          </label>
        </div>
        <nav aria-label="Rubrik" className="no-scrollbar mx-auto flex h-12 w-full max-w-5xl items-center gap-2 overflow-x-auto px-3">
          {([["Semua", "Semua"], ["Nasional", "Berita Trending Nasional"], ["Dunia", "Berita Trending Dunia"], ["Advertorial", "Advertorial"]] as const).map(([nilai, label]) => (
            <button key={nilai} type="button" onClick={() => { setTab(nilai); setSelectedId(null); }} className={`shrink-0 rounded-full px-3.5 py-2 text-[12px] font-bold ${tab === nilai ? "bg-[var(--accent)] text-white" : "border border-[#333] bg-[#171717] text-[var(--muted)]"}`}>
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className={`mx-auto w-full max-w-5xl px-3 ${playingId !== null ? "pb-36" : "pb-6"}`}>
        {selected === null ? (
          <>
            <div className="flex items-end justify-between gap-2 pt-3">
              <h1 className="text-[clamp(1.25rem,5vw,1.75rem)] font-black leading-tight [overflow-wrap:anywhere]">{judulH1}</h1>
              <span className="shrink-0 text-[11px] text-[var(--muted-2)]">{filtered.length} berita</span>
            </div>
            <p className="mt-1 text-[12px] text-[var(--muted)]">Ketuk kartu untuk membaca lengkap dan mendengarkan.</p>
            {ttsTidakTersedia && <p className="mt-3 rounded-md border border-[#444] bg-[#1a1a1a] px-3 py-2 text-[12px]">TTS tidak tersedia di browser ini. Coba buka dengan browser yang mendukung suara.</p>}
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {beritaTampil.map((berita) => (
                <KartuBerita key={berita.id} berita={berita} sedangDiputar={playingId === berita.id} onBuka={bukaBerita} onPutar={putarSatu} onBagikan={bagikan} />
              ))}
            </div>
            {masihAda && (
              <button type="button" onClick={() => setJumlahTampil((n) => n + 12)} className="mt-4 w-full rounded-sm bg-[var(--accent)] px-3 py-3 text-[13px] font-black tracking-wide text-white">
                Muat Lebih Banyak
              </button>
            )}
            {!masihAda && filtered.length > 12 && (
              <p className="mt-4 text-center text-[11px] text-[var(--muted-2)]">Semua berita sudah ditampilkan.</p>
            )}
            {filtered.length === 0 && <p className="mt-8 border border-dashed border-[#333] px-3 py-6 text-center text-[13px] text-[var(--muted)]">Tidak ada berita yang cocok.</p>}
            <div className="mt-4 rounded-md border border-[#2a2a2a] bg-[#121212] p-3">
              <p className="flex items-center gap-2 text-[13px] font-bold"><BookOpen className="h-4 w-4 text-[var(--accent)]" /> Cara Pakai</p>
              <p className="mt-1 text-[12px] leading-relaxed text-[var(--muted)]">Pilih rubrik, ketik di kolom Cari Berita, ketuk kartu untuk membaca lengkap, lalu tekan Dengarkan untuk mendengarkan berita dalam Bahasa Indonesia.</p>
            </div>
          </>
        ) : (
          <section className="mx-auto max-w-2xl">
            <button type="button" onClick={() => setSelectedId(null)} className="mt-3 flex items-center gap-2 rounded-sm bg-[var(--accent)] px-3 py-2.5 text-[13px] font-bold"><ArrowLeft className="h-4 w-4" /> Kembali</button>
            <h1 className="mt-3 text-[clamp(1.45rem,7vw,2.15rem)] font-black leading-tight [overflow-wrap:anywhere]">{selected.judul}</h1>
            <p className="mt-2 text-[12px] text-[var(--muted)]"><span className="font-bold text-[var(--accent)]">{selected.rubrik}</span> • {selected.waktu}</p>
            {selected.rubrik === "Advertorial" && (
              <>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="bg-[var(--accent)] px-2 py-1 text-[11px] font-black tracking-wide text-white">ADVERTORIAL / IKLAN</span>
                  <span className="text-[11px] font-bold text-[var(--muted)]">Konten Bersponsor</span>
                </div>
                <p className="mt-2 rounded-sm border border-[var(--accent)] bg-[#1a1a1a] px-3 py-2.5 text-[12px] leading-relaxed text-[var(--muted)]">Konten berbayar dari pemasang iklan, bukan liputan redaksi. Isi dan klaim promosi menjadi tanggung jawab pemasang iklan.</p>
              </>
            )}
            <div aria-hidden="true" className={`mt-3 flex h-24 items-center justify-center text-[56px] font-black ${selected.rubrik === "Nasional" ? "bg-[var(--accent)] text-white" : selected.rubrik === "Advertorial" ? "bg-[var(--accent)] text-white" : "border-4 border-[var(--accent)] bg-black text-[var(--accent)]"}`}>{selected.rubrik === "Nasional" ? "N" : selected.rubrik === "Advertorial" ? "A" : "D"}</div>
            <div className="mt-3 border border-[#333] bg-[var(--surface-2)] p-3">
              <p className="flex items-center gap-2 text-[13px] font-bold"><Volume2 className="h-4 w-4 text-[var(--accent)]" /> Dengarkan Berita Ini</p>
              <p className="mt-1 text-[11px] text-[var(--muted)]">Suara: Bahasa Indonesia • Web Speech API • Tanpa server TTS.</p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => (playingId === selected.id ? jedaAtauLanjut() : putarSatu(selected))} className="flex flex-1 items-center justify-center gap-1 rounded-sm bg-[var(--accent)] px-2 py-3 text-[13px] font-bold">
                  {playingId === selected.id && !isPaused ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{playingId === selected.id ? (isPaused ? "Lanjut" : "Pause") : "Play"}
                </button>
                <button type="button" onClick={() => (playingId === selected.id ? jedaAtauLanjut() : putarSatu(selected))} className="flex-1 rounded-sm border border-[#3a3a3a] px-2 py-3 text-[13px] font-bold">{playingId === selected.id && isPaused ? "Lanjut" : "Pause"}</button>
                <button type="button" onClick={hentikanSemua} className="flex flex-1 items-center justify-center gap-1 rounded-sm border border-[#3a3a3a] px-2 py-3 text-[13px] font-bold"><Square className="h-4 w-4" /> Stop</button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[11px] text-[var(--muted)]">Kecepatan:</span>
                {KECEPATAN.map((k) => <button key={k} type="button" onClick={() => gantiKecepatan(k)} className={`rounded-full px-3 py-1.5 text-[12px] font-bold ${rate === k ? "bg-[var(--accent)] text-white" : "border border-[#3a3a3a] text-[var(--muted)]"}`}>{k}x</button>)}
              </div>
              {playingId === selected.id && <p className="mt-2 text-[12px] text-[var(--muted)]">{isPaused ? "Dijeda: " : "Sedang dibacakan: "}{selected.judul}</p>}
            </div>
            <p className="mt-4 text-[15px] font-bold leading-relaxed [overflow-wrap:anywhere]">{selected.ringkasan}</p>
            <div className="mt-3 space-y-3">{selected.isi.map((paragraf, i) => <p key={i} className="text-[15px] leading-relaxed text-[#ececec] [overflow-wrap:anywhere]">{paragraf}</p>)}</div>
            <div className="mt-4 border-l-4 border-[var(--accent)] bg-[#171717] px-3 py-2.5"><p className="text-[11px] uppercase tracking-wide text-zinc-500">Sumber</p><p className="text-[13px] font-bold [overflow-wrap:anywhere]">{selected.sumber}</p></div>
            <button type="button" onClick={() => bagikan(selected)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-3 py-3 text-[13px] font-bold"><Share2 className="h-4 w-4" /> Bagikan</button>
            <p className="mt-2 text-center text-[11px] text-[var(--muted-2)]">Bagikan memakai fitur bagikan perangkat. Jika tidak tersedia, teks tersalin.</p>

            <div className="mt-6 border-t border-[#2a2a2a] pt-4">
              <h2 className="text-[17px] font-black">Komentar</h2>
              <label className="mt-3 block text-[12px] font-bold" htmlFor="nama-samaran">Nama samaran</label>
              <input id="nama-samaran" value={namaSamaran} onChange={(e) => setNamaSamaran(e.target.value)} placeholder="Contoh: Pembaca Jakarta" className="mt-1 w-full rounded-sm border border-[#333] bg-[#151515] px-3 py-3 text-[14px] outline-none" />
              <label className="mt-3 block text-[12px] font-bold" htmlFor="isi-komentar">Isi komentar</label>
              <textarea id="isi-komentar" value={isiKomentar} onChange={(e) => setIsiKomentar(e.target.value)} placeholder="Tulis pendapatmu dengan sopan." rows={4} className="mt-1 w-full rounded-sm border border-[#333] bg-[#151515] px-3 py-3 text-[14px] outline-none" />
              {errorKomentar && <p role="alert" className="mt-2 rounded-sm bg-[#3a1212] px-3 py-2 text-[12px] font-bold">{errorKomentar}</p>}
              <button type="button" onClick={kirimKomentar} disabled={savingKomentar} className="mt-3 w-full rounded-sm bg-[var(--accent)] px-3 py-3 text-[13px] font-bold disabled:opacity-60">{savingKomentar ? "Menyimpan..." : "Kirim"}</button>
              <p className="mt-2 text-[11px] text-[var(--muted-2)]">Tanpa login, tanpa simpan email. Komentar berisi kata kasar atau link akan ditolak.</p>
              <div className="mt-4 space-y-2">
                {komentarBerita.length === 0 ? <p className="text-[12px] text-[var(--muted)]">Belum ada komentar.</p> : komentarBerita.map((k, i) => (
                  <div key={i} className="border border-[#2a2a2a] bg-[var(--surface-2)] p-3">
                    <p className="text-[12px] font-bold [overflow-wrap:anywhere]">{k.nama} <span className="font-normal text-zinc-500">• {k.waktu}</span></p>
                    <p className="mt-1 text-[13px] leading-relaxed [overflow-wrap:anywhere]">{k.isi}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <footer className="mt-8 border-t border-[#2a2a2a] pt-4">
          <p className="text-[14px] font-black">Berita Suara</p>
          <p className="text-[12px] text-[var(--muted)]">Berita Trending Setiap Hari</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div><p className="text-[12px] font-bold">Cara Pakai</p><p className="mt-1 text-[12px] leading-relaxed text-[var(--muted)]">Pilih rubrik, cari berita, ketuk kartu untuk membaca lengkap, lalu tekan Dengarkan. Gunakan pemutar di bawah untuk memutar semua berita.</p></div>
            <div><p className="text-[12px] font-bold">Keamanan dan Privasi</p><p className="mt-1 text-[12px] leading-relaxed text-[var(--muted)]">Tidak ada login. Komentar tersimpan dan tampil untuk semua pengunjung.</p></div>
          </div>
          <p className="mt-4 pb-2 text-[11px] text-[var(--muted-2)]">Berita Suara • Versi Manual • Jumat, 11 Desember 2026</p>
        </footer>
      </main>

      {playingId !== null && beritaSedangDibacakan && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[var(--accent)] bg-[#111] px-3 py-2.5">
          <div className="mx-auto flex w-full max-w-5xl items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[var(--accent)]"><Volume2 className="h-4 w-4" /></div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold text-[var(--accent)]">{isPaused ? "Dijeda" : "Sedang dibacakan"} {playAll ? "• Putar Semua Berita" : ""} • {rate}x</p>
              <p className="truncate text-[12px] font-bold [overflow-wrap:anywhere]">{beritaSedangDibacakan.judul}</p>
            </div>
            <button type="button" onClick={putarSemua} className="hidden shrink-0 rounded-sm border border-[#3a3a3a] px-2 py-2 text-[11px] font-bold sm:block">Putar Semua Berita</button>
            <button type="button" onClick={jedaAtauLanjut} aria-label={isPaused ? "Lanjut" : "Pause"} className="shrink-0 rounded-sm bg-[var(--accent)] p-2.5">{isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}</button>
            <button type="button" onClick={hentikanSemua} aria-label="Stop" className="shrink-0 rounded-sm border border-[#3a3a3a] p-2.5"><Square className="h-4 w-4" /></button>
          </div>
          <button type="button" onClick={putarSemua} className="mt-2 w-full rounded-sm border border-[#3a3a3a] py-2 text-[11px] font-bold sm:hidden">Putar Semua Berita</button>
        </div>
      )}

      {toast && <div className="fixed bottom-24 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-md bg-white px-4 py-3 text-center text-[13px] font-bold text-black">{toast}</div>}
    </div>
  );
}
