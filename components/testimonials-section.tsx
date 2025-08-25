"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Budi Santoso",
      role: "Pengusaha",
      location: "Jakarta",
      avatar: "/professional-indonesian-man.png",
      rating: 5,
      text: "IngatDok benar-benar menyelamatkan saya! SIM saya hampir kedaluwarsa dan saya tidak sadar. Berkat reminder dari IngatDok, saya bisa perpanjang tepat waktu dan terhindar dari tilang.",
    },
    {
      name: "Sari Dewi",
      role: "Ibu Rumah Tangga",
      location: "Surabaya",
      avatar: "/indonesian-woman-mother.png",
      rating: 5,
      text: "Sebagai ibu yang mengurus dokumen keluarga, IngatDok sangat membantu. Sekarang saya tidak perlu khawatir lupa perpanjang STNK atau dokumen penting lainnya.",
    },
    {
      name: "Ahmad Rizki",
      role: "Karyawan Swasta",
      location: "Bandung",
      avatar: "/young-indonesian-professional-man.png",
      rating: 5,
      text: "AI-nya akurat banget dalam membaca dokumen. Cukup foto pakai HP, langsung terbaca semua detail penting. Praktis dan efisien!",
    },
    {
      name: "Maya Putri",
      role: "Freelancer",
      location: "Yogyakarta",
      avatar: "/indonesian-woman-freelancer.png",
      rating: 5,
      text: "Sebagai freelancer yang sering traveling, IngatDok membantu saya track passport dan dokumen perjalanan. Tidak pernah lagi ketinggalan perpanjang dokumen.",
    },
    {
      name: "Doni Pratama",
      role: "Mahasiswa",
      location: "Medan",
      avatar: "/indonesian-student-young-man.png",
      rating: 5,
      text: "Gratis untuk 5 dokumen, perfect untuk mahasiswa seperti saya. Interface-nya user-friendly dan reminder-nya tepat waktu.",
    },
    {
      name: "Linda Sari",
      role: "Pegawai Negeri",
      location: "Makassar",
      avatar: "/indonesian-government-worker-woman.png",
      rating: 5,
      text: "Fitur untuk keluarga sangat berguna. Saya bisa manage dokumen suami dan anak-anak dalam satu aplikasi. Sangat terorganisir!",
    },
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Testimoni Pengguna
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Apa kata <span className="gradient-text">pengguna IngatDok</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ribuan pengguna telah merasakan manfaat IngatDok dalam mengelola dokumen penting mereka
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 gradient-card backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-4">
                {/* Quote Icon */}
                <div className="flex justify-between items-start">
                  <Quote className="w-8 h-8 text-primary/30" />
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground leading-relaxed">"{testimonial.text}"</p>

                {/* User Info */}
                <div className="flex items-center space-x-3 pt-4 border-t border-border/50">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border/50">
          {[
            { number: "10,000+", label: "Pengguna Aktif" },
            { number: "50,000+", label: "Dokumen Dikelola" },
            { number: "98%", label: "Akurasi AI" },
            { number: "4.9/5", label: "Rating Pengguna" },
          ].map((stat, index) => (
            <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">{stat.number}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
