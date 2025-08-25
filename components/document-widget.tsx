"use client";

import React, { useMemo } from "react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface DocumentWidgetProps {
  type: string;
  expiryDays: number;
  status: "safe" | "warning" | "critical";
  className?: string;
  style?: React.CSSProperties;
}

const DocumentWidget: React.FC<DocumentWidgetProps> = React.memo(({
  type,
  expiryDays,
  status,
  className,
  style,
}) => {
  const config = useMemo(() => {
    switch (status) {
      case "safe":
        return {
          icon: CheckCircle,
          color: "text-primary",
          bgColor: "bg-primary/10",
          borderColor: "border-primary/30",
          badge: "Aman",
          badgeVariant: "default" as const,
        };
      case "warning":
        return {
          icon: Clock,
          color: "text-yellow-500",
          bgColor: "bg-yellow-500/10",
          borderColor: "border-yellow-500/30",
          badge: "Perhatian",
          badgeVariant: "secondary" as const,
        };
      case "critical":
        return {
          icon: AlertTriangle,
          color: "text-destructive",
          bgColor: "bg-destructive/10",
          borderColor: "border-destructive/30",
          badge: "Kritis",
          badgeVariant: "destructive" as const,
        };
    }
  }, [status]);

  const Icon = config.icon;

  return (
    <Card
      className={cn(
        "p-6 gradient-card backdrop-blur-sm border transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer group",
        config.borderColor,
        className
      )}
      style={style}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className={cn("p-2 rounded-lg", config.bgColor)}>
            <FileText className={cn("w-6 h-6", config.color)} />
          </div>
          <h3 className="font-semibold text-lg text-foreground">{type}</h3>
        </div>
        <Badge variant={config.badgeVariant} className="text-xs">
          {config.badge}
        </Badge>
      </div>

      <div className="flex items-center space-x-2">
        <Icon className={cn("w-4 h-4", config.color)} />
        <span className="text-sm text-muted-foreground">
          {expiryDays > 0 ? `${expiryDays} hari lagi` : "Kedaluwarsa"}
        </span>
      </div>

      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full transition-all duration-1000 rounded-full",
            status === "safe"
              ? "bg-primary"
              : status === "warning"
              ? "bg-yellow-500"
              : "bg-destructive"
          )}
          style={{
            width:
              status === "safe" ? "80%" : status === "warning" ? "40%" : "10%",
          }}
        />
      </div>
    </Card>
  );
});

DocumentWidget.displayName = 'DocumentWidget';

export { DocumentWidget };
