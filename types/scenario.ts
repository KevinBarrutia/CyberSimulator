export type ScenarioCategory =
  | "phishing"
  | "clickfix"
  | "social"
  | "malware"
  | "mfa"
  | "quishing";

export type Difficulty = "easy" | "medium" | "hard";

export type ActionResult = "success" | "failure" | "missed";

export type FactTone = "neutral" | "bad" | "good";

export type Fact = {
  label: string;
  value: string;
  tone?: FactTone;
};

export type EmailBlock =
  | { type: "text"; text: string; inspectId?: string }
  | { type: "link"; id: string; label: string; href: string }
  | { type: "attachment"; id: string; name: string; meta: string };

export type EmailContent = {
  kind: "email";
  fromName: string;
  fromAddress: string;
  replyTo: string;
  to: string;
  subject: string;
  date: string;
  preview: string;
  blocks: EmailBlock[];
};

export type Inspectable = {
  id: string;
  label: string;
  anchor: "sender" | "subject" | "body" | "link" | "attachment";
  quote?: string;
  facts: Fact[];
  signalId?: string;
};

export type Signal = {
  id: string;
  criterion: string;
  label: string;
  explanation: string;
};

export type Outcome = {
  headline: string;
  summary: string;
  steps: string[];
};

export type Action = {
  id: string;
  label: string;
  type: "report" | "open" | "ignore" | "archive";
  result: ActionResult;
};

export type Scenario = {
  id: string;
  category: ScenarioCategory;
  difficulty: Difficulty;
  title: string;
  briefing: string;
  mailbox: string;
  content: EmailContent;
  inspectables: Inspectable[];
  signals: Signal[];
  actions: Action[];
  outcomes: {
    success: Outcome;
    failure: Outcome;
    missed?: Outcome;
  };
};
