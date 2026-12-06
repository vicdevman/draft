import { AppShell } from "@/components/app/app-shell";

// The app shell reads the pathname for active navigation and will be
// session-aware once auth is wired. Block prerender rather than stream a
// shell that flickers its active state on every navigation.
export const instant = false;

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
