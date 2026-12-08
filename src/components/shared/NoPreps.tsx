import { DISCORD_URL, SOCIALS } from "@/lib/site";

const INSTAGRAM_URL = SOCIALS.find((s) => s.id === "instagram")!.href;

const linkCls =
  "font-extrabold text-teal-dk underline underline-offset-2 hover:text-teal";

/** Shown when no prep is announced (or Strapi can't be reached): a normal state between exam periods, not an error. */
export function NoPreps({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-2xl border border-line bg-paper-2 p-5 text-[16px] leading-relaxed text-body ${className}`}>
      <p className="font-extrabold text-ink">Моментално нема најавени припреми.</p>
      <p className="mt-1">
        Новите термини ги објавуваме неколку недели пред испитните рокови на{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
          Instagram
        </a>{" "}
        и{" "}
        <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
          Discord
        </a>
        .
      </p>
    </div>
  );
}
