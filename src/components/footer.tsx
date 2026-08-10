import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-6 text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} HUT RI KE-81 Griya Airlangga. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground/60 mt-2">
          Crafted by{" "}
          <Link
            href="https://zandev.id"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline transition-colors"
          >
            ZanDev
          </Link>
        </p>
      </div>
    </footer>
  );
}
