import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { productImages } from "@/lib/site";
import { SeatCoverIllustration } from "./SeatCoverIllustration";

// Affiche les photos listées dans lib/site.ts (productImages) qui existent dans public/images/.
// Tant qu'aucune photo n'est présente, l'illustration s'affiche à la place.
export function ProductGallery() {
  const photos = productImages.filter((img) =>
    fs.existsSync(path.join(process.cwd(), "public", img.src)),
  );

  if (photos.length === 0) {
    return (
      <div className="relative grid aspect-square max-w-full place-items-center overflow-hidden rounded-[28px] bg-velours">
        <span className="absolute left-4 top-4 rounded-full bg-jaune px-3 py-1.5 text-xs font-bold tracking-wide text-jaune-ink">
          Imperméable · En hamac
        </span>
        <SeatCoverIllustration />
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div
        className="flex snap-x snap-mandatory overflow-x-auto rounded-[28px] bg-velours [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Photos du produit"
        tabIndex={0}
      >
        {photos.map((img, i) => (
          <figure id={`photo-${i}`} key={img.src} className="relative aspect-square w-full flex-none snap-center">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 768px) 560px, 100vw"
              className="object-cover"
              priority={i === 0}
            />
          </figure>
        ))}
      </div>
      {photos.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {photos.map((img, i) => (
            <a
              key={img.src}
              href={`#photo-${i}`}
              className="relative h-16 w-16 flex-none overflow-hidden rounded-xl border-2 border-line hover:border-vert"
              aria-label={`Voir la photo ${i + 1} : ${img.alt}`}
            >
              <Image src={img.src} alt="" fill sizes="64px" className="object-cover" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
