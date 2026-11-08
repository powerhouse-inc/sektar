import { getPHStore, useDrives } from "@powerhousedao/reactor-browser";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { driveFor, PRODUCTS } from "../-shared/products.js";

export const Route = createFileRoute("/_app/productivity")({
  head: () => ({ meta: [{ title: "Home · Sektar" }] }),
  component: Home,
});

const product = PRODUCTS.find((p) => p.id === "productivity")!;

/**
 * Home. A placeholder until it is designed: the assistant, which filled this
 * page for an admin, is behind the speech bubble in the top bar now, and the
 * way into the workflows drive is Settings › Workflows.
 */
function Home() {
  const drives = useDrives();
  // The Workflows drive is the switchboard's (seeded by its workflows plugin,
  // bound to Workflow Studio); the host attaches it as a remote at boot.
  const found = driveFor(drives, product);
  const ready =
    found?.drive.header.meta?.preferredEditor === product.drive.editor;
  useRetirePlaceholder(drives, ready);

  return (
    <div className="sk-page sk-stack sk-stack--2">
      <p className="sk-eyebrow">Sektar</p>
      <h1 style={{ fontSize: "var(--sk-text-3xl)" }}>Home</h1>
      <p
        className="sk-lead sk-text-muted"
        style={{ fontSize: "var(--sk-text-lg)" }}
      >
        Nothing here yet.
      </p>
    </div>
  );
}

/**
 * Stores from before the drive was attached from the switchboard hold the
 * local placeholder an earlier build created (id "workflows", no drive app,
 * nothing in it). Once the real drive is there, that empty placeholder goes,
 * so the slug points at one drive again. Nothing with content is touched.
 */
function useRetirePlaceholder(
  drives: ReturnType<typeof useDrives>,
  ready: boolean,
) {
  const done = useRef(false);
  useEffect(() => {
    if (!ready || done.current) return;
    const placeholder = drives?.find(
      (d) =>
        d.header.id === product.drive.slug &&
        !d.header.meta?.preferredEditor &&
        // only a legacy drive has a node list; a reactor-drive is never the placeholder
        Array.isArray(d.state.global.nodes) &&
        d.state.global.nodes.length === 0,
    );
    if (!placeholder) return;
    done.current = true;
    // By id, on the reactor itself: the client resolves a name as id-or-slug
    // and refuses "workflows" as ambiguous (the placeholder's id is the real
    // drive's slug). The placeholder is local, so there is no remote to drop.
    const module = getPHStore()?.reactorClientModule;
    if (!module || module.kind !== "browser") return;
    module.reactor
      .deleteDocument(placeholder.header.id, module.signer)
      .catch((e: unknown) => {
        console.warn("[sektar] could not retire the placeholder drive", e);
      });
  }, [drives, ready]);
}
