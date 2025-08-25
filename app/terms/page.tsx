import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Metadata } from "next";
import { generateTermsPageMetadata } from "@/lib/seo";

export const metadata: Metadata = generateTermsPageMetadata();

export default function TermsPage() {
  const sections = [
    {
      title: "Penerimaan Syarat",
      content: [
        "Dengan menggunakan layanan IngatDok, Anda menyetujui untuk terikat oleh syarat dan ketentuan ini",
        "Jika Anda tidak setuju dengan syarat ini, mohon untuk tidak menggunakan layanan kami",
        "Kami berhak mengubah syarat ini kapan saja dengan pemberitahuan yang wajar",
        "Penggunaan berkelanjutan setelah perubahan dianggap sebagai persetujuan terhadap syarat baru",
      ],
    },
    {
      title: "Layanan yang Disediakan",
      content: [
        "IngatDok menyediakan layanan manajemen dokumen dengan teknologi AI",
        "Kami membantu mengekstrak informasi penting dari dokumen legal Indonesia",
        "Layanan reminder otomatis untuk mencegah dokumen kedaluwarsa",
        "Penyimpanan aman dokumen digital dengan enkripsi tingkat tinggi",
        "Dukungan pelanggan untuk membantu penggunaan aplikasi",
      ],
    },
    {
      title: "Kewajiban Pengguna",
      content: [
        "Memberikan informasi yang akurat dan terkini saat mendaftar",
        "Menjaga kerahasiaan akun dan password Anda",
        "Tidak menggunakan layanan untuk tujuan ilegal atau melanggar hukum",
        "Tidak mengunggah dokumen palsu atau menyesatkan",
        "Menghormati hak kekayaan intelektual dan privasi pihak lain",
        "Melaporkan bug atau masalah keamanan yang ditemukan",
      ],
    },
    {
      title: "Pembatasan Tanggung Jawab",
      content: [
        "IngatDok tidak bertanggung jawab atas kerugian akibat keterlambatan reminder",
        "Akurasi ekstraksi data AI tidak dijamin 100%, pengguna harus melakukan verifikasi",
        "Kami tidak bertanggung jawab atas kerusakan perangkat atau kehilangan data",
        "Layanan dapat mengalami gangguan karena pemeliharaan atau masalah teknis",
        "Tanggung jawab kami terbatas pada nilai langganan yang telah dibayarkan",
      ],
    },
    {
      title: "Kekayaan Intelektual",
      content: [
        "Semua teknologi, algoritma, dan desain IngatDok adalah milik kami",
        "Pengguna tidak diperkenankan menyalin, memodifikasi, atau mendistribusikan aplikasi",
        "Logo, merek dagang, dan konten IngatDok dilindungi hak cipta",
        "Pengguna memiliki hak atas dokumen yang mereka unggah",
        "Kami tidak mengklaim kepemilikan atas dokumen pengguna",
      ],
    },
    {
      title: "Pembayaran dan Langganan",
      content: [
        "Paket gratis tersedia dengan batasan fitur dan jumlah dokumen",
        "Paket premium memerlukan pembayaran bulanan atau tahunan",
        "Pembayaran dilakukan melalui gateway pembayaran yang aman",
        "Pengembalian dana dapat dilakukan dalam 7 hari setelah pembayaran",
        "Langganan akan diperpanjang otomatis kecuali dibatalkan",
      ],
    },
    {
      title: "Penghentian Layanan",
      content: [
        "Anda dapat menghentikan penggunaan layanan kapan saja",
        "Kami berhak menghentikan akun yang melanggar syarat dan ketentuan",
        "Data akan dihapus permanen 30 hari setelah penghentian akun",
        "Backup data dapat diunduh sebelum penghentian akun",
        "Pembayaran yang sudah dilakukan tidak dapat dikembalikan setelah penghentian",
      ],
    },
    {
      title: "Hukum yang Berlaku",
      content: [
        "Syarat dan ketentuan ini tunduk pada hukum Republik Indonesia",
        "Setiap sengketa akan diselesaikan melalui pengadilan Jakarta Pusat",
        "Jika ada bagian yang tidak berlaku, bagian lainnya tetap berlaku",
        "Syarat ini merupakan kesepakatan lengkap antara pengguna dan IngatDok",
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
              Syarat & Ketentuan
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Syarat penggunaan</span> IngatDok
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Mohon baca dengan seksama syarat dan ketentuan penggunaan layanan
              IngatDok sebelum mulai menggunakan aplikasi kami.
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
                    {index + 1}. {section.title}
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
                Pertanyaan tentang Syarat & Ketentuan?
              </h2>
              <p className="text-muted-foreground mb-6">
                Jika Anda memiliki pertanyaan tentang syarat dan ketentuan ini,
                silakan hubungi tim legal kami.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>Email: <a href="mailto:ingatdok@kawasan.digital" className="hover:underline text-primary">ingatdok@kawasan.digital</a></div>
                <div>WhatsApp: <a href="https://wa.me/6289678449941" className="hover:underline text-primary">+62 896-7844-9941</a></div>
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
