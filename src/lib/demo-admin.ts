export const demoFeatures = ["cards", "treasury", "payments"] as const;

export type DemoFeature = (typeof demoFeatures)[number];
export type DemoUserStatus = "active" | "pending" | "suspended";
export type DemoStatusFilter = DemoUserStatus | "all";

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  team: string;
  role: string;
  status: DemoUserStatus;
  cardTier: string;
  lastActive: string;
  joined: string;
  features: Record<DemoFeature, boolean>;
}

export interface DemoActivity {
  id: string;
  message: string;
  time: string;
}

export const demoFeatureLabels: Record<DemoFeature, string> = {
  cards: "Card concepts",
  treasury: "Treasury overview",
  payments: "Payment controls",
};

export const demoStatusLabels: Record<DemoUserStatus, string> = {
  active: "Active",
  pending: "Pending review",
  suspended: "Suspended",
};

export function createDemoUsers(): DemoUser[] {
  return [
    {
      id: "demo-maya",
      name: "Maya Chen",
      email: "maya.chen@example.com",
      initials: "MC",
      team: "Product design",
      role: "Member",
      status: "active",
      cardTier: "Platinum",
      lastActive: "Just now",
      joined: "12 Nov 2026",
      features: { cards: true, treasury: true, payments: true },
    },
    {
      id: "demo-theo",
      name: "Theo Martin",
      email: "theo.martin@example.com",
      initials: "TM",
      team: "Operations",
      role: "Member",
      status: "active",
      cardTier: "Black",
      lastActive: "8 min ago",
      joined: "04 Nov 2026",
      features: { cards: true, treasury: true, payments: false },
    },
    {
      id: "demo-amara",
      name: "Amara Okafor",
      email: "amara.okafor@example.com",
      initials: "AO",
      team: "Finance",
      role: "Member",
      status: "active",
      cardTier: "Gold",
      lastActive: "32 min ago",
      joined: "28 Oct 2026",
      features: { cards: true, treasury: true, payments: true },
    },
    {
      id: "demo-julian",
      name: "Julian Foster",
      email: "julian.foster@example.com",
      initials: "JF",
      team: "Engineering",
      role: "Member",
      status: "active",
      cardTier: "Plus",
      lastActive: "1 hr ago",
      joined: "19 Oct 2026",
      features: { cards: true, treasury: false, payments: false },
    },
    {
      id: "demo-sofia",
      name: "Sofia Rossi",
      email: "sofia.rossi@example.com",
      initials: "SR",
      team: "Marketing",
      role: "Viewer",
      status: "pending",
      cardTier: "Standard",
      lastActive: "Invitation sent",
      joined: "Pending",
      features: { cards: false, treasury: false, payments: false },
    },
    {
      id: "demo-noah",
      name: "Noah Williams",
      email: "noah.williams@example.com",
      initials: "NW",
      team: "People",
      role: "Member",
      status: "active",
      cardTier: "Gold",
      lastActive: "3 hrs ago",
      joined: "11 Oct 2026",
      features: { cards: true, treasury: false, payments: true },
    },
    {
      id: "demo-priya",
      name: "Priya Sharma",
      email: "priya.sharma@example.com",
      initials: "PS",
      team: "Sales",
      role: "Viewer",
      status: "suspended",
      cardTier: "Plus",
      lastActive: "2 days ago",
      joined: "02 Oct 2026",
      features: { cards: false, treasury: false, payments: false },
    },
    {
      id: "demo-elias",
      name: "Elias Novak",
      email: "elias.novak@example.com",
      initials: "EN",
      team: "Legal",
      role: "Viewer",
      status: "active",
      cardTier: "Standard",
      lastActive: "Yesterday",
      joined: "24 Sep 2026",
      features: { cards: false, treasury: true, payments: false },
    },
  ];
}

export function createDemoActivity(): DemoActivity[] {
  return [
    { id: "activity-1", message: "Maya Chen opened the Platinum card concept.", time: "Just now" },
    {
      id: "activity-2",
      message: "Theo Martin's payment controls were reviewed.",
      time: "18 min ago",
    },
    { id: "activity-3", message: "Sofia Rossi was added to the review queue.", time: "1 hr ago" },
    {
      id: "activity-4",
      message: "The demo workspace was refreshed with sample data.",
      time: "Yesterday",
    },
  ];
}

export function filterDemoUsers(
  users: DemoUser[],
  query: string,
  status: DemoStatusFilter,
): DemoUser[] {
  const normalizedQuery = query.trim().toLowerCase();
  return users.filter((user) => {
    const matchesStatus = status === "all" || user.status === status;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [user.name, user.email, user.team, user.cardTier].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
      );
    return matchesStatus && matchesQuery;
  });
}

export function updateDemoUserStatus(
  users: DemoUser[],
  userId: string,
  status: DemoUserStatus,
): DemoUser[] {
  return users.map((user) => (user.id === userId ? { ...user, status } : user));
}

export function updateDemoUserFeature(
  users: DemoUser[],
  userId: string,
  feature: DemoFeature,
  enabled: boolean,
): DemoUser[] {
  return users.map((user) =>
    user.id === userId ? { ...user, features: { ...user.features, [feature]: enabled } } : user,
  );
}
