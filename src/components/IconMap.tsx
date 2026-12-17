"use client";

import {
  Bot,
  Building2,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  HardHat,
  Headphones,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  MessageCircle,
  Palette,
  PenTool,
  Plug,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Target,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
  Zap,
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
  | "shield-check"
  | "sparkles"
  | "building"
  | "hard-hat"
  | "wrench"
  | "layout-dashboard"
  | "layout-template"
  | "bot"
  | "cpu"
  | "database"
  | "git-branch"
  | "plug"
  | "terminal";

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
    case "sparkles":
      return <Sparkles className={className} />;
    case "building":
      return <Building2 className={className} />;
    case "hard-hat":
      return <HardHat className={className} />;
    case "wrench":
      return <Wrench className={className} />;
    case "layout-dashboard":
      return <LayoutDashboard className={className} />;
    case "layout-template":
      return <LayoutTemplate className={className} />;
    case "bot":
      return <Bot className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "database":
      return <Database className={className} />;
    case "git-branch":
      return <GitBranch className={className} />;
    case "plug":
      return <Plug className={className} />;
    case "terminal":
      return <Terminal className={className} />;
  }
}
