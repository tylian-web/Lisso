import Link from "next/link";
import { Logo } from "./Logo";

export function Header() {
  return (
    <>
      <div className="bg-vert text-vert-ink">
        <p className="wrap py-2 text-center text-sm font-medium">
          Livraison offerte en France métropolitaine · 14 jours pour changer d’avis
        </p>
      </div>
      <header className="wrap flex items-center justify-between gap-4 py-5">
        <Link href="/" aria-label="lisso, accueil" className="text-fg">
          <Logo />
        </Link>
        <nav aria-label="Navigation principale" className="hidden gap-6 text-sm text-muted md:flex">
          <Link href="/#installation" className="hover:text-fg">Installation</Link>
          <Link href="/#livraison" className="hover:text-fg">Livraison</Link>
          <Link href="/#faq" className="hover:text-fg">Questions</Link>
        </nav>
      </header>
    </>
  );
}
