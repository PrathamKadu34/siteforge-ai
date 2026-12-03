import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-surface px-4">
      <div className="text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand mb-4">
          <Zap className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-display font-bold mb-2">Site not found</h1>
        <p className="text-muted-foreground mb-8">
          The published website you're looking for doesn't exist or has been unpublished.
        </p>
        <Link href="/" className="btn-primary rounded-lg">
          Go home <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}
