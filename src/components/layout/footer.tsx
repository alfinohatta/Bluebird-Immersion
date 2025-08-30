import { BluebirdLogo } from "@/components/icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <BluebirdLogo className="h-6 w-6 text-primary" />
          <p className="text-lg font-semibold">Bluebird Immersion</p>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Bluebird Group. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
