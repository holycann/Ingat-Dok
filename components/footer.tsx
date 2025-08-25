import Link from "next/link"
import { FileText, Sparkles, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const footerSections = [
    {
      title: "Halaman",
      links: [
        { label: "Home", href: "/" },
        { label: "Tentang", href: "/about" },
        { label: "Privasi", href: "/privacy" },
        { label: "Syarat", href: "/terms" },
      ],
    },
    {
      title: "Dokumen yang Didukung",
      links: [
        { label: "SIM & STNK", href: "#" },
        { label: "KTP & Passport", href: "#" },
        { label: "Kontrak Sewa", href: "#" },
        { label: "Polis Asuransi", href: "#" },
      ],
    },
    {
      title: "Teknologi",
      links: [
        { label: "AI-Powered OCR", href: "#" },
        { label: "Natural Language Processing", href: "#" },
        { label: "Smart Notifications", href: "#" },
        { label: "Secure Storage", href: "#" },
      ],
    },
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <FileText className="h-8 w-8 text-primary" />
                <Sparkles className="h-4 w-4 text-accent absolute -top-1 -right-1" />
              </div>
              <span className="text-xl font-bold gradient-text">IngatDok</span>
            </div>

            <p className="text-muted-foreground leading-relaxed max-w-md">
              Asisten digital yang memastikan dokumen Anda tidak pernah kedaluwarsa lagi – dengan reminder otomatis dan
              AI yang membaca detail penting dari setiap arsip.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:ingatdok@kawasan.digital" className="hover:text-primary transition-colors">ingatdok@kawasan.digital</a>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <a href="https://wa.me/6289678449941" className="hover:text-primary transition-colors">+62 896-7844-9941</a>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Kab. Bekasi, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h3 className="font-semibold text-foreground">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="py-8 border-t border-border flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">© 2025 IngatDok. All rights reserved.</div>

          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <span>🇮🇩</span>
              <span>Made in Indonesia</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
