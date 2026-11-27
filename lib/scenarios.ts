import phishing001 from "@/data/scenarios/phishing-001.json";
import phishing002 from "@/data/scenarios/phishing-002.json";
import phishing003 from "@/data/scenarios/phishing-003.json";
import phishing004 from "@/data/scenarios/phishing-004.json";
import phishing005 from "@/data/scenarios/phishing-005.json";
import type { Scenario, ScenarioCategory } from "@/types/scenario";

export const scenarios = [
  phishing001,
  phishing002,
  phishing003,
  phishing004,
  phishing005,
] as Scenario[];

export function getScenario(id: string) {
  return scenarios.find((scenario) => scenario.id === id);
}

export function scenariosByCategory(category: ScenarioCategory) {
  return scenarios.filter((scenario) => scenario.category === category);
}

export const MODULES: {
  category: ScenarioCategory;
  title: string;
  phase: string;
  summary: string;
  available: boolean;
}[] = [
  {
    category: "phishing",
    title: "Phishing",
    phase: "MVP 1",
    summary: "Correos de banco, paquetería, nómina y un aviso interno real.",
    available: true,
  },
  {
    category: "clickfix",
    title: "ClickFix",
    phase: "MVP 2",
    summary: "Pantallas que piden pegar un comando. En CyberSim solo se representa el resultado.",
    available: false,
  },
  {
    category: "mfa",
    title: "Contraseñas y MFA",
    phase: "MVP 2",
    summary: "Avisos de caducidad, códigos y páginas de acceso.",
    available: false,
  },
  {
    category: "quishing",
    title: "Smishing y Quishing",
    phase: "MVP 2",
    summary: "SMS y códigos QR que imitan a un servicio.",
    available: false,
  },
  {
    category: "social",
    title: "Ingeniería social",
    phase: "MVP 2",
    summary: "Llamadas y chats que piden un favor fuera de proceso.",
    available: false,
  },
  {
    category: "malware",
    title: "Archivos",
    phase: "MVP 3",
    summary: "Adjuntos y descargas. Nada se ejecuta: solo ves qué habría pasado.",
    available: false,
  },
];
