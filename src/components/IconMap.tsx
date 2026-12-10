"use client";

import {
  Globe,
  Palette,
  Zap,
  Layers,
  Smartphone,
  TrendingUp,
  Code2,
  PenTool,
  Star,
  Users,
  Search,
  Target,
  Rocket,
  Headphones,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

export type IconName =
  | "globe"
  | "palette"
  | "zap"
  | "layers"
  | "smartphone"
  | "trending-up"
  | "code-2"
  | "pen-tool"
  | "star"
  | "users"
  | "search"
  | "target"
  | "rocket"
  | "headphones"
  | "message-circle"
  | "shield-check";

export function IconByName({
  name,
  className = "w-5 h-5",
}: {
  name: IconName;
  className?: string;
}) {
  switch (name) {
    case "globe":
      return <Globe className={className} />;
    case "palette":
      return <Palette className={className} />;
    case "zap":
      return <Zap className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "smartphone":
      return <Smartphone className={className} />;
    case "trending-up":
      return <TrendingUp className={className} />;
    case "code-2":
      return <Code2 className={className} />;
    case "pen-tool":
      return <PenTool className={className} />;
    case "star":
      return <Star className={className} />;
    case "users":
      return <Users className={className} />;
    case "search":
      return <Search className={className} />;
    case "target":
      return <Target className={className} />;
    case "rocket":
      return <Rocket className={className} />;
    case "headphones":
      return <Headphones className={className} />;
    case "message-circle":
      return <MessageCircle className={className} />;
    case "shield-check":
      return <ShieldCheck className={className} />;
  }
}
