import type { ActionResult, Scenario } from "@/types/scenario";

export type Grade = {
  scenarioId: string;
  actionId: string;
  result: ActionResult;
  detectedIds: string[];
  missedIds: string[];
  falsePositiveIds: string[];
  xp: number;
  signalRate: number;
};

const XP = {
  complete: 10,
  success: 40,
  missed: 5,
  failure: -15,
  signal: 15,
  missedSignal: -5,
  falsePositive: -10,
} as const;

export function gradeAttempt(
  scenario: Scenario,
  actionId: string,
  flaggedIds: string[],
): Grade {
  const action = scenario.actions.find((item) => item.id === actionId);
  if (!action) {
    throw new Error(`Acción desconocida: ${actionId}`);
  }

  const signalIds = new Set(scenario.signals.map((signal) => signal.id));
  const flagged = [...new Set(flaggedIds)];
  const detectedIds = scenario.signals
    .filter((signal) => flagged.includes(signal.id))
    .map((signal) => signal.id);
  const missedIds = scenario.signals
    .filter((signal) => !flagged.includes(signal.id))
    .map((signal) => signal.id);
  const falsePositiveIds = flagged.filter((id) => !signalIds.has(id));

  let xp: number = XP.complete;
  if (action.result === "success") xp += XP.success;
  if (action.result === "missed") xp += XP.missed;
  if (action.result === "failure") xp += XP.failure;
  xp += detectedIds.length * XP.signal;
  if (scenario.signals.length > 0) xp += missedIds.length * XP.missedSignal;
  xp += falsePositiveIds.length * XP.falsePositive;
  xp = Math.max(0, xp);

  const signalRate =
    scenario.signals.length === 0
      ? action.result === "success"
        ? 1
        : 0
      : detectedIds.length / scenario.signals.length;

  return {
    scenarioId: scenario.id,
    actionId,
    result: action.result,
    detectedIds,
    missedIds,
    falsePositiveIds,
    xp,
    signalRate,
  };
}

export function outcomeFor(scenario: Scenario, result: ActionResult) {
  if (result === "success") return scenario.outcomes.success;
  if (result === "missed" && scenario.outcomes.missed) return scenario.outcomes.missed;
  return scenario.outcomes.failure;
}
