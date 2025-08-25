"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Plane, Home, Brain, Bell, Shield, Upload, Scan, Calendar } from "lucide-react"

export function FeaturesSection() {
  const problems = [
    {
      icon: DollarSign,
      title: "Denda & Sanksi",
      description: "SIM atau STNK kedaluwarsa bisa kena tilang jutaan rupiah",
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      icon: Plane,
      title: "Perjalanan Terganggu",
      description: "Passport expire mendadak? Tiket pesawat hangus!",
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      icon: Home,
      title: "Kontrak Terlewat",
      description: "Sewa rumah tidak diperpanjang, deposit melayang",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
  ]

  const solutions = [
    {
      icon: Brain,
      title: "AI membaca tanggal expire otomatis",
      description: "OCR canggih yang memahami format dokumen Indonesia",
    },
    {
      icon: Bell,
      title: "Notifikasi bertingkat (30-7-1 hari)",
      description: "Reminder cerdas sesuai tingkat urgensi dokumen",
    },
    {
      icon: Shield,
      title: "Khusus dokumen legal Indonesia",
      description: "Dioptimalkan untuk SIM, STNK, KTP, dan dokumen lokal",
    },
  ]

  const steps = [
    {
      step: "01",
      icon: Upload,
      title: "Upload Foto/Scan",
      description: "Foto dokumen dengan HP, atau upload scan PDF",
    },
    {
      step: "02",
      icon: Scan,
      title: "AI Extract Data",
      description: "OCR + NLP membaca nomor, nama, tanggal expire",
    },
    {
      step: "03",
      icon: Calendar,
      title: "Smart Reminder",
      description: "Notifikasi otomatis sesuai prioritas dokumen",
    },
  ]

  return (
    <div className="py-8 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Problems Section */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Mengapa Dokumen Legal Berbeda?
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Risiko Tinggi,</span> Konsekuensi Nyata
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Dokumen legal bukan sekadar kertas biasa - kelalaian kecil bisa berakibat besar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <Card
                key={index}
                className="p-6 gradient-card backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`p-3 rounded-lg ${problem.bgColor} w-fit mb-4`}>
                  <Icon className={`w-6 h-6 ${problem.color}`} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{problem.title}</h3>
                <p className="text-muted-foreground">{problem.description}</p>
              </Card>
            )
          })}
        </div>

        {/* Solutions Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-8">
            <div>
              <Badge variant="default" className="mb-4 bg-primary/20 text-primary border-primary/30">
                Solusi IngatDok
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Bukan sekadar <span className="gradient-text">reminder biasa</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Kami paham setiap dokumen punya tingkat urgensi berbeda dan konsekuensi yang unik.
              </p>
            </div>

            <div className="space-y-6">
              {solutions.map((solution, index) => {
                const Icon = solution.icon
                return (
                  <div
                    key={index}
                    className="flex items-start space-x-4 animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{solution.title}</h3>
                      <p className="text-muted-foreground text-sm">{solution.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
            <Card className="relative p-8 gradient-card backdrop-blur-sm border-primary/30">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                  <Brain className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">AI Processing</h3>
                <div className="space-y-2">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: "87%" }} />
                  </div>
                  <p className="text-sm text-muted-foreground">Confidence: 87%</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* AI Process Section */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            AI yang Bekerja untuk Anda
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Upload → AI Baca → Reminder Otomatis</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Proses yang sederhana namun didukung teknologi canggih
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Card
                key={index}
                className="p-8 gradient-card backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 hover:scale-105 relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="absolute -top-4 left-8">
                  <Badge className="bg-primary text-primary-foreground font-bold px-3 py-1">{step.step}</Badge>
                </div>

                <div className="pt-4 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2">
                    <div className="w-8 h-0.5 bg-primary/30" />
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
