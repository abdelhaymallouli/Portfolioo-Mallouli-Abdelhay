import {
  Blocks, Boxes, Cable, FileCode, Hexagon, Layers, ListFilter,
  RefreshCw, ShieldCheck, TestTubes,
} from "lucide-react";
import { SiJetpackcompose, SiSymfony } from "@/lib/icons";
import { TECH, type TechMeta } from "@/lib/tech-icons";

// Keep skill-only marks out of the client-side project and Journey bundles.
export const SKILLS = {
  ...TECH,
  symfony: { label: "Symfony", Icon: SiSymfony, brand: "#000000" },
  compose: { label: "Jetpack Compose", Icon: SiJetpackcompose, brand: "#4285f4" },
  linq: { label: "LINQ", Icon: ListFilter, brand: "#512bd4" },
  rest: { label: "REST APIs", Icon: Cable, brand: "#087f8c" },
  mvvm: { label: "MVVM", Icon: Layers, brand: "#7045ac" },
  cleanCode: { label: "Clean Code", Icon: FileCode, brand: "#087f8c" },
  solid: { label: "SOLID", Icon: ShieldCheck, brand: "#176e62" },
  patterns: { label: "Design Patterns", Icon: Blocks, brand: "#734cb3" },
  xunit: { label: "xUnit", Icon: TestTubes, brand: "#512bd4" },
  tdd: { label: "TDD", Icon: RefreshCw, brand: "#176e62" },
  ddd: { label: "DDD", Icon: Boxes, brand: "#1467a1" },
  hexagonal: { label: "Hexagonal Architecture", Icon: Hexagon, brand: "#734cb3" },
} satisfies Record<string, TechMeta>;

export interface SkillGroup {
  id: "desktop" | "backend" | "frontend" | "mobile" | "practice";
  items: (keyof typeof SKILLS)[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  { id: "desktop", items: ["csharp", "dotnet", "wpf", "linq"] },
  { id: "backend", items: ["php", "laravel", "symfony", "go", "mysql", "rest"] },
  { id: "frontend", items: ["react", "nextjs", "vue", "typescript"] },
  { id: "mobile", items: ["kotlin", "compose", "mvvm"] },
  {
    id: "practice",
    items: ["cleanCode", "solid", "patterns", "xunit", "tdd", "ddd", "hexagonal"],
  },
];
