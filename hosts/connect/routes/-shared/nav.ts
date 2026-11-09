import type { IconName } from "../../../../editors/sektar/kit/ui.js";
import { findDrive } from "../../../../processors/drives/index.js";

// What the sidebar shows, in the design system's order (Sidebar and drawer):
// Home, then the add-ons as folding sections of one navigation, then
// Integrations and Settings in the footer. The add-ons have no identity of
// their own: no switcher, no product line under the wordmark, one Settings.

export type NavItem = {
  to: string;
  label: string;
  icon: IconName;
  /**
   * For a drive the item opens by slug: the drive app it is bound to. A drive
   * created before its app existed has none; the shell binds it (useBindDriveApps).
   */
  app?: string;
  /**
   * The item opens one of DRIVES: the link resolves it among the drives in
   * the reactor (driveFor), and the page is recognised by slug or by an id
   * derived from it (isDrivePath).
   */
  drive?: DriveRef;
};

export type NavSection = {
  id: "productivity" | "finance" | "trips";
  label: string;
  items: NavItem[];
};

/**
 * A drive the shell knows by slug: its label and the drive app it is bound
 * to (header.meta.preferredEditor).
 */
export type DriveRef = { slug: string; label: string; editor: string };

export const DRIVES = {
  /**
   * The Workflows drive: the switchboard's, seeded by its workflows plugin and
   * bound to Workflow Studio; Settings › Workflows opens it.
   */
  workflows: {
    slug: "workflows",
    label: "Workflows",
    editor: "workflow-studio",
  },
  /** The business drive behind Finance: invoices, contacts, bank accounts */
  business: { slug: "sektar", label: "Business drive", editor: "sektar" },
  /** The Trips drive (hosts/*: slug "trips", drive app trips) */
  trips: { slug: "trips", label: "Trips", editor: "trips" },
} as const satisfies Record<string, DriveRef>;

/** The first entry, and where the main page lands */
export const HOME: NavItem = { to: "/productivity", label: "Home", icon: "home" };

export const SECTIONS: readonly NavSection[] = [
  {
    id: "productivity",
    label: "Productivity",
    items: [
      // The Mail drive (hosts/*: slug "mail", drive app email-workspace)
      { to: "/d/mail", label: "Mail", icon: "mail" },
      // The Calendar drive (hosts/switchboard: slug "calendar", drive app calendar)
      { to: "/d/calendar", label: "Calendar", icon: "calendar", app: "calendar" },
      // Everyone the business deals with
      { to: "/contacts", label: "Contacts", icon: "customers" },
      // The Files drive (hosts/*: slug "files", drive app files)
      { to: "/d/files", label: "Files", icon: "folder" },
    ],
  },
  {
    id: "finance",
    label: "Finance",
    items: [
      { to: "/finops/dashboard", label: "Dashboard", icon: "dashboard" },
      { to: "/finops/transactions", label: "Transactions", icon: "transactions" },
      { to: "/finops/invoices", label: "Invoices", icon: "invoice" },
      {
        to: `/d/${DRIVES.business.slug}`,
        label: DRIVES.business.label,
        icon: "folder",
        drive: DRIVES.business,
      },
    ],
  },
  {
    id: "trips",
    label: "Trips",
    items: [
      { to: "/travel", label: "Overview", icon: "dashboard" },
      {
        to: `/d/${DRIVES.trips.slug}`,
        label: DRIVES.trips.label,
        icon: "pin",
        drive: DRIVES.trips,
      },
    ],
  },
];

/** The footer: what serves every section */
export const FOOTER: readonly NavItem[] = [
  // The Integrations drive (hosts/switchboard: slug "integrations", drive app integrations)
  { to: "/d/integrations", label: "Integrations", icon: "sync" },
  { to: "/settings", label: "Settings", icon: "settings" },
];

/**
 * Pages Settings links to rather than the sidebar
 * (hosts/connect/routes/_app/settings); the shell still names them.
 */
export const LINKED: readonly NavItem[] = [
  // The Backfills drive (hosts/*: slug "backfills", drive app backfills): settings/backfills.tsx
  { to: "/d/backfills", label: "Backfills", icon: "download" },
  // settings/workflows.tsx
  {
    to: `/d/${DRIVES.workflows.slug}`,
    label: DRIVES.workflows.label,
    icon: "sync",
    drive: DRIVES.workflows,
  },
];

/** Every item the shell knows: for binding drive apps and naming pages */
export const ALL_ITEMS: readonly NavItem[] = [
  HOME,
  ...SECTIONS.flatMap((s) => s.items),
  ...FOOTER,
  ...LINKED,
];

/** The shape of a drive as the shell needs it (a subset of a drive document). */
export type DriveLike = {
  header: { id: string; slug: string; meta?: { preferredEditor?: string } };
};

/**
 * One of DRIVES among the drives in the reactor, and the route param that
 * opens it. A drive is matched by slug or id; when more than one carries the
 * slug (a store from before the drive was attached from the switchboard still
 * holds a local placeholder), the one bound to the drive app wins.
 */
export function driveFor<D extends DriveLike>(
  drives: readonly D[] | undefined,
  ref: DriveRef,
): { drive: D; param: string } | undefined {
  const drive = findDrive(drives, ref.slug);
  return drive && { drive, param: drive.header.slug };
}

/** Whether `pathname` is the page a nav item opens. */
export function navMatches(pathname: string, to: string): boolean {
  return pathname === to || pathname.startsWith(`${to}/`);
}

/**
 * Whether a URL opens one of DRIVES: by slug, or by an id derived from the
 * slug such as `workflows-03d82c74`.
 */
export function isDrivePath(pathname: string, ref: DriveRef): boolean {
  return new RegExp(`^/d/${ref.slug}(?:[/-]|$)`).test(pathname);
}

/** Whether `pathname` is the page a nav item opens, drives included. */
export function itemMatches(pathname: string, item: NavItem): boolean {
  return item.drive
    ? isDrivePath(pathname, item.drive)
    : navMatches(pathname, item.to);
}

/** The name of the page at `pathname`, for the top bar and the title. */
export function pageTitle(pathname: string): string {
  const item = ALL_ITEMS.find((n) => itemMatches(pathname, n));
  if (item) return item.label;
  if (pathname.startsWith("/settings")) return "Settings";
  if (pathname.startsWith("/search")) return "Search";
  return "Sektar";
}
