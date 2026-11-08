import type { UseAiGatewayResult } from "@powerhousedao/reactor-browser/ai";
import type { AiConnection } from "@powerhousedao/reactor-browser/ai";
import { Link } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import { Badge, Button, Icon } from "../../../../editors/sektar/kit/ui.js";
import { useHeldChat } from "./assistant-chat.js";
import { AssistantUnavailable } from "./assistant.js";

// The assistant as the shell's third column (design system: Assistant). The
// speech bubble in the top bar opens it: a 400px section at the right of the
// screen on a desktop, pushing the page left the way the sidebar pushes it
// right; a page of its own over the shell on a phone, closed by the X. The
// conversation is the tab's one (assistant-chat.tsx holds it), so closing and
// opening the section keeps it. Nothing of the chat runs until the gateway
// has said admin and handed out a connection.

/** Where the shell's sidebar becomes a drawer (_app.tsx, app.css). */
export const NARROW = "(max-width: 1063px)";

/**
 * The shell's one gateway, for the pages that set it up (Settings › Assistant):
 * the same instance the section reads, so a key saved there starts the chat.
 */
export const AiGatewayContext = createContext<UseAiGatewayResult | null>(null);

export function useShellAiGateway(): UseAiGatewayResult {
  const gateway = useContext(AiGatewayContext);
  if (!gateway) {
    throw new Error("useShellAiGateway needs the shell's AiGatewayContext");
  }
  return gateway;
}

export function AssistantSection({
  gateway,
  open,
  onClose,
}: {
  gateway: UseAiGatewayResult;
  open: boolean;
  onClose: () => void;
}) {
  const root = useRef<HTMLElement>(null);
  // Opened: the latest message in view and the composer focused, once the
  // section is visible (the phone's page starts hidden)
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      const el = root.current;
      if (!el) return;
      const list = el.querySelector(".ph-chat-list");
      if (list) list.scrollTop = list.scrollHeight;
      el.querySelector<HTMLTextAreaElement>(".ph-chat-input")?.focus({
        preventScroll: true,
      });
    }, 60);
    return () => clearTimeout(timer);
  }, [open]);

  const state = gateway.gateway;
  return (
    <aside
      ref={root}
      className="sk-assistant"
      aria-label="Assistant"
      aria-hidden={!open}
    >
      <div className="sk-assistant__frame">
        {state?.access === "admin" && gateway.connection ? (
          <HeldConversation
            connection={gateway.connection}
            onClose={onClose}
          />
        ) : (
          <Setup state={state} onClose={onClose} />
        )}
      </div>
    </aside>
  );
}

/** The header, the top bar's height: the name, a badge, Clear, the phone's X. */
function Header({
  badge,
  trailing,
  onClose,
}: {
  badge?: ReactNode;
  trailing?: ReactNode;
  onClose: () => void;
}) {
  return (
    <header className="sk-assistant__header">
      <div className="sk-assistant__title">
        <span>Assistant</span>
        {badge}
      </div>
      {trailing}
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        icon="close"
        className="sk-assistant__close"
        aria-label="Close the assistant"
        onClick={onClose}
      />
    </header>
  );
}

/** The tab's conversation, shown here: its header has Ready and Clear. */
function HeldConversation({
  connection,
  onClose,
}: {
  connection: AiConnection;
  onClose: () => void;
}) {
  const held = useHeldChat(connection);
  return (
    <>
      <Header
        badge={
          <Badge tone="success" dot>
            Ready
          </Badge>
        }
        trailing={held.clear}
        onClose={onClose}
      />
      <div className="sk-chat">{held.panel}</div>
    </>
  );
}

/**
 * Before there is a conversation: the gateway has not answered (nothing),
 * could not be reached, says this is not an admin, or has no key yet, in
 * which case the way to Settings › Assistant is here.
 */
function Setup({
  state,
  onClose,
}: {
  state: UseAiGatewayResult["gateway"];
  onClose: () => void;
}) {
  let body: ReactNode = null;
  if (state?.access === "error") {
    body = <AssistantUnavailable message={state.message} />;
  } else if (state?.access === "none") {
    body = (
      <SetupCard
        title="Sign in to use the assistant"
        caption="The assistant works for an admin of this Sektar. Sign in, and it is here."
      />
    );
  } else if (state?.access === "admin") {
    body = (
      <SetupCard
        title="The assistant needs a model"
        caption="Add an OpenRouter key, or use the one included with your Sektar."
        action={
          <Link
            to="/settings/assistant"
            className="sk-btn sk-btn--primary sk-btn--sm"
            onClick={() => {
              // On a phone the section covers the page it opens
              if (window.matchMedia(NARROW).matches) onClose();
            }}
          >
            Set up in Settings
          </Link>
        }
      />
    );
  }
  return (
    <>
      <Header onClose={onClose} />
      <div className="sk-chat" aria-busy={state === undefined}>
        <div className="sk-chat__list">{body}</div>
      </div>
    </>
  );
}

/** The design system's setup card: an approval card's shape with the robot at its head. */
function SetupCard({
  title,
  caption,
  action,
}: {
  title: string;
  caption: string;
  action?: ReactNode;
}) {
  return (
    <div className="sk-chat__setup">
      <div className="sk-chat__setup-head">
        <Icon name="robot" />
        <div>
          <div className="sk-weight-medium">{title}</div>
          <div className="sk-caption sk-text-muted">{caption}</div>
        </div>
      </div>
      {action && <div className="sk-chat__approval-actions">{action}</div>}
    </div>
  );
}
