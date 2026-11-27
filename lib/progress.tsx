"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { gradeAttempt, type Grade } from "@/lib/scenario-engine";
import { scenarios } from "@/lib/scenarios";
import type { ScenarioCategory } from "@/types/scenario";

const STORAGE_KEY = "cybersim-progress-v1";

export type StoredAttempt = Grade & { at: string };

type ProgressContextValue = {
  ready: boolean;
  attempts: StoredAttempt[];
  xp: number;
  record: (grade: Grade) => void;
  reset: () => void;
  bestFor: (scenarioId: string) => StoredAttempt | undefined;
  categoryStats: (category: ScenarioCategory) => {
    total: number;
    played: number;
    detected: number;
    signalRate: number;
  };
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

function bestAttempts(attempts: StoredAttempt[]) {
  const map = new Map<string, StoredAttempt>();
  for (const attempt of attempts) {
    const current = map.get(attempt.scenarioId);
    if (!current || attempt.xp > current.xp) map.set(attempt.scenarioId, attempt);
  }
  return map;
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [attempts, setAttempts] = useState<StoredAttempt[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { attempts?: StoredAttempt[] };
        if (Array.isArray(parsed.attempts)) setAttempts(parsed.attempts);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ attempts }));
  }, [attempts, ready]);

  const value = useMemo<ProgressContextValue>(() => {
    const best = bestAttempts(attempts);
    const xp = [...best.values()].reduce((sum, attempt) => sum + attempt.xp, 0);

    return {
      ready,
      attempts,
      xp,
      record: (grade) => {
        setAttempts((current) => [
          ...current,
          { ...grade, at: new Date().toISOString() },
        ]);
      },
      reset: () => setAttempts([]),
      bestFor: (scenarioId) => best.get(scenarioId),
      categoryStats: (category) => {
        const list = scenarios.filter((scenario) => scenario.category === category);
        const played = list.filter((scenario) => best.has(scenario.id));
        const detected = played.filter((scenario) => best.get(scenario.id)?.result === "success");
        const signalRate =
          played.length === 0
            ? 0
            : played.reduce((sum, scenario) => sum + (best.get(scenario.id)?.signalRate ?? 0), 0) /
              played.length;
        return {
          total: list.length,
          played: played.length,
          detected: detected.length,
          signalRate,
        };
      },
    };
  }, [attempts, ready]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress debe usarse dentro de ProgressProvider");
  return context;
}

export { gradeAttempt };
