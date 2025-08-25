"use client"

import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FaqSection() {
  const faqs = [
    {
      question: "Dokumen apa saja yang didukung IngatDok?",
      answer:
        "IngatDok mendukung semua dokumen legal Indonesia seperti SIM, STNK, KTP, Passport, Polis Asuransi, Kontrak Sewa, BPJS, dan dokumen penting lainnya yang memiliki tanggal kedaluwarsa.",
    },
    {
      question: "Bagaimana AI IngatDok membaca dokumen saya?",
      answer:
        "IngatDok menggunakan teknologi OCR (Optical Character Recognition) dan NLP (Natural Language Processing) yang dilatih khusus untuk memahami format dokumen Indonesia. AI kami dapat mengenali tanggal, nomor dokumen, dan informasi penting lainnya dengan akurasi tinggi.",
    },
    {
      question: "Apakah data dokumen saya aman?",
      answer:
        "Keamanan data adalah prioritas utama kami. Semua dokumen dienkripsi end-to-end, disimpan di server yang aman, dan tidak pernah dibagikan kepada pihak ketiga. Kami mematuhi standar keamanan internasional dan regulasi perlindungan data.",
    },
    {
      question: "Kapan saya akan mendapat reminder?",
      answer:
        "IngatDok mengirim reminder bertingkat: 30 hari, 7 hari, dan 1 hari sebelum dokumen kedaluwarsa. Untuk dokumen kritis seperti SIM dan STNK, kami juga mengirim reminder tambahan. Anda dapat menyesuaikan jadwal reminder sesuai kebutuhan.",
    },
    {
      question: "Bisakah saya menggunakan IngatDok untuk keluarga?",
      answer:
        "Ya! IngatDok mendukung manajemen dokumen untuk seluruh keluarga. Anda dapat menambahkan dokumen anggota keluarga dan mengatur siapa yang menerima reminder untuk setiap dokumen.",
    },
    {
      question: "Bagaimana jika AI salah membaca tanggal dokumen?",
      answer:
        "Meskipun AI kami memiliki akurasi tinggi, Anda selalu dapat mengedit informasi yang telah diekstrak. Sistem kami juga terus belajar dari koreksi pengguna untuk meningkatkan akurasi di masa depan.",
    },
    {
      question: "Apakah IngatDok gratis?",
      answer:
        "IngatDok menawarkan paket gratis untuk hingga 5 dokumen. Untuk kebutuhan yang lebih besar, tersedia paket premium dengan fitur tambahan seperti backup otomatis, reminder unlimited, dan dukungan prioritas.",
    },
    {
      question: "Bagaimana cara memulai menggunakan IngatDok?",
      answer:
        "Sangat mudah! Cukup daftar akun, upload foto atau scan dokumen Anda, dan biarkan AI kami mengekstrak informasi penting. Dalam hitungan menit, sistem reminder otomatis sudah aktif untuk semua dokumen Anda.",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Pertanyaan Umum
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Pertanyaan</span> yang Sering Ditanyakan
          </h2>
          <p className="text-muted-foreground text-lg">Temukan jawaban untuk pertanyaan umum tentang IngatDok</p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-border/50 rounded-lg px-6 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors duration-200"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6">
                <span className="font-semibold text-foreground pr-4">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Masih ada pertanyaan lain?</p>
          <a
            href="mailto:ingatdok@kawasan.digital"
            className="text-primary hover:text-accent transition-colors duration-200 font-medium cursor-pointer hover:opacity-70 hover:translate-x-1 transition-all"
          >
            Hubungi tim support kami →
          </a>
        </div>
      </div>
    </section>
  )
}
