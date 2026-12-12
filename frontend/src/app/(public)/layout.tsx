import { getAuthStatus } from "@/lib/get-auth-status";
import Footer from "../components/Footer";
import Navbar from "../components/Navigation";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = await getAuthStatus();

  return (
    <div className="flex min-h-screen flex-col font-sans text-[var(--porcelain-bright)] selection:bg-[var(--accent)]/25 selection:text-[var(--porcelain-bright)]">
      <Navbar isLoggedIn={isAuthenticated} />

      <main className="relative flex-1 overflow-hidden">
        <div className="relative z-10">{children}</div>
      </main>

      <Footer />
    </div>
  );
}