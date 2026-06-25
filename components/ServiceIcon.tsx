"use client";

import {
  Activity,
  Award,
  Car,
  CircleDot,
  ClipboardCheck,
  Cpu,
  Disc,
  DollarSign,
  Gauge,
  Gem,
  Handshake,
  MapPin,
  Paintbrush,
  ShieldCheck,
  Snowflake,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Wrench,
  Disc,
  Activity,
  Cpu,
  Snowflake,
  CircleDot,
  Gauge,
  Paintbrush,
  Award,
  Users,
  DollarSign,
  ShieldCheck,
  Handshake,
  Gem,
  MapPin,
  ClipboardCheck,
  Car,
};

interface IconProps {
  name: string;
  className?: string;
}

export default function ServiceIcon({ name, className = "w-6 h-6" }: IconProps) {
  const Icon = iconMap[name] ?? Wrench;
  return <Icon className={className} aria-hidden="true" />;
}
