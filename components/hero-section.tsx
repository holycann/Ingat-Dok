"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Bot, FileCheck, Bell } from "lucide-react";
import { DocumentWidget } from "./document-widget";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center gradient-hero overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[40rem] w-[40rem] rounded-full bg-primary/20 blur-3xl animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="animate-fade-in-up">
            <Badge
              variant="secondary"
              className="px-4 py-2 text-sm font-medium bg-card/50 backdrop-blur-sm border border-primary/20"
            >
              <Bot className="w-4 h-4 mr-2" />
              AI-Powered Document Recognition
            </Badge>
          </div>

          {/* Headline */}
          <div
            className="space-y-4 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="gradient-text">Pakai IngatDok,</span>
              <br />
              <span className="text-foreground">dokumen aman,</span>
              <br />
              <span className="text-primary">hidup tenang</span>
            </h1>
          </div>

          {/* Subtitle */}
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Asisten digital yang memastikan dokumen Anda tidak pernah
              kedaluwarsa lagi – dengan reminder otomatis dan AI yang membaca
              detail penting dari setiap arsip.
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            <Button
              size="lg"
              className="gradient-button hover:scale-105 transition-all duration-300 text-lg px-8 py-4 cursor-pointer"
              onClick={() => {
                window.location.href =
                  "https://sso.kawasan.digital/?redirect=https://app.ingatdok.com";
              }}
            >
              Mulai Sekarang
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            {/* <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-4 border-primary/30 hover:border-primary hover:bg-primary/10 bg-transparent"
            >
              Pelajari Lebih Lanjut
            </Button> */}
          </div>

          {/* Interactive Widgets */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 animate-fade-in-up"
            style={{ animationDelay: "0.8s" }}
          >
            <DocumentWidget
              type="SIM"
              expiryDays={30}
              status="warning"
              className="animate-float"
            />
            <DocumentWidget
              type="STNK"
              expiryDays={7}
              status="critical"
              className="animate-float"
              style={{ animationDelay: "1s" }}
            />
            <DocumentWidget
              type="Passport"
              expiryDays={90}
              status="safe"
              className="animate-float"
              style={{ animationDelay: "2s" }}
            />
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <FileCheck className="w-8 h-8 text-primary animate-float" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20">
        <Bell
          className="w-6 h-6 text-accent animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>
    </section>
  );
}
