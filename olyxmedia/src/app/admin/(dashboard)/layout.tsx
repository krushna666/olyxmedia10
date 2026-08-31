import { redirect } from "next/navigation";
import Link from "next/link";
import { auth, signOut } from "@/auth";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/posts", label: "Blog Posts" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-slate-200 p-6">
        <p className="mb-6 font-semibold">OlyxMedia Admin</p>
        <nav className="space-y-2 text-sm">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="block text-slate-700 hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </nav>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/admin/login" });
          }}
          className="mt-8"
        >
          <button type="submit" className="text-sm text-slate-500 hover:text-slate-950">
            Sign out
          </button>
        </form>
      </aside>
      <div className="flex-1 p-8">{children}</div>
    </div>
  );
}
