import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { generatePrivacyPageMetadata } from "@/lib/seo";

export const metadata = generatePrivacyPageMetadata();

export default function PrivacyPage() {
  const sections = [
    {
      title: "Informasi yang Kami Kumpulkan",
      content: [
        "Informasi pribadi yang Anda berikan saat mendaftar (nama, email, nomor telepon)",
        "Dokumen yang Anda upload untuk diproses oleh sistem AI kami",
        "Data penggunaan aplikasi untuk meningkatkan layanan",
        "Informasi teknis seperti alamat IP, jenis browser, dan perangkat yang digunakan",
      ],
    },
    {
      title: "Bagaimana Kami Menggunakan Informasi",
      content: [
        "Memproses dokumen Anda menggunakan teknologi OCR dan AI",
        "Mengirimkan reminder dan notifikasi sesuai jadwal yang telah ditentukan",
        "Meningkatkan akurasi dan kualitas layanan AI kami",
        "Memberikan dukungan pelanggan dan mengatasi masalah teknis",
        "Mengirimkan update produk dan informasi penting lainnya",
      ],
    },
    {
      title: "Keamanan Data",
      content: [
        "Semua data dienkripsi menggunakan standar industri (AES-256)",
        "Dokumen disimpan di server yang aman dengan akses terbatas",
        "Kami tidak pernah membagikan data pribadi Anda kepada pihak ketiga",
        "Backup data dilakukan secara rutin dengan enkripsi penuh",
        "Tim kami menjalani pelatihan keamanan data secara berkala",
      ],
    },
    {
      title: "Hak Pengguna",
      content: [
        "Anda berhak mengakses semua data pribadi yang kami simpan",
        "Anda dapat meminta koreksi data yang tidak akurat",
        "Anda berhak menghapus akun dan semua data terkait kapan saja",
        "Anda dapat mengunduh salinan semua data pribadi Anda",
        "Anda berhak membatasi pemrosesan data dalam kondisi tertentu",
      ],
    },
    {
      title: "Cookies dan Teknologi Pelacakan",
      content: [
        "Kami menggunakan cookies untuk meningkatkan pengalaman pengguna",
        "Cookies membantu kami mengingat preferensi dan pengaturan Anda",
        "Anda dapat mengatur browser untuk menolak cookies, namun beberapa fitur mungkin tidak berfungsi optimal",
        "Kami tidak menggunakan cookies untuk iklan atau pelacakan lintas situs",
      ],
    },
    {
      title: "Penyimpanan dan Retensi Data",
      content: [
        "Data pribadi disimpan selama akun Anda aktif",
        "Dokumen yang dihapus akan dihilangkan permanen dari sistem kami dalam 30 hari",
        "Data backup akan dihapus sesuai dengan jadwal retensi yang telah ditetapkan",
        "Kami akan menghapus semua data jika Anda menutup akun",
      ],
    },
    {
      title: "Perubahan Kebijakan",
      content: [
        "Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu",
        "Perubahan signifikan akan dikomunikasikan melalui email atau notifikasi dalam aplikasi",
        "Versi terbaru selalu tersedia di halaman ini dengan tanggal pembaruan",
        "Penggunaan berkelanjutan setelah perubahan dianggap sebagai persetujuan",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 gradient-hero">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <Badge variant="secondary" className="mb-6">
              Kebijakan Privasi
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Privasi Anda</span> adalah
              prioritas kami
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Kami berkomitmen melindungi data pribadi dan dokumen Anda dengan
              standar keamanan tertinggi.
            </p>
            <div className="mt-8 text-sm text-muted-foreground">
              Terakhir diperbarui: 25 Agustus 2025
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="space-y-12">
              {sections.map((section, index) => (
                <Card
                  key={index}
                  className="p-8 gradient-card backdrop-blur-sm border-border/50"
                >
                  <h2 className="text-2xl font-bold mb-6 gradient-text">
                    {section.title}
                  </h2>
                  <ul className="space-y-4">
                    {section.content.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start space-x-3"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                        <span className="text-muted-foreground leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>

            {/* Contact Section */}
            <Card className="mt-16 p-8 gradient-card backdrop-blur-sm border-primary/30 text-center">
              <h2 className="text-2xl font-bold mb-4">
                Pertanyaan tentang Privasi?
              </h2>
              <p className="text-muted-foreground mb-6">
                Jika Anda memiliki pertanyaan atau kekhawatiran tentang
                kebijakan privasi ini, jangan ragu untuk menghubungi tim kami.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  Email:{" "}
                  <a
                    href="mailto:ingatdok@kawasan.digital"
                    className="hover:underline text-primary"
                  >
                    ingatdok@kawasan.digital
                  </a>
                </div>
                <div>
                  WhatsApp:{" "}
                  <a
                    href="https://wa.me/6289678449941"
                    className="hover:underline text-primary"
                  >
                    +62 896-7844-9941
                  </a>
                </div>
                <div>Alamat: Kab. Bekasi, Jawa Barat, Indonesia</div>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
