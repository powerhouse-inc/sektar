import { createFileRoute } from "@tanstack/react-router";
import { AssistantSettings } from "../../-shared/assistant-settings.js";

// Settings › Assistant, the first tab of the Automation group: the key, what
// the assistant may do without asking, the accounts it can see and the
// backfills still running (design system: Settings).
export const Route = createFileRoute("/_app/settings/assistant")({
  staticData: { settings: { label: "Assistant", order: 55 } },
  component: AssistantSettings,
});
