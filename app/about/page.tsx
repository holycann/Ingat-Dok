import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Target, Eye, Heart, Users, Award, Lightbulb } from "lucide-react";
import { generateAboutPageMetadata } from "@/lib/seo";

export const metadata = generateAboutPageMetadata();

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Empati",
      description:
        "Kami memahami stress yang dialami ketika dokumen penting kedaluwarsa",
    },
    {
      icon: Lightbulb,
      title: "Inovasi",
      description:
        "Menggunakan teknologi AI terdepan untuk solusi yang cerdas dan efektif",
    },
    {
      icon: Users,
      title: "Komunitas",
      description:
        "Membangun ekosistem yang saling mendukung untuk kemudahan bersama",
    },
    {
      icon: Award,
      title: "Kualitas",
      description:
        "Berkomitmen memberikan layanan terbaik dengan standar tinggi",
    },
  ];

  const team = [
    {
      name: "Ahmad Rizki",
      role: "Founder & CEO",
      description:
        "Ex-Google engineer dengan passion untuk memecahkan masalah sehari-hari",
      avatar: "/indonesian-ceo-founder.png",
    },
    {
      name: "Sari Dewi",
      role: "Head of Product",
      description:
        "Product designer berpengalaman 8+ tahun di startup unicorn Indonesia",
      avatar: "/indonesian-woman-product-manager.png",
    },
    {
      name: "Budi Santoso",
      role: "Lead AI Engineer",
      description:
        "AI researcher dengan fokus pada OCR dan NLP untuk bahasa Indonesia",
      avatar: "/indonesian-ai-engineer.png",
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
              Tentang IngatDok
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Misi kami</span> sederhana:
              <br />
              Tidak ada lagi dokumen kedaluwarsa
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Berawal dari pengalaman pribadi yang menyakitkan, kami bertekad
              membantu jutaan orang Indonesia terhindar dari kerugian akibat
              kelalaian dokumen.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <Target className="w-8 h-8 text-primary" />
                    <h2 className="text-2xl md:text-3xl font-bold">
                      Misi Kami
                    </h2>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Menyelamatkan jutaan orang Indonesia dari stress dan
                    kerugian finansial akibat dokumen kedaluwarsa melalui
                    teknologi AI yang cerdas dan mudah digunakan.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <Eye className="w-8 h-8 text-primary" />
                    <h2 className="text-2xl md:text-3xl font-bold">
                      Visi Kami
                    </h2>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Menjadi asisten digital #1 untuk manajemen dokumen legal di
                    Indonesia, menciptakan masyarakat yang lebih terorganisir
                    dan bebas stress.
                  </p>
                </div>
              </div>

              <Card className="p-8 gradient-card backdrop-blur-sm border-primary/30">
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold">Cerita IngatDok</h3>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      Berawal dari pengalaman founder yang kehilangan deposit
                      apartemen senilai 50 juta rupiah karena kontrak sewa
                      terlewat diperpanjang hanya 2 hari.
                    </p>
                    <p>
                      Kejadian ini membuka mata bahwa calendar biasa tidak cukup
                      untuk dokumen legal yang memiliki konsekuensi besar.
                      Setiap dokumen punya tingkat urgensi dan risiko yang
                      berbeda.
                    </p>
                    <p>
                      Dari sinilah lahir IngatDok - solusi cerdas yang memahami
                      konteks dan prioritas setiap dokumen, memastikan tidak ada
                      yang terlewat lagi.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">
                Nilai-Nilai Kami
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Prinsip yang <span className="gradient-text">memandu</span>{" "}
                setiap langkah
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card
                    key={index}
                    className="p-6 gradient-card backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="p-3 rounded-lg bg-primary/20 flex-shrink-0">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">
                          {value.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-24 gradient-hero">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="gradient-text">Dampak</span> yang telah kami
                ciptakan
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                {
                  number: "10,000+",
                  label: "Pengguna Aktif",
                  sublabel: "dan terus bertambah",
                },
                {
                  number: "50,000+",
                  label: "Dokumen Dikelola",
                  sublabel: "dengan aman",
                },
                {
                  number: "Rp.2,5M+",
                  label: "Kerugian Dicegah",
                  sublabel: "dari denda & sanksi",
                },
                {
                  number: "98%",
                  label: "Tingkat Kepuasan",
                  sublabel: "pengguna",
                },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                    {stat.number}
                  </div>
                  <div className="font-medium text-foreground mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.sublabel}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
