import Logo from "@/components/Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <div className="flex flex-col gap-1 text-sm text-muted sm:items-end">
          <a
            href="mailto:info@praisontechnologies.eu.cc"
            className="hover:text-foreground"
          >
            info@praisontechnologies.eu.cc
          </a>
          <span>© {year} Praison Technologies. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
