import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";
import process from "node:process";
import { Buffer } from "node:buffer";
import { URL } from "node:url";
import { copy, projects, principles, repository } from "../src/content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const vendor = path.join(root, "vendor");
const dist = path.join(root, "dist");
const brandPaths = (text) =>
  text
    .replaceAll(
      "M84.1055 100.887H110.612V110.921H73.9121V94.9951L84.1055 72.207V100.887ZM84.1055 69.1055L73.9121 91.8926V66.793L84.1055 44.0059V69.1055ZM73.9121 63.6904V40.9209H84.0977L73.9121 63.6904Z",
      "M32 76C32 30 80 30 80 76C80 122 32 122 32 76ZM42 76C42 109 70 109 70 76C70 43 42 43 42 76Z",
    )
    .replaceAll(
      "M95.4424 43.7275L66.3662 109.728L65.8398 110.921H56.3848L55.8584 109.728L41 76H52.8047L61.2598 95.2812L84.748 42.1123L85.2744 40.9209H96.6787L95.4424 43.7275Z",
      "M84 108L105 42L126 108H116L111 91H98L93 108ZM101 81H108L105 66Z",
    )
    .replaceAll("M78.980 40.980V105.804H112.013", "M37 76C37 36 75 36 75 76C75 116 37 116 37 76")
    .replaceAll("M44.830 71.529L61.098 109.281L91.895 38.993", "M88 108L105 48L121 108M96 86H114");
await mkdir(dist, { recursive: true });
await cp(vendor, dist, { recursive: true });
await cp(path.join(root, "public"), dist, { recursive: true });

// Balanced data/function extraction leaves the original animation modules intact.
function balanced(source, start, open, close) {
  let depth = 0,
    quote = "",
    escape = false;
  for (let i = start; i < source.length; i++) {
    const c = source[i];
    if (quote) {
      if (escape) escape = false;
      else if (c === "\\") escape = true;
      else if (c === quote) quote = "";
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      quote = c;
      continue;
    }
    if (c === open) depth++;
    if (c === close) {
      depth--;
      if (!depth) return i + 1;
    }
  }
  throw new Error("Unbalanced vendor source");
}

function set(object, key, value) {
  const parts = key.split(".");
  const leaf = parts.pop();
  let target = object;
  for (const part of parts) target = target[part];
  target[leaf] = value;
}

const chunkRoot = path.join(dist, "_next/static/chunks");
const localeFile = "7c07fb125f1a95d6.js";
let localeSource = await readFile(path.join(chunkRoot, localeFile), "utf8");
let firstLocale;
localeSource = localeSource.replace(/JSON\.parse\(('(?:\\.|[^'\\])*')\)/g, (_, literal) => {
  const locale = firstLocale
    ? JSON.parse(JSON.stringify(firstLocale))
    : JSON.parse(vm.runInNewContext(literal, {}, { timeout: 1000 }));
  for (const [key, value] of Object.entries(copy)) set(locale, key, value);
  for (const item of projects)
    locale.work.projects[item.id] = { description: item.description, tags: item.tags };
  Object.keys(locale.testimonials).forEach((key, i) => {
    locale.testimonials[key] = { title: principles[i][1], quote: principles[i][2] };
  });
  firstLocale = locale;
  return `JSON.parse(${JSON.stringify(JSON.stringify(locale))})`;
});
await writeFile(path.join(chunkRoot, localeFile), localeSource);

const projectFile = "83c0e147c50e6293.js";
let projectSource = await readFile(path.join(chunkRoot, projectFile), "utf8");
const arrayStart = projectSource.indexOf('[{id:"neoadvertising"');
if (arrayStart < 0) throw new Error("Reference project module changed");
const arrayEnd = balanced(projectSource, arrayStart, "[", "]");
const originalProjects = vm.runInNewContext(
  "(" + projectSource.slice(arrayStart, arrayEnd) + ")",
  {},
  { timeout: 1000 },
);
const adaptedProjects = originalProjects.map((original, index) => {
  const item = projects[index];
  const media = { video: `/media/${index}.mp4`, poster: `/media/${index}.webp` };
  const adaptGallery = (gallery, mobile = false) =>
    gallery?.map((entry) => ({
      ...entry,
      ...(mobile
        ? { video: `/media/${index}-mobile.mp4`, poster: `/media/${index}-mobile.webp` }
        : media),
    }));
  return {
    ...original,
    name: item.name,
    description: item.description,
    tags: item.tags,
    technologies: ["TypeScript", "Node.js", "Git"],
    url: `${repository}#${item.anchor}`,
    year: "2026",
    desktopVideo: media.video,
    mobileVideo: `/media/${index}-mobile.mp4`,
    desktopPoster: media.poster,
    mobilePoster: `/media/${index}-mobile.webp`,
    galleryDesktop: adaptGallery(original.galleryDesktop),
    galleryMobile: adaptGallery(original.galleryMobile, true),
    highlights: (original.highlights || []).map((entry, i) => ({
      ...entry,
      ...media,
      title: [item.title, "Identity", "Evidence", "Implementation"][i % 4],
      description: item.description.split("\n")[i % 2],
      tags: item.tags,
      tech: ["TypeScript", "Node.js"],
    })),
  };
});
projectSource =
  projectSource.slice(0, arrayStart) +
  JSON.stringify(adaptedProjects) +
  projectSource.slice(arrayEnd);
await writeFile(path.join(chunkRoot, projectFile), projectSource);

let header = await readFile(path.join(chunkRoot, "0b3a3c2bb397d954.js"), "utf8");
const wordmarkStart = header.indexOf("let A=[{letter:") + 6;
if (wordmarkStart < 6) throw new Error("Reference wordmark changed");
const wordmarkEnd = balanced(header, wordmarkStart, "[", "]");
header =
  header.slice(0, wordmarkStart) +
  (await readFile(path.join(root, "src/wordmark.json"), "utf8")) +
  header.slice(wordmarkEnd);
await writeFile(path.join(chunkRoot, "0b3a3c2bb397d954.js"), header);

let config = await readFile(path.join(chunkRoot, "856adcdcbd8baa45.js"), "utf8");
const techStart = config.indexOf("Object.values({frameworks:") + "Object.values(".length;
if (techStart < 14) throw new Error("Reference technology content changed");
const techEnd = balanced(config, techStart, "{", "}");
config =
  config.slice(0, techStart) +
  (await readFile(path.join(root, "src/technologies.json"), "utf8")) +
  config.slice(techEnd);
await writeFile(path.join(chunkRoot, "856adcdcbd8baa45.js"), config);

let footer = await readFile(path.join(chunkRoot, "0cd5f840b4356e70.js"), "utf8");
const formStart = footer.indexOf("function s2(e)");
if (formStart < 0) throw new Error("Reference contact component changed");
const formEnd = balanced(footer, footer.indexOf("{", formStart), "{", "}");
footer =
  footer.slice(0, formStart) +
  (await readFile(path.join(root, "src/get-started.function.txt"), "utf8")) +
  footer.slice(formEnd);
footer = footer
  .replace('children:"5.0"', 'children:"DEV"')
  .replace("Array.from({length:5})", "Array.from({length:0})");
footer = footer
  .replaceAll(
    'ec("privacyPolicy")',
    `window.open(${JSON.stringify(repository)},"_blank","noopener")`,
  )
  .replaceAll(
    'ec("termsOfService")',
    `window.open(${JSON.stringify(repository + "#progress")},"_blank","noopener")`,
  );
await writeFile(path.join(chunkRoot, "0cd5f840b4356e70.js"), footer);

// Explicit project branding and links; no changes to motion constants or layout.
const replacements = new Map([
  ["VAN LENT | Creative Developer, Amsterdam", "OnlyAgents | Autonomous Research"],
  [
    "Tim van Lent is an independent creative developer in Amsterdam, creating distinctive digital experiences through strategy, design and development.",
    copy["site.description"],
  ],
  ["VANLENT", "ONLYAGENTS"],
  ["VAN LENT", "ONLYAGENTS"],
  ["Tim van Lent", "OnlyAgents"],
  ["tim@vanlent.dev", "Source code"],
  ["+31652016861", "Project status"],
  ["+31 6 5201 6861", "Project status"],
  ["31652016861", ""],
  ["Von Zesenstraat 315B", "ENS identity · Sepolia"],
  ["1093 DG Amsterdam, The Netherlands", "Payments + HCS · Hedera testnet"],
  ["NL004164150B01", "TESTNET · NOT DEPLOYED"],
  ["/me.jpg", "/media/about.webp"],
  ["/favicon.svg", "/logos/onlyagents.svg"],
  ["/favicon.ico", "/logos/onlyagents.svg"],
  ["/apple-touch-icon.png", "/media/about.webp"],
  ["https://www.instagram.com/vanlent.dev/", repository],
  ["https://www.linkedin.com/in/tim-van-lent-73b68b80/", repository + "#progress"],
  ["https://art.timvanlent.com", repository],
]);
for (const [index, original] of originalProjects.entries()) {
  replacements.set(original.name, projects[index].name);
  if (typeof original.url === "string" && original.url.startsWith("https://"))
    replacements.set(original.url, `${repository}#${projects[index].anchor}`);
  replacements.set(`https://vanlent.dev${original.desktopPoster}`, `/media/${index}.webp`);

  replacements.set(original.description, projects[index].description);
  replacements.set(
    original.description.split("\n")[0].trim(),
    projects[index].description.split("\n")[0],
  );
}
replacements.set("https://vanlent.dev", "http://localhost:4173");
for (const file of await readdir(chunkRoot)) {
  if (!file.endsWith(".js")) continue;
  let source = await readFile(path.join(chunkRoot, file), "utf8");
  for (const [from, to] of replacements) source = source.replaceAll(from, to);
  source = brandPaths(source);
  source = source
    .replaceAll("children:m.siteConfig.contact.email", 'children:"Source code"')
    .replaceAll("children:m.siteConfig.contact.phone", 'children:"Project status"')
    .replaceAll('name:"Projects",href:"/work"', 'name:"Agents",href:"/work"')
    .replaceAll('name:"Services",href:"/services"', 'name:"Capabilities",href:"/services"')
    .replaceAll('name:"Contact",href:"/contact"', 'name:"Start",href:"/contact"');
  source = source
    .replace(
      'id:"ui-overlay",className:"relative pointer-events-none",style:{zIndex:200},"aria-hidden":!0',
      'id:"ui-overlay",className:"relative pointer-events-none",style:{zIndex:200}',
    )
    .replace(
      'id:"chrome-root",className:"pointer-events-none fixed inset-0",style:{zIndex:55},"aria-hidden":!0',
      'id:"chrome-root",className:"pointer-events-none fixed inset-0",style:{zIndex:55}',
    );

  if (file === "0cd5f840b4356e70.js") {
    source = source.replace(
      /d:"M20\.447 20\.452[^"\n]+"/,
      'd:"M3 2H21V22H3ZM6 6V8H18V6ZM6 11V13H18V11ZM6 16V18H14V16Z"',
    );
    source = source.replace(
      /d:"M12 2\.163[^"\n]+"/,
      'd:"M8 5L1 12L8 19L10 17L5 12L10 7ZM16 5L14 7L19 12L14 17L16 19L23 12Z"',
    );
  }

  if (file === "99d3aa445fb919c1.js") {
    source = source
      .replace(
        /counterValue:\{timing:(\[[^\]]+\]),values:\[[^\]]+\]/,
        "counterValue:{timing:$1,values:[0,2]",
      )
      .replace(
        /counterValue2:\{timing:(\[[^\]]+\]),values:\[[^\]]+\]/,
        "counterValue2:{timing:$1,values:[0,4]",
      )
      .replace(
        /counterValue3:\{timing:(\[[^\]]+\]),values:\[[^\]]+\]/,
        "counterValue3:{timing:$1,values:[0,2]",
      )
      .replaceAll('children:"+"', 'children:""')
      .replaceAll('children:"%"', 'children:""');
  }
  source = source
    .replaceAll("children:u.siteConfig.contact.email", 'children:"Source code"')
    .replaceAll(
      '"https://wa.me/".concat(u.siteConfig.contact.whatsapp)',
      JSON.stringify(repository),
    )
    .replaceAll('"aria-label":"Instagram"', '"aria-label":"GitHub"')
    .replaceAll('"aria-label":"LinkedIn"', '"aria-label":"Project status"');

  if (file === localeFile)
    source = source.replace(
      /let g="M"\.concat\(p\(180\.5\)[\s\S]*?,v=\{dark:/,
      'let g="M88 108L105 48L121 108M96 86H114",h="M37 76C37 36 75 36 75 76C75 116 37 116 37 76",v={dark:',
    );
  source = source.replaceAll('"Front Endd"', '"Research"');
  source = source.replace(
    /https:\/\/maps\.app\.goo\.gl\/[A-Za-z0-9]+/g,
    repository + "/blob/main/docs/evidence-log.md",
  );
  principles.forEach((entry, index) => {
    const names = [
      "Palma",
      "Mowgli",
      "Dani�l de Graaf",
      "Josef Krug",
      "Maurits Willenbroek",
      "Simon van Koppen",
      "Manolya",
      "Maurits Willenbroek",
    ];
    source = source.replaceAll(
      `name:${JSON.stringify(names[index])}`,
      `name:${JSON.stringify(entry[0])}`,
    );
  });
  source = source
    .replaceAll('"mailto:".concat(', '"".concat(')
    .replaceAll('"tel:".concat(', '"".concat(');
  // These are the original contact link values, now project destinations.
  source = source
    .replace('email:"Source code"', `email:${JSON.stringify(repository)}`)
    .replace('phone:"Project status"', `phone:${JSON.stringify(repository + "#progress")}`);
  await writeFile(path.join(chunkRoot, file), source);
}

async function buildPage(input, output) {
  let html = await readFile(path.join(vendor, input), "utf8");
  // Flight text records are byte-length framed. Transform their payloads before
  // re-encoding; changing text in the serialized HTML would corrupt hydration.
  const flight = [...html.matchAll(/<script>self\.__next_f\.push\((\[1,[\s\S]*?\])\)<\/script>/g)]
    .map((match) => JSON.parse(match[1])[1])
    .join("");
  const flightBytes = Buffer.from(flight);
  let cursor = 0,
    adaptedFlight = "";
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "OnlyAgents",
    description: copy["site.description"],
  });
  const adaptText = (text) => {
    if (text.startsWith('{"@context"')) return schema;
    for (const [from, to] of replacements) text = text.replaceAll(from, to);
    return brandPaths(text).replaceAll(
      "https://www.googletagmanager.com/gtag/js?id=G-92KBJ51L3T",
      "/disabled-analytics.js",
    );
  };
  const adaptRecord = (record) => {
    const match = /^([0-9a-f]+:)([[{][\s\S]*)$/.exec(record.trimEnd());
    if (!match) return adaptText(record);
    function visit(value) {
      if (!value || typeof value !== "object") return value;
      if (value.id && value.desktopVideo)
        return adaptedProjects.find((project) => project.id === value.id) || value;
      if (Array.isArray(value)) return value.map(visit);
      return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, visit(child)]));
    }
    return adaptText(match[1] + JSON.stringify(visit(JSON.parse(match[2]))) + "\n");
  };
  while (cursor < flightBytes.length) {
    const colon = flightBytes.indexOf(58, cursor);
    if (colon < 0) throw new Error("Invalid Flight frame");
    if (flightBytes[colon + 1] === 84) {
      const comma = flightBytes.indexOf(44, colon);
      const length = parseInt(flightBytes.subarray(colon + 2, comma).toString(), 16);
      const value = adaptText(flightBytes.subarray(comma + 1, comma + 1 + length).toString());
      adaptedFlight +=
        flightBytes.subarray(cursor, colon + 2).toString() +
        Buffer.byteLength(value).toString(16) +
        "," +
        value;
      cursor = comma + 1 + length;
    } else {
      let end = flightBytes.indexOf(10, cursor);
      if (end < 0) end = flightBytes.length - 1;
      adaptedFlight += adaptRecord(flightBytes.subarray(cursor, end + 1).toString());
      cursor = end + 1;
    }
  }
  html = html.replace(/<script>self\.__next_f\.push\(\[1,[\s\S]*?\]\)<\/script>/g, "");
  html = html
    .replace(/<script[^>]*src="[^"]*googletagmanager[^>]*><\/script>/g, "")
    .replace(/<link[^>]*googletagmanager[^>]*>/g, "");
  html = html.replace(
    /(<script[^>]*type="application\/ld\+json"[^>]*>)[\s\S]*?<\/script>/g,
    `$1${schema}</script>`,
  );
  for (const [from, to] of replacements) html = html.replaceAll(from, to);
  html = brandPaths(html);
  // Remove reference analytics bootstrap; no analytics from this preview.
  html = html.replace(/<script[^>]*>[\s\S]*?<\/script>/g, (script) =>
    /googletagmanager|G-92KBJ51L3T/.test(script) && !script.includes("self.__next_f") ? "" : script,
  );
  html = html.replaceAll(
    "https://www.googletagmanager.com/gtag/js?id=G-92KBJ51L3T",
    "/disabled-analytics.js",
  );
  html = html.replace(
    "</head>",
    '<link rel="icon" href="/logos/onlyagents.svg"><link rel="stylesheet" href="/onlyagents.css"></head>',
  );
  html = html.replace("</body>", '<script src="/onlyagents.js" defer></script></body>');
  html = html.replace(
    "</body>",
    `<script>self.__next_f.push(${JSON.stringify([1, adaptedFlight]).replaceAll("<", "\\u003c")})</script></body>`,
  );
  await mkdir(path.dirname(path.join(dist, output)), { recursive: true });
  await writeFile(path.join(dist, output), html);
  await writeFile(path.join(dist, output.replace(/\.html$/, ".rsc")), adaptedFlight);
}
await buildPage("index.html", "index.html");
for (const item of projects) await buildPage(`pages/${item.id}.html`, `pages/${item.id}.html`);
process.stdout.write("Built OnlyAgents with the reference motion runtime and local media.\n");
