import {
  Award,
  BarChart3,
  Cog,
  Compass,
  Eye,
  Flag,
  Handshake,
  Landmark,
  Lightbulb,
  Mountain,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Umbrella,
  Users,
  type LucideProps,
} from "lucide-react";
import type { IconKey } from "@/data/abhigyanData";

const ICON_COMPONENTS: Record<IconKey, React.ComponentType<LucideProps>> = {
  target: Target,
  lightbulb: Lightbulb,
  cog: Cog,
  users: Users,
  trendingUp: TrendingUp,
  eye: Eye,
  shield: ShieldCheck,
  landmark: Landmark,
  umbrella: Umbrella,
  flag: Flag,
  mountain: Mountain,
  search: Search,
  compass: Compass,
  play: Play,
  barChart: BarChart3,
  heartHandshake: Handshake,
  award: Award,
  sparkles: Sparkles,
};

interface IconMapProps extends LucideProps {
  name: IconKey;
}

export function IconMap({ name, ...props }: IconMapProps) {
  const Component = ICON_COMPONENTS[name];
  return <Component aria-hidden="true" {...props} />;
}
