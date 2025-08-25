"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Smartphone, Shield, Zap } from "lucide-react";

export function CtaSection() {
  const features = [
    {
      icon: Smartphone,
      text: "Mudah digunakan",
    },
    {
      icon: Shield,
      text: "Data aman terjamin",
    },
    {
      icon: Zap,
      text: "Setup dalam 2 menit",
    },
  ];

  return (
    <section className="py-24 gradient-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="h-[30rem] w-[30rem] rounded-full bg-primary/20 blur-3xl animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <Card className="p-8 md:p-12 gradient-card backdrop-blur-sm border-primary/30 text-center">
          <div className="space-y-8">
            {/* Headline */}
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                Siap untuk <span className="gradient-text">hidup tenang</span>
                <br />
                tanpa khawatir dokumen?
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Bergabung dengan ribuan pengguna yang sudah merasakan ketenangan
                pikiran dengan IngatDok. Mulai gratis hari ini!
              </p>
            </div>

            {/* Features */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center space-x-2 text-muted-foreground"
                  >
                    <Icon className="w-4 h-4 text-primary" />
                    <span>{feature.text}</span>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="gradient-button hover:scale-105 transition-all duration-300 text-lg px-8 py-4 cursor-pointer"
                onClick={() => {
                  window.location.href =
                    "https://sso.kawasan.digital/?redirect=https://app.ingatdok.com";
                }}
              >
                Mulai Gratis Sekarang
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              {/* <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 border-primary/30 hover:border-primary hover:bg-primary/10 bg-transparent"
              >
                Lihat Demo
              </Button> */}
            </div>

            {/* Trust Indicators */}
            <div className="pt-8 border-t border-border/30">
              <p className="text-sm text-muted-foreground mb-4">
                Dipercaya oleh 10,000+ pengguna di seluruh Indonesia
              </p>
              <div className="flex items-center justify-center space-x-8 opacity-60">
                <div className="text-xs font-medium">🔒 SSL Encrypted</div>
                <div className="text-xs font-medium">🇮🇩 Made in Indonesia</div>
                <div className="text-xs font-medium">⚡ 99.9% Uptime</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
