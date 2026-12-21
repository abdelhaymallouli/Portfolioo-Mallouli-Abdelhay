import type { TechKey } from "@/lib/tech-icons";

export interface SkillGroup {
  id: "desktop" | "backend" | "frontend" | "mobile" | "practice";
  tools: TechKey[];
  concepts: string[];
  learning?: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  { id: "desktop", tools: ["csharp", "dotnet"], concepts: ["LINQ"], learning: ["WPF"] },
  { id: "backend", tools: ["php", "laravel", "go", "mysql"], concepts: ["Symfony", "REST APIs"] },
  { id: "frontend", tools: ["react", "nextjs", "vue", "typescript"], concepts: [] },
  { id: "mobile", tools: ["kotlin"], concepts: ["Jetpack Compose", "MVVM"] },
  {
    id: "practice",
    tools: [],
    concepts: ["Clean Code", "SOLID", "Design Patterns", "xUnit"],
    learning: ["TDD", "DDD"],
  },
];
