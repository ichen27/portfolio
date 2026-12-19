import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { filterDestinations } from "../lib/search.mjs";
const root = path.resolve("out");
function files(dir) { return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? files(path.join(dir,e.name)) : [path.join(dir,e.name)]); }
const htmlFiles = files(root).filter(p => p.endsWith(".html"));
assert.equal(htmlFiles.filter(p => path.relative(root, p).startsWith(`work${path.sep}`)).length, 20, "All twenty case studies must export");
let localLinks = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file,"utf8");
  for (const [,raw] of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    if (!raw.startsWith("/") || raw.startsWith("//")) continue;
    const url = new URL(raw.replaceAll("&amp;","&"), "https://ivanzhchen.com");
    assert(!url.pathname.endsWith(".html"), `Link to the public directory URL instead of an HTML filename: ${raw}`);
    const target = path.join(root, decodeURIComponent(url.pathname));
    const resolved = fs.existsSync(target) && fs.statSync(target).isFile() ? target : path.join(target,"index.html");
    assert(fs.existsSync(resolved), `Broken local link in ${file}: ${raw}`);
    if (url.hash && resolved.endsWith(".html")) {
      const id = decodeURIComponent(url.hash.slice(1));
      assert(fs.readFileSync(resolved,"utf8").includes(`id="${id}"`), `Missing anchor ${raw}`);
    }
    localLinks++;
  }
}
const home=fs.readFileSync(path.join(root,"index.html"),"utf8");
const dialog = home.match(/<dialog[^>]*class="site-search"[^>]*>([\s\S]*?)<\/dialog>/)?.[1];
assert(dialog, "Homepage search must render");
const destinations = Array.from(dialog.matchAll(/<a href="(\/work\/([^/]+)\/)"[^>]*><span>([^<]+)<\/span><small>([^<]+)<\/small>/g),
  ([, href, slug, title, category]) => ({ href, slug, title, category }));
assert.equal(new Set(destinations.map(link => link.href)).size, 20);
for (const link of destinations) {
  for (const query of [link.href, link.slug, link.slug.replaceAll("-", " "), link.title.toUpperCase()]) {
    assert(filterDestinations(destinations, query).includes(link), "Missing search match for " + query);
  }
}
const sample = [{ title: "Slice OS", category: "Project", keywords: "Collaboration", href: "/work/slice-os/" }];
assert.deepEqual(filterDestinations(sample, "project COLLABORATION slice-os"), sample);
assert.deepEqual(filterDestinations(sample, "missing project"), []);
assert(home.includes("Ivan Chen") && home.includes('id="research"'));
assert(!home.includes("Available for Summer 2026"), "Stale availability must be removed");
assert.equal(fs.readFileSync("public/artifacts/chess-training.csv","utf8").trim().split("\n").length,62);
assert(fs.statSync("public/resume.pdf").size > 10000);
console.log(`Export verified: ${htmlFiles.length} pages, ${localLinks} local links/assets, 20 case studies, training data and resume.`);

const researchSlugs = ["handshake-benchmarks", "decision-models", "cad-kernel", "spatial-capture", "vision-training", "understudy", "swingscope"];
for (const slug of researchSlugs) {
  const html = fs.readFileSync(path.join(root, "work", slug, "index.html"), "utf8");
  assert(html.includes("<figure") && html.includes("<table") && html.includes("Download the recorded data"), `Research evidence missing: ${slug}`);
}
assert(!home.includes("Agent Queue") && !home.includes("agent-queue.png"));
assert(!fs.readFileSync(path.join(root, "work/agent-harnesses/index.html"), "utf8").includes("Agent Queue"));
assert(!fs.existsSync("public/artifacts/agent-queue.png"));
assert(!fs.existsSync(path.join(root, "artifacts/agent-queue.png")));
const trial = JSON.parse(fs.readFileSync("public/artifacts/agent-trial.json", "utf8"));
const advice = trial.arms.assisted.timeline;
assert.equal(advice.length, 40);
assert.equal(advice.filter(t => !t.advice_correct).length, 5);
assert(advice.find(t => t.event_id === "E17").advice_correct, "Score advice against acceptable actions, including the recovery event");
for (const arm of Object.values(trial.arms)) {
  assert.equal(arm.timeline.filter(t => t.correct).length, arm.counters.correct_actions);
}
const geometry = JSON.parse(fs.readFileSync("public/artifacts/geometry-validation.json", "utf8"));
assert.equal(geometry.rows.length, geometry.comparisons);
assert(geometry.rows.every(row => row.passed));
const splat = JSON.parse(fs.readFileSync("public/artifacts/splat-training.json", "utf8"));
assert.equal(splat.cleanup.input_splats - splat.cleanup.removed, splat.splats);
assert.equal(splat.metrics.at(-1).steps, splat.training_steps);
assert.equal(splat.heldout_views, 12);
console.log("Research evidence verified: seven illustrated studies, recorded results, correct action scoring, no Agent Queue association.");

const benchmark = JSON.parse(fs.readFileSync("public/artifacts/handshake-benchmarks.json", "utf8"));
assert.equal(benchmark.rows.length, benchmark.tasks);
assert.equal(new Set(benchmark.rows.map(r => r.task)).size, benchmark.tasks);
assert.equal(benchmark.rows.reduce((n, r) => n + r.attempts, 0), benchmark.attempts);
assert.equal(benchmark.rows.reduce((n, r) => n + r.solved, 0), benchmark.solved);
assert.equal(benchmark.rows.reduce((n, r) => n + r.not_solved, 0), benchmark.not_solved);
assert.deepEqual([benchmark.tasks, benchmark.attempts, benchmark.solved, benchmark.not_solved], [17, 85, 7, 78]);
assert.deepEqual(Array.from({length:6}, (_,i) => benchmark.rows.filter(r => r.solved === i).length), [13,1,3,0,0,0]);
for (const row of benchmark.rows) {
  assert.deepEqual(Object.keys(row).sort(), ["task", "attempts", "solved", "not_solved", "source_sha256", "category"].sort());
  assert.equal(row.attempts, row.solved + row.not_solved);
  assert.match(row.source_sha256, /^[a-f0-9]{64}$/);
}
const csv = fs.readFileSync("public/artifacts/handshake-benchmarks.csv", "utf8").trim().split(/\r?\n/).slice(1);
assert.equal(csv.length, benchmark.tasks);
csv.forEach((line, i) => assert.deepEqual(line.split(","), Object.values(benchmark.rows[i]).map(String)));
const benchmarkPage = fs.readFileSync(path.join(root, "work/handshake-benchmarks/index.html"), "utf8");
assert(benchmarkPage.includes("handshake-methods.svg") && benchmarkPage.includes("handshake-categories.svg"));
assert(benchmarkPage.includes("Local method comparisons") && benchmarkPage.includes("official evaluations"));
console.log("Handshake evidence verified: 17 anonymous records, 85 attempts, 7 solves, CSV/JSON agreement.");

const runtime = JSON.parse(fs.readFileSync("public/artifacts/decision-runtime.json", "utf8"));
assert.equal(runtime.rows.length, 60);
assert.equal(new Set(runtime.rows.map(r=>r.family)).size, 10);
for (const g of runtime.groups) {
 const rows = runtime.rows.filter(r=>r.family === g.family && r.mode === g.mode);
 assert.equal(rows.length, 2);
 assert.equal(rows.filter(r=>r.passed).length, g.passed);
 assert(Math.abs(rows.reduce((n,r)=>n+r.seconds,0)/2-g.mean_seconds)<1e-8);
 assert(Math.abs(rows.reduce((n,r)=>n+r.estimated_usd,0)/2-g.mean_estimated_usd)<1e-10);
}
for (const total of runtime.totals) {
 const rows = runtime.rows.filter(r=>r.mode===total.mode);
 assert.equal(rows.length, total.runs);
 assert.equal(rows.filter(r=>r.passed).length, total.passed);
 assert.equal(rows.reduce((n,r)=>n+r.model_calls,0),total.calls);
 assert(Math.abs(rows.reduce((n,r)=>n+r.estimated_usd,0)-total.estimatedUsd)<1e-10);
}
const categories = benchmark.categories;
assert.equal(categories.length, 11);
for(const c of categories) {
 const rows=benchmark.rows.filter(r=>r.category===c.category);
 assert.equal(rows.length,c.tasks);
 assert.equal(rows.reduce((n,r)=>n+r.solved,0),c.solved);
 assert.equal(rows.reduce((n,r)=>n+r.attempts,0),c.attempts);
}
for(const [route,label] of [["research","Research"],["development","Projects"],["experience","Experience"],["about","About me"]]) {
 const html=fs.readFileSync(path.join(root,route,"index.html"),"utf8");
 assert(html.includes('aria-current="page"') && html.includes(label));
 assert(html.includes(`href="/${route}/"`));
}
const development=fs.readFileSync(path.join(root,"development/index.html"),"utf8");
for(const title of ["ClearFlow","CuseSublets","Personal Inbox","Launchpad","Restaurant Call Agent","Enterprise Knowledge Base"]) assert(development.includes(title));
assert(!home.includes("advice") && !fs.readFileSync(path.join(root,"work/decision-models/index.html"),"utf8").includes("advice"));
console.log("Compared 60 runtime runs, 11 official problem categories, and verified four separate portfolio pages.");

const pageMarkup = route => fs.readFileSync(path.join(root,route,"index.html"),"utf8").split("</main>")[0].replaceAll("<!-- -->","");
const overview = pageMarkup("");
const studies = pageMarkup("research").split("<main")[1];
const visibleHome = overview.split("<main")[1];
assert(overview.includes('aria-label="Ivan Chen home"') && overview.includes('aria-current="page"'));
assert(visibleHome.includes('aria-label="Show photo"') && visibleHome.includes('src="/ivan-ink.webp"'));
assert(fs.statSync(path.join(root, "ivan-chen.png")).size > 1000, "Photo toggle requires the original portrait");
assert(visibleHome.includes('aria-label="Pause skill rows"'));
assert.equal((visibleHome.match(/<article class="work-row/g) ?? []).length, 4);
assert.equal((pageMarkup("development").match(/<article class="work-row/g) ?? []).length, 13);
assert(visibleHome.includes('class="months"'), "Contribution grid needs month labels");
const profile = visibleHome.match(/<header class="profile">([\s\S]*?)<\/header>/)?.[1];
assert(profile?.includes("Syracuse University") && !profile.includes("/work/"), "Keep the profile independent of any single project");
assert(!visibleHome.includes('class="intro-notes"'), "Keep the homepage introduction compact");
const sliceStudy = pageMarkup("work/slice-os").split('<article class="case-study">')[1];
const launcher = sliceStudy.match(/<section id="demo".*?<\/section>/s)?.[0];
assert(launcher && launcher.includes('aria-label="Search apps"'), "Slice OS must open on the launcher");
for (const label of ["Your apps", "Slice apps", "Shared with you", "New app", "Slice Wiki", "Interview Scheduling"]) {
  assert(launcher.includes(label), `Missing Slice launcher entry: ${label}`);
}
for (const href of ["https://sliceos.app/", "https://github.com/sliceconsultingsu/slice-launcher"]) {
  assert(sliceStudy.includes(`href="${href}"`), "Missing Slice platform link");
}
for (const index of [visibleHome,development,pageMarkup("experience")]) {
  assert(index.includes("Try the launcher") && index.includes('href="/work/slice-os/#demo"'));
}
for (const file of ["workspace-blank-desktop","workspace-desktop","workspace-saved-desktop","share-roles-desktop","history-desktop"]) {
  assert(fs.statSync(path.join(root, "showcase/slice", file + ".png")).size > 1000, "Missing Slice screen: " + file);
}
console.log("Checked Slice OS launcher, app examples, screenshots and links.");
const award = visibleHome.indexOf("Cloudflare Global Intern Hackathon");
assert(award >= 0 && award < visibleHome.indexOf('id="experience"'), "Lead with the Cloudflare award");
assert(visibleHome.includes("Winner · 2026") && visibleHome.includes('href="/work/flarenet/"'));
assert(pageMarkup("experience").includes("240 interns across five cities"));
assert(visibleHome.includes("125 problems solved") && visibleHome.includes("NeetCode 250 · 58 solved"));
assert(visibleHome.includes(benchmark.tasks+" archived tasks · "+benchmark.attempts+" attempts · "+benchmark.solved+" solves"));
const featured = ["understudy", "swingscope", "restaurant-ordering", "slice-os"];
const projectRows = html => Array.from(html.matchAll(/<h3><a href="\/work\/([^/]+)\/"/g), match => match[1]);
assert.deepEqual(projectRows(visibleHome.split('id="development"')[1].split("</section>")[0]), featured);
assert(!visibleHome.includes("agent-harnesses"), "Nightshift belongs in the full project index");
assert.equal(projectRows(pageMarkup("development")).at(-1), "agent-harnesses");
for (const slug of [...featured,"clearflow"]) {
  assert(visibleHome.includes(`href="/work/${slug}/"`), `Missing selected project: ${slug}`);
  assert(development.split("<main")[1].includes(`href="/work/${slug}/"`));
}
for (const [slug, clips] of Object.entries({
  "understudy":["arm","teacher"],"swingscope":["golf"],"restaurant-ordering":["mei"],"vision-training":["checkers"],"clearflow":["clearflow"],"knowledge-base":["knowledge"]
})) {
  const article = pageMarkup("work/"+slug);
  for (const name of clips) {
    const video = article.match(/<video[^>]*>/g)?.find(tag=>tag.includes(`src="/showcase/${name}.mp4"`));
    assert(video && video.includes("controls") && video.includes('preload="none"') && !video.includes("autoplay"));
    assert(video.includes(`poster="/showcase/${name}.jpg"`) && article.includes(`id="${name}-caption"`));
    assert.equal(fs.readFileSync(path.join(root, "showcase", name+".mp4")).toString("ascii",4,8),"ftyp");
  }
}
const pickup = JSON.parse(fs.readFileSync("public/showcase/pickups.json","utf8"));
assert.deepEqual(pickup.hardware.map(r=>[r.attempts,r.held]), [[1,1],[6,4],[3,2]]);
const flight = JSON.parse(fs.readFileSync("public/showcase/flight.json","utf8"));
assert.deepEqual([flight.shots, flight.date_groups], [274,6]);
for (const model of Object.values(flight.pooled)) {
  const carry = model.carry_yd.mean_abs.toFixed(2);
  const side = model.carry_side_yd.mean_abs.toFixed(2);
  assert(studies.includes(carry) && pageMarkup("work/swingscope").includes(`<td>${carry}</td><td>${side}</td>`));
}
console.log("Verified award placement, project links, seven captioned videos, practice and model results.");
const dialog = overview.match(/<dialog .*?<\/dialog>/s)?.[0];
assert(dialog && overview.includes('aria-keyshortcuts="Meta+k Control+k"'));
assert(overview.includes('aria-label="Toggle light and dark mode"'));
assert.equal(overview.match(/<details>/g)?.length, 3);
for (const slug of fs.readdirSync(path.join(root, "work"))) {
  assert(dialog.includes(`href="/work/${slug}/"`), `Missing search entry for ${slug}`);
}
const projectIndex = pageMarkup("development").split("<main")[1];
let experiments = 0;
for (const slug of fs.readdirSync(path.join(root,"work"))) {
  const article = pageMarkup("work/"+slug).split('<article class="case-study">')[1];
  const demo = article.match(/<section id="demo".*?<\/section>/s)?.[0];
  assert(demo && /<video |class="lab"/.test(demo), `Missing demo: ${slug}`);
  if (demo.includes('class="lab"')) {
    assert(/<select|<input|<button/.test(demo), `No controls: ${slug}`);
    experiments++;
  }
  for (const id of ["demo","article","opening","analysis"]) {
    assert(article.includes(`href="#${id}"`) && article.includes(`id="${id}"`), `Missing section ${slug}/${id}`);
  }
  for (const [,id] of article.matchAll(/href="#([^"]+)"/g)) assert(article.includes(`id="${id}"`), `Broken anchor: ${slug}#${id}`);
  assert(article.includes('class="read-next"'));
  const index = slug.startsWith("cloudflare-") || slug === "flarenet"
    ? pageMarkup("experience").split("<main")[1] : projectIndex + studies;
  assert(index.includes(`href="/work/${slug}/#demo"`), `Missing demo shortcut: ${slug}`);
}
assert.equal(experiments, 15);
const simulatorLinks = pageMarkup("work/swingscope").match(/href="\/showcase\/flight\/"/g);
assert.equal(simulatorLinks?.length, 2, "Both SwingScope launch links must use the public directory URL");
assert(fs.readFileSync(path.join(root,"showcase/flight/index.html"),"utf8").includes("Spin axis"));
console.log("Checked 20 articles, demo links, navigation, 15 interactive exhibits and flight simulator.");
const calendar = JSON.parse(fs.readFileSync("lib/activity.json", "utf8"));
assert.equal(new Date(calendar.start).getUTCDay(), 0);
assert.equal(calendar.days.length, 1 + (Date.parse(calendar.end) - Date.parse(calendar.start)) / 86400000);
assert(calendar.days.length >= 365 && calendar.days.length <= 371);
assert(calendar.days.every(([count, level]) => Number.isInteger(count) && count >= 0 && Number.isInteger(level) && level >= 0 && level <= 4));
assert.equal(calendar.days.reduce((sum,[count]) => sum + count, 0), calendar.total);
assert.deepEqual([...overview.matchAll(/data-level="(\d)"/g)].map(m => Number(m[1])), calendar.days.map(([, level]) => level));
console.log("Verified profile controls, all search destinations and the public activity snapshot.");
for (const id of ["work", "research", "development", "experience", "about"]) {
  assert(overview.includes(`id="${id}"`), `Missing homepage section #${id}`);
}
for (const target of ["work/restaurant-ordering/", "work/handshake-benchmarks/", "resume.pdf"]) {
  assert(overview.includes(`href="/${target}"`), `Missing featured link to ${target}`);
}
assert(overview.includes("15 handicap") && overview.includes("Cloudflare"));
assert(overview.indexOf('id="main"') > overview.indexOf("</nav>"), "Skip link must bypass navigation");
for (const slug of researchSlugs) assert(studies.includes(`href="/work/${slug}/"`));
for (const slug of ["cloudflare-metrics", "cloudflare-forecasting"]) {
  const page = pageMarkup(`work/${slug}`);
  assert(page.includes('class="back-link"><a href="/experience/"'), `Incorrect return link for ${slug}`);
}
const methods = JSON.parse(fs.readFileSync("public/artifacts/handshake-methods.json","utf8"));
for (const page of [overview, studies]) {
  const trialTable = page.match(/<table class="chart trials".*?<\/table>/s)[0];
  const counts = [...trialTable.matchAll(/class="attempts">.*?<span>(\d+\/\d+)<\/span>/g)].map(m => m[1]);
  assert.deepEqual(counts, methods.rows.flatMap(row => [row.before, row.after].map(v => `${v.solved}/${v.total}`)));
}
for (const total of runtime.totals) assert(studies.includes(total.estimatedUsd.toFixed(4)));
assert(studies.includes(splat.cleaned_metrics.psnr.toFixed(2)) && studies.includes(splat.cleaned_metrics.ssim.toFixed(4)));
assert(!studies.includes("NaN") && studies.includes("82.16%"));
console.log("Homepage, study comparisons, published data and experience navigation verified.");

const book = pageMarkup("book");
assert(overview.includes('href="/book/"'), "Missing book entry");
assert(book.includes('href="/"') && book.includes('href="/resume.pdf"'));
const pages = [...book.matchAll(/<section class="leaf" id="page-(\d+)"[^>]*>/g)];
assert.deepEqual(pages.map(match => Number(match[1])), Array.from({ length: 12 }, (_, i) => i + 1));
assert(pages.slice(0, 2).every(([tag]) => !tag.includes("hidden")));
assert(pages.slice(2).every(([tag]) => tag.includes("hidden") && tag.includes("inert")));
for (const n of [3, 5, 7, 9, 11]) assert(book.includes(`href="#page-${n}"`), `Missing chapter ${n}`);
for (const { label, before, after } of methods.rows) {
  assert(book.includes(`<th scope="row">${label}</th><td>${before.solved}/${before.total}</td><td>${after.solved}/${after.total}</td>`));
}
assert(book.includes('href="/work/restaurant-ordering/"') && book.includes('href="/work/understudy/"') && book.includes("FlareNet"));
console.log("Verified 12 book pages, five chapter jumps, study data and links back to the portfolio.");
