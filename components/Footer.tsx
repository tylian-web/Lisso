import Link from "next/link";
import { legal } from "@/lib/site";
import { Logo } from "./Logo";
import { ManageCookiesButton } from "./GoogleTag";

export function Footer() {
  return (
    <footer className="border-t border-line pb-28 md:pb-10">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-2">
          <Logo className="h-7 w-auto text-fg" />
          <p className="text-sm text-muted">Contact : <span className="select-all">{legal.email}</span></p>
        </div>
        <nav aria-label="Informations légales" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <Link href="/mentions-legales" className="hover:text-fg">Mentions légales</Link>
          <Link href="/cgv" className="hover:text-fg">CGV</Link>
          <Link href="/confidentialite" className="hover:text-fg">Confidentialité</Link>
          <ManageCookiesButton />
        </nav>
      </div>
    </footer>
  );
}
