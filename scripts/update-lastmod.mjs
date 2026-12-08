// Writes src/data/lastmod.json: for each page, the date of the last git commit that touched the files that make
// the page. sitemap.ts reads it. It is a committed file (not read during `next build`) because Vercel builds
// from a shallow clone, where `git log` would report a wrong, too recent date. Run `npm run lastmod` after
// committing page changes, before deploying. A page with no entry gets no <lastmod>.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const finki = "src/app/privatni-casovi-finki";
// sitemap path -> files and folders that make the page (folders are fine: git log takes a pathspec)
const pages = {
  "/": ["src/app/page.tsx", "src/components/home", "src/data/faq.ts"],
  "/privatni-casovi-finki": [finki, "src/data/facultyPages.ts", "src/data/finkiSubjects.ts", "src/components/lessons", "src/data/faq.ts"],
  "/privatni-casovi-feit": ["src/app/privatni-casovi-feit", "src/data/facultyPages.ts", "src/components/lessons", "src/data/faq.ts"],
  "/privatni-casovi-mfs": ["src/app/privatni-casovi-mfs", "src/data/facultyPages.ts", "src/components/lessons", "src/data/faq.ts"],
  "/kontakt": ["src/app/kontakt", "src/components/kontakt", "src/data/faq.ts"],
  "/za-nas": ["src/app/za-nas", "src/data/team.ts"],
  "/stani-tutor": ["src/app/stani-tutor", "src/components/tutors", "src/data/tutors.ts"],
  "/cpp": ["src/app/cpp", "src/data/faq.ts"],
  "/help": ["src/app/help"],
  "/privatnost": ["src/app/privatnost", "src/components/shared/LegalPage.tsx"],
  "/uslovi": ["src/app/uslovi", "src/components/shared/LegalPage.tsx"],
};
// every FINKI subject page shares the same sources
const subjectSources = [finki, "src/data/finkiSubjects.ts", "src/components/lessons"];
const subjects = [...execFileSync("grep", ["-o", 'slug: "[a-z-]*"', "src/data/finkiSubjects.ts"], { encoding: "utf8" }).matchAll(/"([a-z-]+)"/g)].map((m) => m[1]);
for (const slug of subjects) pages[`/privatni-casovi-finki/${slug}`] = subjectSources;

const out = {};
for (const [path, files] of Object.entries(pages)) {
  const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf8" }).trim();
  if (date) out[path] = date;
}
writeFileSync("src/data/lastmod.json", JSON.stringify(out, null, 2) + "\n");
console.log(`lastmod.json: ${Object.keys(out).length} of ${Object.keys(pages).length} pages`);
