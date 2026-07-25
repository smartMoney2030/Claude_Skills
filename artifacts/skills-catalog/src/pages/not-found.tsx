import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Flame } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-[60vh]">
        <Flame className="h-16 w-16 text-primary mb-6 animate-pulse" />
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-md">
          We couldn't find the page you're looking for. It might have been moved or doesn't exist.
        </p>
        <Link 
          href="/" 
          className="px-8 py-3 rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
        >
          Return to Catalog
        </Link>
      </div>
    </Layout>
  );
}
