// Copy for the "Second opinion" consulting pages (/, /second-opinion, /checklist, /thank-you).
// Source: GDI_site_copy_EN_ID_2026-12-25.md (owner-approved). Bahasa Indonesia still needs a native proofread.
// Strings marked NEW are interface microcopy added during the build (not in the source file) — review them too.

import { WA_TEXT, type Lang } from "./config";

export interface Step { title: string; text: string }
export interface Story { title: string; text: string; lesson: string }
export interface PackageRow { name: string; what: string; time: string; price: string }
export interface Qa { q: string; a: string }

export interface ConsultingContent {
    meta: { home: string; secondOpinion: string; checklist: string; thanks: string }; // <title>s, from footer line + ad headlines
    wa: { verdict: string; checklist: string };
    heroA: { title: string; sub: string; cta: string; formLink: string; trust: string[] };
    heroB: { title: string; sub: string; cta: string; secondary: string; note: string };
    pains: { title: string; items: string[]; cta: string };
    how: { title: string; steps: Step[]; limit: string; cta: string };
    sample: {
        title: string; sub: string; cta: string;
        realNote: string; // shown only when a real anonymised verdict image is set (SAMPLE_VERDICT_IMAGE)
        templateNote: string; // NEW — shown while the block shows a template, not a real verdict
        sheet: { tag: string; heading: string; verdictLabel: string; verdicts: [string, string, string]; rows: string[] }; // NEW labels, taken from step 3 wording
    };
    stories: { title: string; items: Story[]; cta: string };
    compare: { title: string; cols: [string, string, string, string]; rows: { label: string; values: [string, string, string, string] }[]; quote: string; cta: string; compareWith: string };
    team: { title: string; p1: string; p1NoTrading: string; p2: string; legal: string; cta: string; photoPending: string };
    packages: { title: string; head: [string, string, string, string]; items: PackageRow[]; note: string; cta: string };
    faq: { title: string; items: Qa[] };
    final: {
        title: string; sub: string; cta: string; or: string;
        form: {
            title: string; name: string; whatsapp: string; task: string; taskHint: string;
            optional: string; linkLabel: string; linkHint: string;
            consent: string; privacy: string; submit: string; sending: string;
            errRequired: string; errPhone: string; errConsent: string; errNetwork: string; errLink: string;
        };
    };
    thanks: { title: string; sub: string; cta: string; back: string };
    checklist: { title: string; sub: string; cta: string; note: string; docTag: string; docTitle: string; alt: string; altCta: string };
}

const en: ConsultingContent = {
    meta: {
        home: "GDI — independent AI & IT advice in Jakarta",
        secondOpinion: "Free second opinion on any IT quote — GDI",
        checklist: "12 costly AI mistakes — free checklist — GDI",
        thanks: "Got it. Thank you. — GDI",
    },
    wa: { verdict: WA_TEXT.verdict.en, checklist: WA_TEXT.checklist.en },
    heroA: {
        title: "Before you pay for that IT project — get a second opinion.",
        sub: "Send us the vendor quote or your idea. Within 2 working days you get an honest one-page verdict: is the price fair, what are the risks, what you can skip. Free.",
        cta: "Get a free verdict on WhatsApp",
        formLink: "or send the quote via form",
        trust: ["Independent", "We don't sell software", "PT in Jakarta"],
    },
    heroB: {
        title: "Before you build, buy or automate — get a second opinion.",
        sub: "Anyone can build software with AI now. The expensive part is building the wrong thing. We tell you what to do, what to skip and how to do it cheaper.",
        cta: "Get a free verdict on WhatsApp",
        secondary: "See services",
        note: "We don't sell software or licences. We're paid for advice only.",
    },
    pains: {
        title: "Sound familiar?",
        items: [
            "We bought AI tools for the whole team. Nothing really changed.",
            "Everyone built their own bots and scripts. Nobody knows what runs where.",
            "A vendor quoted Rp 500.000.000. Is that fair? We have no idea.",
            "Our new system was built with AI in a month. It works — and that worries us.",
            "IT and AI bills grow every month.",
            "We automated a process — and now mistakes happen faster.",
        ],
        cta: "That's us — let's talk",
    },
    how: {
        title: "How the free verdict works",
        steps: [
            { title: "Send it.", text: "A vendor quote, a spec, or just three sentences about what you plan to build, buy or automate." },
            { title: "We review it.", text: "A senior consultant looks at scope, price, risks and alternatives." },
            { title: "You get one page.", text: "Within 2 working days: fair price range, top 3 risks, what to skip, and questions to ask your vendor. You decide what to do next — you owe us nothing." },
        ],
        limit: "We take up to 10 free reviews per week.",
        cta: "Send your quote",
    },
    sample: {
        title: "What you'll get",
        sub: "One page, plain language, no sales pitch.",
        realNote: "A real verdict, client details hidden.",
        cta: "Get one like this",
        templateNote: "This is the template of the one-page verdict. A real verdict with client details hidden will be shown here after our first reviews.",
        sheet: {
            tag: "Template",
            heading: "Second opinion — verdict",
            verdictLabel: "Verdict",
            verdicts: ["Go", "Change", "Stop"],
            rows: ["Fair price range", "Top 3 risks", "What to skip", "Questions to ask your vendor"],
        },
    },
    stories: {
        title: "From our own projects: what we stopped, cut or fixed",
        items: [
            {
                title: "Two bots were arguing — and customers got lost.",
                text: "A parking service added an AI booking assistant to a WhatsApp line that already had an auto-reply. The assistant took the auto-reply for a customer message, so every new chat where a customer wrote just once was lost. We gave each automation one job, and those first messages stopped disappearing.",
                lesson: "Lesson: before adding AI to a channel, map what already answers there.",
            },
            {
                title: "A CRM nobody opened.",
                text: "We built a booking CRM for a parking team. In the first weeks staff logged in zero times, and dozens of bookings sat untouched. Meanwhile the AI assistant completed a booking end-to-end on its own. Our advice: stop building new modules until people use the first one.",
                lesson: "Lesson: the bottleneck is adoption, not software.",
            },
            {
                title: "When AI wrote too much.",
                text: "For a staff timesheet module, AI agents kept adding \"just in case\" features until the spec grew to about 1,000 lines. We cut it back to what the contract actually required and handled rare cases by hand.",
                lesson: "Lesson: AI makes features free to build — and every extra one costs you later in support, bugs and training.",
            },
        ],
        cta: "Check my project",
    },
    compare: {
        title: "Why not just ask ChatGPT — or your vendor?",
        cols: ["ChatGPT", "IT vendor", "Big consultancy", "GDI"],
        rows: [
            { label: "Sees your people, numbers and constraints", values: ["No", "Partly", "Yes", "Yes"] },
            { label: "Will tell you \"don't do it\"", values: ["Rarely", "Rarely — they sell the build", "Sometimes", "That's the job"] },
            { label: "No interest in selling you software", values: ["Yes", "No", "Often no", "Yes"] },
            { label: "Someone stands behind the advice", values: ["No", "Yes", "Yes", "Yes, in writing"] },
            { label: "Speed", values: ["Instant", "Weeks", "Months", "Days"] },
            { label: "Cost", values: ["Low", "Bundled into the project", "Very high", "Fixed, from free"] },
        ],
        quote: "ChatGPT answers the question you ask. We find the one you didn't.",
        cta: "Ask a human",
        compareWith: "Compare GDI with", // NEW
    },
    team: {
        title: "The GDI team",
        p1: "We don't advise from slide decks. Every day we build and run real operations on AI and automation: an airport parking service with an AI booking assistant on WhatsApp, an e-commerce brand selling through TikTok Shop and Shopee in Indonesia, and automated trading systems that run 24/7 with real money.",
        p1NoTrading: "We don't advise from slide decks. Every day we build and run real operations on AI and automation: an airport parking service with an AI booking assistant on WhatsApp, and an e-commerce brand selling through TikTok Shop and Shopee in Indonesia.",
        p2: "That's how we know where AI pays off — and where it quietly breaks. Now we help business owners make that call before they spend.",
        legal: "PT Global Digital Informasi · NIB 1908240105911 · Menara 165, 14th floor, Jl. TB Simatupang Kav. 1, Jakarta Selatan",
        cta: "Message the GDI team on WhatsApp",
        photoPending: "Photo coming soon", // NEW (placeholder caption)
    },
    packages: {
        title: "When you need more than one page",
        head: ["Package", "What you get", "Time", "Price"],
        items: [
            { name: "Second Opinion", what: "Full written review of one proposal, project or AI plan: go / change / stop", time: "5 working days", price: "Rp 15.000.000" },
            { name: "Build, Buy or Skip", what: "One business problem, all options compared with 3-year total cost, clear recommendation", time: "2 weeks", price: "Rp 35.000.000" },
            { name: "AI & IT Health Check", what: "Every tool, subscription and home-made system mapped: what to cut, fix, or secure. 90-day plan", time: "3–4 weeks", price: "from Rp 60.000.000" },
            { name: "Advisor on call", what: "Part-time CTO / AI advisor: every IT decision and vendor quote goes through us", time: "Monthly, min. 3 months", price: "from Rp 25.000.000 / month" },
            { name: "Leadership workshop", what: "Half a day with owners and managers: what to do with AI, and what not to", time: "Half day", price: "from Rp 15.000.000" },
        ],
        note: "Prices exclude taxes. Invoice from PT Global Digital Informasi, bank transfer.",
        cta: "Discuss my case",
    },
    faq: {
        title: "FAQ",
        items: [
            { q: "Is the free verdict really free? What's the catch?", a: "Yes, it's free. It's the fastest way to show you how we think. If you need a deeper review, we'll suggest a paid package — no obligation. We take up to 10 free reviews per week." },
            { q: "Will you try to sell us development afterwards?", a: "We don't resell software, licences or hardware. If you want us to implement what we recommend, that's a separate contract — and our specification is yours to give to any vendor." },
            { q: "Why not just ask ChatGPT?", a: "Use it — we do too. But it only sees what you type, tends to agree with you, and nobody stands behind its answer. We see the whole picture, we're willing to say \"don't\", and our advice comes in writing." },
            { q: "Is our information safe?", a: "We use your documents only to prepare the verdict and delete them on request. NDA available before you send anything." },
            { q: "What size of company do you work with?", a: "Mostly businesses with 20 to 500 people, and founders planning a big IT or AI decision." },
            { q: "Do you work with foreign companies in Indonesia?", a: "Yes. We work in English and Bahasa Indonesia." },
            { q: "How do we pay for paid packages?", a: "Invoice from PT Global Digital Informasi, bank transfer. Prices exclude taxes." },
        ],
    },
    final: {
        title: "Tell us what you're about to build, buy or automate.",
        sub: "Three sentences are enough. We reply within one working day — with an honest first take, even if the answer is \"don't\".",
        cta: "Message us on WhatsApp",
        or: "or use the form", // NEW
        form: {
            title: "Send for a free verdict", // = submit label from the source
            name: "Your name",
            whatsapp: "WhatsApp number",
            task: "What are you about to build, buy or automate?",
            taskHint: "e.g. \"A vendor quoted Rp 350.000.000 for a warehouse app. Is it worth it?\"",
            optional: "optional", // NEW
            linkLabel: "Link to a quote or spec", // NEW — replaces file upload (see report)
            linkHint: "Google Drive, Dropbox or similar. Have a PDF or photo? Send it on WhatsApp after this form.", // NEW
            consent: "I agree that GDI uses this information to reply to me.",
            privacy: "Privacy policy",
            submit: "Send for a free verdict",
            sending: "Sending…", // NEW
            errRequired: "Please fill in this field.", // NEW
            errPhone: "Check the number: digits only, e.g. 812 3456 7890.", // NEW
            errConsent: "Please tick the box so we can reply to you.", // NEW
            errNetwork: "Couldn't send. Please try again or message us on WhatsApp.", // NEW
            errLink: "Paste a full link starting with https://", // NEW
        },
    },
    thanks: {
        title: "Got it. Thank you.",
        sub: "We'll reply on WhatsApp within one working day. Want to add details now?",
        cta: "Continue on WhatsApp",
        back: "Back to the main page", // NEW
    },
    checklist: {
        title: "12 costly AI mistakes companies make — and what to do instead",
        sub: "A two-page checklist from people who run their own businesses on AI. Read it in 5 minutes before you sign your next IT contract.",
        cta: "Send me the checklist on WhatsApp",
        note: "Free. No spam. One message with the PDF.",
        docTag: "Checklist · 2 pages", // NEW
        docTitle: "12 costly AI mistakes",
        alt: "Already have a vendor quote?", // NEW
        altCta: "Get a free verdict on it", // NEW
    },
};

const id: ConsultingContent = {
    meta: {
        home: "GDI — konsultan AI & IT independen di Jakarta",
        secondOpinion: "Second opinion gratis untuk penawaran IT — GDI",
        checklist: "12 kesalahan AI yang mahal — checklist gratis — GDI",
        thanks: "Sudah kami terima. Terima kasih. — GDI",
    },
    wa: { verdict: WA_TEXT.verdict.id, checklist: WA_TEXT.checklist.id },
    heroA: {
        title: "Sebelum bayar proyek IT itu, minta second opinion dulu.",
        sub: "Kirim penawaran vendor atau ide Anda. Dalam 2 hari kerja Anda menerima penilaian jujur satu halaman: harganya wajar atau tidak, apa risikonya, apa yang sebenarnya tidak perlu. Gratis.",
        cta: "Minta penilaian gratis via WhatsApp",
        formLink: "atau kirim penawaran lewat formulir",
        trust: ["Independen", "Kami tidak menjual software", "PT di Jakarta"],
    },
    heroB: {
        title: "Sebelum membangun, membeli, atau mengotomatisasi — minta second opinion dulu.",
        sub: "Sekarang siapa pun bisa membuat software dengan AI. Yang mahal adalah membangun hal yang salah. Kami bantu Anda memutuskan apa yang perlu dilakukan, apa yang sebaiknya dilewati, dan bagaimana caranya lebih hemat.",
        cta: "Minta penilaian gratis via WhatsApp",
        secondary: "Lihat layanan",
        note: "Kami tidak menjual software atau lisensi. Kami dibayar hanya untuk saran.",
    },
    pains: {
        title: "Terdengar familiar?",
        items: [
            "Kami sudah beli tools AI untuk seluruh tim. Tapi tidak ada yang benar-benar berubah.",
            "Setiap orang bikin bot dan script sendiri. Tidak ada yang tahu apa yang jalan di mana.",
            "Vendor menawarkan Rp 500.000.000. Wajar tidak? Kami tidak tahu.",
            "Sistem baru kami dibuat dengan AI dalam sebulan. Jalan sih — tapi bikin khawatir.",
            "Tagihan IT dan AI naik terus setiap bulan.",
            "Kami mengotomatisasi satu proses — sekarang kesalahannya malah terjadi lebih cepat.",
        ],
        cta: "Ini kami banget — ayo ngobrol",
    },
    how: {
        title: "Cara kerja penilaian gratis",
        steps: [
            { title: "Kirim.", text: "Penawaran vendor, spesifikasi, atau cukup tiga kalimat tentang apa yang ingin Anda bangun, beli, atau otomatisasi." },
            { title: "Kami tinjau.", text: "Konsultan senior memeriksa ruang lingkup, harga, risiko, dan alternatifnya." },
            { title: "Anda terima satu halaman.", text: "Dalam 2 hari kerja: kisaran harga wajar, 3 risiko utama, apa yang bisa dilewati, dan pertanyaan yang perlu Anda ajukan ke vendor. Keputusan tetap di tangan Anda — tanpa kewajiban apa pun." },
        ],
        limit: "Kami menerima maksimal 10 penilaian gratis per minggu.",
        cta: "Kirim penawaran Anda",
    },
    sample: {
        title: "Contoh hasilnya",
        sub: "Satu halaman, bahasa sederhana, tanpa jualan.",
        realNote: "Penilaian asli, data klien disamarkan.",
        cta: "Saya mau yang seperti ini",
        templateNote: "Ini format penilaian satu halaman. Contoh asli dengan data klien disamarkan akan ditampilkan di sini setelah penilaian pertama kami.",
        sheet: {
            tag: "Contoh format",
            heading: "Second opinion — penilaian",
            verdictLabel: "Penilaian",
            verdicts: ["Lanjut", "Ubah", "Hentikan"],
            rows: ["Kisaran harga wajar", "3 risiko utama", "Apa yang bisa dilewati", "Pertanyaan untuk vendor Anda"],
        },
    },
    stories: {
        title: "Dari proyek kami sendiri: apa yang kami hentikan, pangkas, atau perbaiki",
        items: [
            {
                title: "Dua bot saling \"berdebat\" — pelanggan pun hilang.",
                text: "Sebuah layanan parkir menambahkan asisten AI untuk booking di nomor WhatsApp yang sudah punya auto-reply. Asisten mengira auto-reply itu pesan pelanggan, sehingga setiap chat baru dari pelanggan yang hanya menulis sekali jadi terlewat. Kami beri setiap otomatisasi satu tugas saja, dan pesan pertama itu tidak hilang lagi.",
                lesson: "Pelajaran: sebelum menambahkan AI ke sebuah channel, petakan dulu apa yang sudah membalas otomatis di sana.",
            },
            {
                title: "CRM yang tidak pernah dibuka.",
                text: "Kami membuat CRM booking untuk tim parkir. Di minggu-minggu pertama, staf tidak login sama sekali, dan puluhan booking dibiarkan begitu saja. Sementara itu, asisten AI berhasil menyelesaikan satu booking dari awal sampai akhir tanpa bantuan manusia. Saran kami: berhenti membangun modul baru sampai modul pertama benar-benar dipakai.",
                lesson: "Pelajaran: hambatannya ada pada adopsi, bukan pada software.",
            },
            {
                title: "Saat AI menulis terlalu banyak.",
                text: "Untuk modul absensi staf, agen AI terus menambahkan fitur \"untuk jaga-jaga\" sampai spesifikasinya mencapai sekitar 1.000 baris. Kami pangkas kembali sesuai yang benar-benar diminta kontrak, dan kasus langka ditangani manual.",
                lesson: "Pelajaran: dengan AI, membuat fitur jadi gratis — tapi setiap fitur tambahan akan Anda bayar belakangan lewat maintenance, bug, dan pelatihan.",
            },
        ],
        cta: "Cek proyek saya",
    },
    compare: {
        title: "Kenapa tidak tanya ChatGPT saja — atau vendor Anda?",
        cols: ["ChatGPT", "Vendor IT", "Konsultan besar", "GDI"],
        rows: [
            { label: "Memahami tim, angka, dan batasan Anda", values: ["Tidak", "Sebagian", "Ya", "Ya"] },
            { label: "Berani bilang \"jangan dilakukan\"", values: ["Jarang", "Jarang — mereka menjual pembangunannya", "Kadang", "Itu pekerjaan kami"] },
            { label: "Tidak berkepentingan menjual software", values: ["Ya", "Tidak", "Sering tidak", "Ya"] },
            { label: "Ada pihak yang bertanggung jawab atas sarannya", values: ["Tidak", "Ya", "Ya", "Ya, secara tertulis"] },
            { label: "Kecepatan", values: ["Instan", "Mingguan", "Bulanan", "Hitungan hari"] },
            { label: "Biaya", values: ["Murah", "Masuk ke harga proyek", "Sangat mahal", "Tetap, mulai dari gratis"] },
        ],
        quote: "ChatGPT menjawab pertanyaan yang Anda ajukan. Kami menemukan pertanyaan yang belum Anda tanyakan.",
        cta: "Tanya manusia",
        compareWith: "Bandingkan GDI dengan",
    },
    team: {
        title: "Tim GDI",
        p1: "Kami tidak memberi saran dari slide presentasi. Setiap hari kami membangun dan menjalankan operasional nyata dengan AI dan otomatisasi: layanan parkir bandara dengan asisten booking AI di WhatsApp, brand e-commerce yang berjualan lewat TikTok Shop dan Shopee di Indonesia, serta sistem trading otomatis yang berjalan 24/7 dengan uang sungguhan.",
        p1NoTrading: "Kami tidak memberi saran dari slide presentasi. Setiap hari kami membangun dan menjalankan operasional nyata dengan AI dan otomatisasi: layanan parkir bandara dengan asisten booking AI di WhatsApp, serta brand e-commerce yang berjualan lewat TikTok Shop dan Shopee di Indonesia.",
        p2: "Dari situ kami tahu di mana AI benar-benar menghasilkan — dan di mana diam-diam gagal. Sekarang kami membantu pemilik bisnis mengambil keputusan itu sebelum mengeluarkan uang.",
        legal: "PT Global Digital Informasi · NIB 1908240105911 · Menara 165 Lt. 14, Jl. TB Simatupang Kav. 1, Jakarta Selatan",
        cta: "Chat dengan tim GDI via WhatsApp",
        photoPending: "Foto segera hadir",
    },
    packages: {
        title: "Saat Anda butuh lebih dari satu halaman",
        head: ["Paket", "Yang Anda dapatkan", "Waktu", "Harga"],
        items: [
            { name: "Second Opinion", what: "Tinjauan tertulis lengkap atas satu penawaran, proyek, atau rencana AI: lanjut / ubah / hentikan", time: "5 hari kerja", price: "Rp 15.000.000" },
            { name: "Build, Buy or Skip", what: "Satu masalah bisnis, semua opsi dibandingkan dengan total biaya 3 tahun, rekomendasi yang jelas", time: "2 minggu", price: "Rp 35.000.000" },
            { name: "AI & IT Health Check", what: "Semua tools, langganan, dan sistem buatan sendiri dipetakan: apa yang dihentikan, diperbaiki, atau diamankan. Rencana 90 hari", time: "3–4 minggu", price: "mulai Rp 60.000.000" },
            { name: "Advisor on call", what: "CTO / penasihat AI paruh waktu: setiap keputusan IT dan penawaran vendor melewati kami", time: "Bulanan, min. 3 bulan", price: "mulai Rp 25.000.000 / bulan" },
            { name: "Workshop untuk pimpinan", what: "Setengah hari bersama pemilik dan manajer: apa yang perlu dilakukan dengan AI, dan apa yang tidak", time: "Setengah hari", price: "mulai Rp 15.000.000" },
        ],
        note: "Harga belum termasuk pajak. Invoice dari PT Global Digital Informasi, pembayaran via transfer bank.",
        cta: "Diskusikan kasus saya",
    },
    faq: {
        title: "FAQ",
        items: [
            { q: "Apakah penilaian gratis benar-benar gratis? Apa jebakannya?", a: "Ya, gratis. Ini cara tercepat menunjukkan cara kami berpikir. Kalau Anda butuh tinjauan lebih dalam, kami akan menawarkan paket berbayar — tanpa kewajiban. Kami menerima maksimal 10 penilaian gratis per minggu." },
            { q: "Apakah setelah itu Anda akan menjual jasa pembuatan software?", a: "Kami tidak menjual kembali software, lisensi, atau hardware. Jika Anda ingin kami mengimplementasikan rekomendasinya, itu kontrak terpisah — dan spesifikasi dari kami bebas Anda berikan ke vendor mana pun." },
            { q: "Kenapa tidak tanya ChatGPT saja?", a: "Silakan — kami juga memakainya. Tapi ChatGPT hanya melihat apa yang Anda ketik, cenderung setuju dengan Anda, dan tidak ada yang bertanggung jawab atas jawabannya. Kami melihat gambaran utuhnya, berani bilang \"jangan\", dan saran kami diberikan secara tertulis." },
            { q: "Apakah data kami aman?", a: "Dokumen Anda hanya kami gunakan untuk menyusun penilaian dan kami hapus jika Anda minta. NDA bisa ditandatangani sebelum Anda mengirim apa pun." },
            { q: "Perusahaan sebesar apa yang Anda layani?", a: "Umumnya bisnis dengan 20 sampai 500 karyawan, serta founder yang sedang merencanakan keputusan besar terkait IT atau AI." },
            { q: "Apakah Anda bekerja dengan perusahaan asing di Indonesia?", a: "Ya. Kami bekerja dalam bahasa Inggris dan Bahasa Indonesia." },
            { q: "Bagaimana cara membayar paket berbayar?", a: "Invoice dari PT Global Digital Informasi, transfer bank. Harga belum termasuk pajak." },
        ],
    },
    final: {
        title: "Ceritakan apa yang akan Anda bangun, beli, atau otomatisasi.",
        sub: "Tiga kalimat sudah cukup. Kami membalas dalam satu hari kerja — dengan pendapat jujur, meskipun jawabannya \"jangan\".",
        cta: "Chat via WhatsApp",
        or: "atau isi formulir",
        form: {
            title: "Kirim untuk penilaian gratis",
            name: "Nama Anda",
            whatsapp: "Nomor WhatsApp",
            task: "Apa yang akan Anda bangun, beli, atau otomatisasi?",
            taskHint: "mis. \"Vendor menawarkan Rp 350.000.000 untuk aplikasi gudang. Layak tidak?\"",
            optional: "opsional",
            linkLabel: "Tautan ke penawaran atau spesifikasi",
            linkHint: "Google Drive, Dropbox, atau sejenisnya. Punya PDF atau foto? Kirim via WhatsApp setelah mengisi formulir ini.",
            consent: "Saya setuju GDI menggunakan data ini untuk membalas saya.",
            privacy: "Kebijakan privasi",
            submit: "Kirim untuk penilaian gratis",
            sending: "Mengirim…",
            errRequired: "Mohon isi kolom ini.",
            errPhone: "Periksa nomornya: hanya angka, mis. 812 3456 7890.",
            errConsent: "Mohon centang kotak ini agar kami bisa membalas Anda.",
            errNetwork: "Gagal mengirim. Silakan coba lagi atau hubungi kami via WhatsApp.",
            errLink: "Tempel tautan lengkap yang diawali https://",
        },
    },
    thanks: {
        title: "Sudah kami terima. Terima kasih.",
        sub: "Kami akan membalas via WhatsApp dalam satu hari kerja. Mau menambahkan detail sekarang?",
        cta: "Lanjut di WhatsApp",
        back: "Kembali ke halaman utama",
    },
    checklist: {
        title: "12 kesalahan AI yang mahal — dan apa yang sebaiknya dilakukan",
        sub: "Checklist dua halaman dari tim yang menjalankan bisnisnya sendiri dengan AI. Baca dalam 5 menit sebelum Anda menandatangani kontrak IT berikutnya.",
        cta: "Kirim checklist ke WhatsApp saya",
        note: "Gratis. Tanpa spam. Satu pesan berisi PDF.",
        docTag: "Checklist · 2 halaman",
        docTitle: "12 kesalahan AI yang mahal",
        alt: "Sudah punya penawaran vendor?",
        altCta: "Minta penilaian gratis",
    },
};

export const consultingContent: Record<Lang, ConsultingContent> = { en, id };

export function getContent(lang: Lang): ConsultingContent {
    return consultingContent[lang] ?? consultingContent.en;
}
