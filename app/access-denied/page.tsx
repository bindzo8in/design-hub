import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Access Denied",
  description: "This account is not authorized to access this page.",
  path: "/access-denied",
  noIndex: true,
});

export default function AccessDeniedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold">Access Denied</h1>

        <p className="text-muted-foreground">
          You are not authorized to access this application.
        </p>
      </div>
    </div>
  );
}
