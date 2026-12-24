import Link from "next/link";
import { archive, groups, type ArchiveItem, type Group } from "@/content/archive";

function Links({ item, className }: { item: ArchiveItem; className: string }) {
  return (
    <span className="flex gap-5">
      {item.page && (
        <Link href={item.page} aria-label={`Ler o caso ${item.name}`} className={className}>
          Ler o caso
        </Link>
      )}
      {item.site && (
        <a href={item.site} aria-label={`Abrir ${item.name}`} className={className}>
          Abrir
        </a>
      )}
      {item.code && (
        <a href={item.code} aria-label={`Código de ${item.name}`} className={className}>
          Código
        </a>
      )}
    </span>
  );
}

const link = "inline-flex min-h-11 items-center font-medium underline underline-offset-4 transition-colors duration-200";

/* O primeiro destaque é uma faixa larga; os outros dois dividem a linha de baixo. */
const tiles = [
  "bg-[#0a192f] text-white on-color md:col-span-2 md:gap-10",
  "bg-tint",
  "border border-line bg-surface",
];

function GroupItems({ group }: { group: Group }) {
  return (
    <ul className="mt-6 grid gap-8">
      {archive
        .filter((item) => item.group === group)
        .map((item) => (
          <li key={item.name}>
            <h4 className="text-xl font-semibold">{item.name}</h4>
            <p className="mt-1 text-base">{item.text}</p>
            <p className="mt-1 text-base text-muted">{item.stack.join(", ")}</p>
            <Links item={item} className={`${link} text-base text-accent hover:text-ink`} />
          </li>
        ))}
    </ul>
  );
}

export function Archive() {
  const featured = archive.filter((item) => item.group === "Destaque");

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2">
        {featured.map((item, i) => (
          <li
            key={item.name}
            className={`flex flex-col justify-between gap-3 rounded-panel sm:gap-6 p-6 sm:p-7 ${tiles[i]}`}
          >
            <p>{item.context}</p>
            <div className={i === 0 ? "grid gap-x-16 md:grid-cols-2 md:items-end" : ""}>
              <h3
                className={`leading-none font-semibold tracking-tight ${
                  i === 0 ? "text-4xl sm:text-7xl" : "text-3xl"
                }`}
              >
                {item.name}
              </h3>
              <div>
              <p className={`mt-4 max-w-lg ${i === 0 ? "sm:text-xl md:mt-0" : ""}`}>{item.text}</p>
              <p className="mt-3 text-base">{item.stack.join(", ")}</p>
              <div className="mt-3">
                <Links item={item} className={`${link} ${i === 0 ? "hover:no-underline" : "hover:text-accent"}`} />
              </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* No celular os grupos abrem com um toque, para a página não virar uma lista sem fim. */}
      <div className="mt-10 border-b border-line md:hidden">
        {groups.map((group) => (
          <details key={group} className="group border-t border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <h3 className="text-xl font-semibold tracking-tight">{group}</h3>
              <span aria-hidden="true" className="text-2xl leading-none text-accent">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <div className="-mt-4 pb-8">
              <GroupItems group={group} />
            </div>
          </details>
        ))}
      </div>

      <div className="mt-20 hidden gap-x-12 gap-y-16 md:grid md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <section key={group} aria-label={group}>
            <h3 className="border-t-2 border-ink pt-4 text-2xl font-semibold tracking-tight">{group}</h3>
            <GroupItems group={group} />
          </section>
        ))}
      </div>
    </>
  );
}
