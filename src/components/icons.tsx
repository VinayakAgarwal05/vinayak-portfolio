import { Code2, Gamepad2, Sigma, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Role } from "@/data/portfolio";

export const roleIcons: Record<Role["icon"], LucideIcon> = {
  code: Code2,
  gamepad: Gamepad2,
  math: Sigma,
  sparkles: Sparkles,
};
