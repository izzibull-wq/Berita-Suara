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
    judul: "Amran Sulaiman Resmi Dilantik Jadi Wapres, Gibran Hadir Disambut Tepuk Tangan",
    rubrik: "Nasional",
    waktu: "12 Desember 2026",
    ringkasan:
      "Andi Amran Sulaiman resmi dilantik sebagai Wakil Presiden RI untuk sisa masa jabatan 2024-2029. Gibran Rakabuming Raka hadir di pelantikan dan disambut tepuk tangan.",
    isi: [
      "JAKARTA — Andi Amran Sulaiman resmi dilantik sebagai Wakil Presiden Republik Indonesia untuk sisa masa jabatan 2024-2029 dalam Sidang Paripurna MPR di Gedung Nusantara, Kompleks Parlemen, Jakarta, Jumat 11 Desember 2026.",
      "Pelantikan disaksikan Presiden Prabowo Subianto.",
      "Gibran Rakabuming Raka juga hadir di pelantikan dan disambut tepuk tangan.",
      "IHSG pada hari penetapan Amran sempat menguat dan ditutup di level 5.201.",
      "Amran kini mendampingi Presiden Prabowo hingga akhir masa jabatan.",
    ],
    sumber: "Berita Suara",
  },
  {
    id: 2,
    judul: "Prabowo Geram Soal Laporan Palsu Selisih Ekspor 400 Persen",
    rubrik: "Nasional",
    waktu: "12 Desember 2026",
    ringkasan:
      "Presiden Prabowo Subianto geram soal laporan palsu ekspor dalam Sidang Kabinet Paripurna di Istana Negara.",
    isi: [
      "JAKARTA — Presiden Prabowo Subianto menegaskan penolakannya terhadap praktik manipulasi pasar dan laporan palsu dalam Sidang Kabinet Paripurna di Istana Negara, Jumat 11 Desember 2026.",
      "Prabowo mengungkap adanya bukti perusahaan yang melaporkan pengiriman 100 ribu ton pulp, padahal negara penerima mencatat 600 ribu ton atau berselisih lebih dari 400 persen.",
      "Prabowo meminta aparat jangan akal-akalan dan menindak manipulasi laporan ekspor.",
    ],
    sumber: "Berita Suara",
  },
  {
    id: 3,
    judul: "Pemerintah Bergerak Tangani Kerusuhan Papua, 11.111 Warga Mengungsi",
    rubrik: "Nasional",
    waktu: "12 Desember 2026",
    ringkasan:
      "Pemerintah bergerak menangani kerusuhan di Papua dan memprioritaskan perlindungan dan pemulihan korban.",
    isi: [
      "JAKARTA — Pemerintah bergerak menangani kerusuhan di Papua dengan memprioritaskan perlindungan dan pemulihan korban.",
      "Berdasarkan data Polri hingga 4 Desember 2026, rangkaian kerusuhan di sejumlah wilayah Papua mengakibatkan 62 orang meninggal dunia, 69 orang luka-luka, dan 11.111 warga terpaksa mengungsi.",
      "Presiden Prabowo pada 2 Desember 2026 menginstruksikan Menko Polkam untuk mempercepat penanganan.",
      "Di sisi lain, Ketua Komite III DPD RI Filep Wamafma dalam Sidang Paripurna MPR mendesak pemerintah memprioritaskan keadilan dan penyelesaian konflik di Papua, bukan hanya pengisian jabatan Wapres.",
    ],
    sumber: "Berita Suara",
  },
  {
    id: 4,
    judul: "Imigrasi Perketat Pengawasan WNA Jelang Libur Nataru",
    rubrik: "Nasional",
    waktu: "12 Desember 2026",
    ringkasan:
      "Ditjen Imigrasi memperketat pengawasan terhadap warga negara asing menjelang libur Natal 2026 dan Tahun Baru 2027.",
    isi: [
      "JAKARTA — Direktorat Jenderal Imigrasi memperketat pengawasan terhadap warga negara asing menjelang libur Natal 2026 dan Tahun Baru 2027.",
      "Pengawasan diperketat di pintu masuk bandara, pelabuhan, dan tempat wisata.",
      "Langkah ini untuk memastikan WNA yang masuk dan tinggal di Indonesia sesuai aturan.",
    ],
    sumber: "Berita Suara",
  },
  {
    id: 5,
    judul: "Pemerintah Rekrut 150 Talenta Digital untuk Perkuat GovTech",
    rubrik: "Nasional",
    waktu: "12 Desember 2026",
    ringkasan:
      "Pemerintah berencana merekrut sekitar 150 talenta digital untuk memperkuat pengembangan teknologi pemerintahan.",
    isi: [
      "JAKARTA — Pemerintah berencana merekrut sekitar 150 talenta digital untuk memperkuat pengembangan teknologi pemerintahan atau Government Technology.",
      "Rekrutmen ini diharapkan mempercepat layanan digital pemerintah yang lebih cepat, transparan, dan mudah diakses masyarakat.",
    ],
    sumber: "Berita Suara",
  },
  {
    id: 6,
    judul: "2 Seksi Tol Yogyakarta-Bawen Dibuka Gratis Saat Nataru 2026",
    rubrik: "Nasional",
    waktu: "12 Desember 2026",
    ringkasan:
      "Dua seksi Tol Yogyakarta-Bawen dibuka gratis saat libur Natal dan Tahun Baru 2026, simak jadwal dan rutenya.",
    isi: [
      "YOGYAKARTA — Dua seksi Tol Yogyakarta-Bawen dibuka gratis saat libur Natal dan Tahun Baru 2026.",
      "Pembukaan ini untuk mengurai kepadatan lalu lintas dan memperlancar arus mudik dan wisata.",
      "Pengendara diimbau tetap mematuhi rambu dan batas kecepatan meski tol dibuka gratis.",
    ],
    sumber: "Berita Suara",
  },
  {
    id: 7,
    judul: "Ledakan Dua Tanker di Selat Hormuz, IRGC Buka Suara",
    rubrik: "Dunia",
    waktu: "12 Desember 2026",
    ringkasan:
      "Dua tanker disebut meledak di Selat Hormuz pada 11 Desember 2026, Korps Pasukan Revolusioner Islam Iran buka suara.",
    isi: [
      "SELAT HORMUZ — Korps Pasukan Revolusioner Islam mengatakan dua tanker meledak di Selat Hormuz pada 11 Desember 2026.",
      "Peristiwa ini menambah ketegangan di jalur pelayaran energi paling sibuk di dunia.",
      "Hingga kini penyebab ledakan masih dalam penyelidikan dan otoritas meminta kapal di sekitar meningkatkan kewaspadaan.",
    ],
    sumber: "Berita Suara",
  },
  {
    id: 8,
    judul: "DPR AS Setujui Resolusi Akhiri Perang dengan Iran",
    rubrik: "Dunia",
    waktu: "12 Desember 2026",
    ringkasan:
      "Dewan Perwakilan AS menyetujui resolusi yang bertujuan mengakhiri perang dengan Iran.",
    isi: [
      "WASHINGTON — Dewan Perwakilan AS menyetujui resolusi yang bertujuan untuk mengakhiri perang dengan Iran pada 11 Desember 2026.",
      "Resolusi ini menjadi sorotan karena menentukan arah kebijakan luar negeri AS di Timur Tengah.",
      "Langkah selanjutnya menunggu proses di Senat dan sikap pemerintah.",
    ],
    sumber: "Berita Suara",
  },
  {
    id: 9,
    judul: "Putin: Perang Ukraina Baru Berakhir Jika Rusia Kuasai Seluruh Donbas",
    rubrik: "Dunia",
    waktu: "12 Desember 2026",
    ringkasan:
      "Presiden Rusia Vladimir Putin menyebut perang Ukraina baru berakhir jika Rusia menguasai seluruh Donbas.",
    isi: [
      "MOSKOW — Presiden Rusia Vladimir Putin menyebut perang Ukraina baru berakhir jika Rusia menguasai seluruh Donbas.",
      "Pernyataan ini disampaikan di tengah upaya diplomatik dan pertempuran yang masih berlangsung di sejumlah wilayah.",
      "Ukraina dan sekutunya menolak syarat tersebut dan menyebutnya tidak dapat diterima.",
    ],
    sumber: "Berita Suara",
  },
  {
    id: 10,
    judul: "Lebih 100 Ribu Orang Demo di Prancis Soal Biaya Hidup",
    rubrik: "Dunia",
    waktu: "12 Desember 2026",
    ringkasan:
      "Lebih dari 100 ribu orang turun ke jalan di Prancis dalam protes terbaru soal biaya hidup.",
    isi: [
      "PARIS — Lebih dari 100 ribu orang berunjuk rasa di seluruh Prancis pada Sabtu, menurut Kementerian Dalam Negeri, dalam protes terbaru soal biaya hidup.",
      "Massa menuntut harga kebutuhan pokok lebih terjangkau dan upah yang lebih baik.",
      "Aksi berlangsung damai di sejumlah kota besar.",
    ],
    sumber: "Berita Suara",
  },
  {
    id: 11,
    judul: "Promo 12.12: Diskon Hingga 95 Persen dan Potongan Ongkir Rp100 Ribu",
    rubrik: "Advertorial",
    waktu: "12 Desember 2026",
    ringkasan:
      "Promo 12.12 dengan diskon hingga 95 persen dan potongan ongkir Rp100 ribu.",
    isi: [
      "Promo 12.12 hadir dengan diskon hingga 95 persen dan potongan ongkir Rp100 ribu.",
      "Pelanggan bisa memaksimalkan promo dengan cek voucher, pilih toko terpercaya, dan manfaatkan gratis ongkir.",
      "Ini adalah konten berbayar dari pemasang iklan, bukan liputan redaksi.",
    ],
    sumber: "Advertorial",
  },
  {
    id: 12,
    judul: "Promo Akhir Tahun: Paket Promosi UMKM Cuma Rp 150 Ribu",
    rubrik: "Advertorial",
    waktu: "12 Desember 2026",
    ringkasan:
      "Promo khusus untuk pelaku usaha yang ingin produknya dikenal lebih luas.",
    isi: [
      "Paket ini berisi penayangan promosi di rubrik Advertorial selama 7 hari.",
      "Pemasang iklan bisa mengirim foto produk, deskripsi, dan nomor kontak.",
      "Tim Berita Suara akan membantu menyusun teks promosinya.",
      "Ini adalah konten berbayar dari pemasang iklan, bukan liputan redaksi.",
    ],
    sumber: "Advertorial",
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
              <span className="text-[12px] text-[var(--muted)]">Sabtu, 12 Desember 2026</span>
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
          <p className="mt-4 pb-2 text-[11px] text-[var(--muted-2)]">Berita Suara • Versi Manual • Sabtu, 12 Desember 2026</p>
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
