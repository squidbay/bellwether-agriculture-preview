// Writes the preview site (plain HTML, no dependencies): node tools/build.mjs
// Wording is the approved P1 copy v2 (Canva DAHac0HPoJI), unchanged. [Bracketed text] is wording that still waits on
// the customer and is shown as a labelled placeholder. No claim is made that a form sends anything.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
// content hash of a shipped asset, used as ?v= so a changed file is never served stale from cache
const ver = (rel) => createHash('sha256').update(readFileSync(join(ROOT, rel))).digest('hex').slice(0, 8);
const CSS_V = ver('assets/css/site.css'), JS_V = ver('assets/js/site.js');
// Social pages. Leave a URL empty until Bellwether confirms the real page; the icon then shows as a preview placeholder.
const SOCIAL = { facebook: '', instagram: '' };
const icon = {
  facebook: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M13.5 20v-7h2.4l.4-2.8h-2.8V8.6c0-.8.3-1.4 1.5-1.4h1.4V4.7c-.3 0-1.1-.1-2-.1-2.1 0-3.5 1.3-3.5 3.6v2H8.5V13h2.4v7" stroke-linejoin="round"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>'
};
const social = () => `<div class="social"><span class="social-label">Follow along</span>${['facebook', 'instagram'].map((k) => `<a class="social-link" href="${SOCIAL[k] || '#'}"${SOCIAL[k] ? ' rel="noopener" target="_blank"' : ' data-pending="1"'} aria-label="Bellwether Agriculture on ${k[0].toUpperCase() + k.slice(1)}">${icon[k]}</a>`).join('')}${SOCIAL.facebook && SOCIAL.instagram ? '' : '<span class="social-note">' + t('[page links to come]') + '</span>'}</div>`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// [bracketed] text -> visible placeholder
const t = (s) => esc(s).replace(/\[([^\]]+)\]/g, '<span class="todo">[$1]</span>');
const ph = (label, cls = '') => `<div class="ph ${cls}" role="img" aria-label="Photograph to come: ${esc(label)}"><span>Photograph to come:<br>${esc(label)}</span></div>`;
const phMap = (label) => `<div class="ph" role="img" aria-label="Map to come: ${esc(label)}"><span>Map to come:<br>${esc(label)}</span></div>`;

const NAV = [
  ['meet-dave', 'Meet Dave'], ['the-program', 'The Program'], ['soil-testing', 'Soil Testing'],
  ['results', 'Results'], ['landowners', 'Landowners'], ['cost-share-help', 'Cost-Share Help'],
];
const SITE = 'Bellwether Agriculture';
// Link-preview card (Open Graph / Twitter): absolute URLs, one 1200x630 image per page in assets/img/og/.
const ORIGIN = 'https://squidbay.github.io/bellwether-agriculture-preview/';
const DEFAULT_DESC = 'Bellwether Agriculture: an independent Ag Spectrum / Maximum Farming System dealer in Lebanon, Indiana. Preview for review.';

function layout({ slug, title, cta, body, bar, desc }) {
  const up = slug === '' ? '' : '../';
  const link = (s) => (s === '' ? up || './' : `${up}${s}/`);
  const nav = NAV.map(([s, label]) => `<li><a href="${link(s)}"${s === slug ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  const fullTitle = title ? `${title} · ${SITE}` : `${SITE} · Lebanon, Indiana`;
  const ogDesc = desc || DEFAULT_DESC;
  const ogImage = `${ORIGIN}assets/img/og/${slug || 'home'}.png`;
  const ogAlt = `Bellwether Agriculture logo beside the words "${slug ? title : 'What really drives your yield?'}", over a green band reading Independent Ag Spectrum / Maximum Farming System dealer, Lebanon, Indiana`;
  const footLinks = [...NAV, ['book-a-call', 'Book a Call'], ['privacy', 'Privacy policy']].map(([s, label]) => `<li><a href="${link(s)}">${label}</a></li>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(DEFAULT_DESC)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(ogDesc)}">
<meta property="og:url" content="${ORIGIN}${slug ? `${slug}/` : ''}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(ogDesc)}">
<meta name="twitter:image" content="${ogImage}">
<link rel="icon" href="data:,">
<link rel="preload" href="${up}assets/fonts/barlow-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" type="image/png" sizes="32x32" href="${up}assets/img/icon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="${up}assets/img/icon-192.png">
<link rel="apple-touch-icon" href="${up}assets/img/apple-touch-icon.png">
<link rel="stylesheet" href="${up}assets/css/site.css?v=${CSS_V}">
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
<header class="site-header"><div class="wrap">
<a class="brand" href="${link('')}"><img src="${up}assets/img/bellwether-logo.png" width="150" height="91" alt="Bellwether Agriculture, leading to greener pastures"></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
<ul class="nav" id="site-nav">${nav}<li class="nav-book"><a href="${link('book-a-call')}"${slug === 'book-a-call' ? ' aria-current="page"' : ''}>Book a Call</a></li></ul>
<a class="btn header-cta" href="${link('book-a-call')}">${esc(cta)}</a>
</div></header>
<main id="main">
${body(link)}
</main>
<footer class="site-footer"><div class="wrap">
<div class="footer-grid">
<div><img class="flogo" src="${up}assets/img/bellwether-logo-cream.png" width="170" height="103" alt="Bellwether Agriculture"><p style="margin-top:14px">Bellwether Agriculture · Independent Ag Spectrum / Maximum Farming System dealer · Lebanon, Indiana</p><p>${t('[phone]')} · ${t('[email]')}</p>${social()}</div>
<div><ul>${footLinks}</ul></div>
<div><div class="mf-logo"><img src="${up}assets/img/maximum-farming-logo-cream.png" width="210" height="36" alt="Maximum Farming"></div></div>
</div>
<p class="footer-fine">Preview for review. Nothing on this page forms an offer, and nothing you type here is sent.</p>
</div></footer>
<div class="bar"><span>${esc(bar)}</span><a class="btn" href="${link('book-a-call')}">Book a call</a></div>
<script src="${up}assets/js/site.js?v=${JS_V}" defer></script>
</body>
</html>
`;
}

const cta = (link, heading, sub, label) => `<section class="cta-block block"><div class="wrap"><h2>${t(heading)}</h2>${sub ? `<p class="lede" style="margin-inline:auto">${t(sub)}</p>` : ''}<div class="cta-row"><a class="btn" href="${link('book-a-call')}">${esc(label)}</a></div></div></section>`;
const hero = (h1, paras, label, link, photo, small) => `<section class="hero"><div class="wrap"><div><h1>${t(h1)}</h1>${paras.map((p) => `<p class="lede">${t(p)}</p>`).join('')}<div class="cta-row"><a class="btn" href="${link('book-a-call')}">${esc(label)}</a>${small ? `<span class="small-line">${t(small)}</span>` : ''}</div></div><div>${photo}</div></div></section>`;
const cards = (items, cls) => `<div class="grid ${cls}">${items.map(([h, p]) => `<div class="card"><h3>${t(h)}</h3><p>${t(p)}</p></div>`).join('')}</div>`;

const pages = [];

pages.push({ slug: '', desc: 'Build a crop-production approach around your soil, your fields and how you farm - not one product at a time.', title: '', cta: 'Book a 20-minute call', bar: 'Bring your last soil test', body: (link) => `
${hero('What really drives your yield?', ['Build a crop-production approach around your soil, your fields and how you farm - not one product at a time.'], 'Book a 20-minute call', link, ph('Dave working with a farmer / soil probe'), 'Bring your last soil test. Twenty minutes.')}
<section class="band"><div class="wrap"><h2>From your soil test to your farm plan</h2><div class="grid g5">${[
  ['Step 01', 'Find', 'You see Bellwether through search, social media or a referral.'],
  ['Step 02', 'Learn', 'The site explains the system and why the farm comes first.'],
  ['Step 03', 'Talk', 'You request a 20-minute conversation with Dave.'],
  ['Step 04', 'Visit', 'Dave reviews the farm, fields, soil and goals.'],
  ['Step 05', 'Build', 'Dave develops a farm-specific approach and follows up.'],
].map(([k, h, p]) => `<div class="card"><span class="kicker">${k}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>
<section class="block"><div class="wrap two"><div><h2>One system, not a shelf of products.</h2><p>The Maximum Farming System brings soil testing, nutrient decisions, timing and field practices together as a single approach to crop production. Bellwether Agriculture is an independent Ag Spectrum / Maximum Farming System dealer serving farmers across Indiana.</p></div><div class="logo-panel"><img src="assets/img/maximum-farming-logo.png" width="340" height="58" alt="Maximum Farming"></div></div></section>
<section class="block"><div class="wrap two"><blockquote class="quote"><p>${t("\"[Sunny's approved words about working with Dave and the system]\"")}</p><footer>${t('Sunny · [County], Indiana')}</footer></blockquote>${ph('Sunny, permission required', 'wide')}</div></section>
<section class="block"><div class="wrap two"><div>${phMap('Indiana, Lebanon, Boone County marker')}</div><div><h2>Based in Lebanon. Serving farms throughout Indiana.</h2><p>Bellwether Agriculture works with farmers across the state, from Boone County out.</p></div></div></section>
${cta(link, 'Is your fertility program built for your soil types and how you farm?', "Bring your last soil test. Let's talk for 20 minutes.", 'Book a 20-minute call')}` });

pages.push({ slug: 'meet-dave', desc: 'Dave Myers is an independent Ag Spectrum / Maximum Farming System dealer based in Lebanon, Indiana. He works alongside the farmers who operate the ground.', title: 'Meet Dave', cta: 'Talk with Dave', bar: 'Start with what you see', body: (link) => `
${hero('A conversation with someone who knows Indiana fields.', ['I start by listening to what you see on your own farm, then use soil testing and a systems approach to help us ask better questions.', 'Dave Myers is an independent Ag Spectrum / Maximum Farming System dealer based in Lebanon, Indiana. He works alongside the farmers who operate the ground.'], 'Talk with Dave', link, ph('Dave portrait'))}
<section class="block"><div class="wrap two"><div><h2>Why Bellwether?</h2><p>A bellwether leads the flock. For the Myers family, who raise and show sheep, it is a reminder to be steady, keep learning and help farmers think about where their operation is headed.</p></div>${ph('family sheep (optional)')}</div></section>
<section class="block"><div class="wrap"><h2>Quick facts</h2><dl class="facts">${[
  ['Based in', 'Lebanon, Boone County, Indiana'], ['Works with', 'Farmers and landowners throughout Indiana'],
  ['Approach', 'Maximum Farming System: a systems approach to crop production'], ['Education', '[Purdue University — degree and year once confirmed]'],
  ['Professional credentials', '[Listed once confirmed]'], ['Community', '[Once confirmed]'],
].map(([k, v]) => `<div><dt>${k}</dt><dd>${t(v)}</dd></div>`).join('')}</dl></div></section>
<section class="block"><div class="wrap"><h2>What working together looks like</h2>${cards([
  ['First call', 'Twenty minutes on your ground, your soil test and what you want to understand.'],
  ['Field visit', 'Dave walks the fields with you and looks at drainage, soil and history.'],
  ['Soil sampling', 'A baseline for the fields, pulled with the plan in mind.'],
  ['Follow-up', 'A farm-specific approach, reviewed with you and adjusted as the season goes.'],
], 'g4')}</div></section>
<section class="block"><div class="wrap grid g3">${ph('Dave in a field')}${ph('Dave and Hannah')}${ph("crops from Dave's files")}</div></section>
${cta(link, 'Start with what you see on your farm.', '', 'Talk with Dave')}` });

pages.push({ slug: 'the-program', desc: 'The Maximum Farming System brings soil testing, nutrient decisions, timing and field practices together as a single approach to crop production.', title: 'The Program', cta: 'See if it fits your farm', bar: 'See if it fits your farm', body: (link) => `
${hero('Your crop program should fit your ground.', ['The Maximum Farming System brings soil testing, nutrient decisions, timing and field practices together as a single approach to crop production.'], 'See if it fits your farm', link, ph('soil profile / crop-vs-crop-edge comparison'))}
<section class="block"><div class="wrap"><h2>The parts of one system</h2>${cards([
  ['Soil', 'What the soil test says about the ground you have.'], ['Drainage', 'Water and soil conditions come before nutrient decisions.'],
  ['Nutrient balance', 'Rate, timing and placement, decided together.'], ['Growth stages', 'What the plant needs early, and what changes before pollination.'],
], 'g4')}</div></section>
<section class="band"><div class="wrap two"><div><h2>Sampling and observation</h2><p>A soil test gives the baseline. Walking the field adds what a lab can't see: drainage, history, how the ground is farmed. The approach is built from both.</p></div>${ph('Dave sampling / labeled soil core')}</div></section>
<section class="block"><div class="wrap two top"><div><h2>The research behind it</h2><ul class="links"><li>${t('[Ag Spectrum technical sheet — approved for use]')}</li><li>${t('[MF Edge article]')}</li><li>${t('[MF Edge article]')}</li></ul><p style="margin-top:10px">${t('Titles and links to be supplied.')}</p></div><div class="logo-panel"><div><img src="../assets/img/maximum-farming-logo.png" width="340" height="58" alt="Maximum Farming" style="margin:0 auto 14px"><p style="margin:0">Bellwether Agriculture is an independent Ag Spectrum / Maximum Farming System dealer. Research materials on this page are published by Ag Spectrum and used with approval.</p></div></div></div></section>
<section class="block"><div class="wrap"><div class="card"><h3>What happens if it fits</h3><p>You request a 20-minute call. Dave asks about acres, crops, county and your current program, then you talk through your soil test. If a farm review makes sense, you set a time for Dave to visit the fields.</p></div></div></section>
${cta(link, 'Does the system fit your farm?', '', 'See if it fits your farm')}` });

pages.push({ slug: 'soil-testing', desc: 'Have a soil report from Dave, a co-op or another source? A conversation about the numbers can reveal which questions to ask next.', title: 'Soil Testing', cta: 'Discuss your soil test', bar: 'Discuss your soil test', body: (link) => `
${hero('Your last soil test is a place to start.', ['Have a soil report from Dave, a co-op or another source? A conversation about the numbers can reveal which questions to ask next.'], 'Discuss your soil test', link, ph('Dave sampling / labeled soil core'))}
<section class="block"><div class="wrap">${cards([
  ['What a report measures', 'pH, organic matter, phosphorus, potassium, cation balance and more, for the area each sample represents.'],
  ['What it cannot settle alone', 'Drainage, field history, timing and how the ground is farmed. Those come from the field and the farmer.'],
], 'g2')}</div></section>
<section class="band"><div class="wrap two"><div><h2>Fall is sampling season</h2><p>After harvest there is time to pull samples, read the results and plan before spring. The same field can read differently by depth and location, so where and how samples are pulled matters.</p></div>${ph('harvested field, sampling')}</div></section>
<section class="block"><div class="wrap"><h2>How Dave approaches sampling</h2>${cards([
  ['1', 'Talk through the test you already have'], ['2', 'Decide together whether fresh samples would help'],
  ['3', 'Sample with the plan in mind: depth, grouping, location'], ['4', 'Review the results with you and set the next step'],
], 'g4')}</div></section>
<section class="block"><div class="wrap"><div class="card"><h3>Bring any soil test to the call.</h3><p>Whether it came from a co-op, the state program or Dave, it's a good place to begin. Have it handy for the 20-minute conversation. ${t('[When secure document exchange is in place, this section will also offer a way to send it ahead.]')}</p></div></div></section>
${cta(link, "Let's read your numbers together.", '', 'Discuss your soil test')}` });

pages.push({ slug: 'results', desc: 'Hear from farmers who worked with Dave and why the approach mattered on their ground.', title: 'Results', cta: 'Talk about your farm', bar: 'Talk about your farm', body: (link) => `
${hero('Real farmers. Real decisions. A system behind the work.', ['Hear from farmers who worked with Dave and why the approach mattered on their ground.'], 'Talk about your farm', link, ph('farmers and fields, from Dave\'s files'))}
<section class="block"><div class="wrap"><h2>Testimonials</h2><div class="grid g2">
<blockquote class="quote"><p>${t('"[Sunny\'s approved words]"')}</p><footer>${t('Sunny · [County], Indiana · [Disclosure of any material connection]')}</footer></blockquote>
<blockquote class="quote"><p>${t('"[Approved testimonial]"')}</p><footer>${t('[Name] · [County], Indiana')}</footer></blockquote>
<blockquote class="quote"><p>${t('"[Approved testimonial]"')}</p><footer>${t('[Name] · [County], Indiana')}</footer></blockquote>
</div></div></section>
<section class="block"><div class="wrap"><h2>Each story</h2>${cards([
  ['The problem', '[What the farmer was trying to solve, in their words]'], ['Why they trusted Dave', '[In their words]'],
  ['The system used', '[Which parts of the approach were applied: sampling, drainage, timing, growth-stage decisions]'],
], 'g3')}</div></section>
<section class="band"><div class="wrap"><h2>Measured, with limits</h2><p>Where numbers appear, they come with the field, the period, the baseline and what was observed. Every farm is different and results depend on soils, weather and management. No yield promises.</p></div></section>
${cta(link, 'Have a similar conversation about your farm.', '', 'Talk about your farm')}` });

pages.push({ slug: 'landowners', desc: 'If you own farmland in Indiana, Bellwether can help start a practical conversation about how the soil is being cared for.', title: 'Landowners', cta: 'Discuss your ground', bar: 'Discuss your ground', body: (link) => `
${hero('Good stewardship starts with understanding the ground.', ['If you own farmland in Indiana, Bellwether can help start a practical conversation about how the soil is being cared for.'], 'Discuss your ground', link, ph('farmland, from Dave\'s files'))}
<section class="block"><div class="wrap"><div class="card"><h3>On the same side as your operator</h3><p>Dave works alongside the farmer who operates the ground. The aim is one conversation all three of you can have, not a second opinion that undercuts anyone.</p></div></div></section>
<section class="block"><div class="wrap"><h2>Soil trends</h2>${cards([
  ['A baseline', 'A soil test shows where the ground stands today.'], ['A trend', 'Repeated over years, it shows whether the soil is being built up or drawn down.'],
  ['The next generation', 'A record the family can hand on with the land.'],
], 'g3')}</div></section>
<section class="band"><div class="wrap"><h2>What helps before a visit</h2><div class="grid g4">${[
  ['The ground', 'Acres, location, how it is farmed today'], ['Soil tests', 'Any you or your operator already have'],
  ['History', 'Drainage work, tile, past practices if known'], ['Goals', 'What long-term looks like to your family'],
].map(([h, p]) => `<div class="card"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>
<section class="block"><div class="wrap"><h2>Questions to ask together with the tenant</h2><ol class="steps"><li>What is the soil test telling us about this ground?</li><li>Where is drainage limiting what the field can do?</li><li>What would we want the next test to show?</li><li>What does a longer-term plan look like for both of us?</li></ol></div></section>
${cta(link, "Let's talk about the long run.", '', 'Discuss your ground')}` });

pages.push({ slug: 'cost-share-help', desc: 'Indiana NRCS programs may help eligible producers implement conservation practices. Dave can help you understand which soil questions are worth taking to NRCS.', title: 'Cost-Share Help', cta: 'Talk before you apply', bar: 'Talk before you apply', body: (link) => `
${hero('Could a conservation program support your next step?', ['Indiana NRCS programs may help eligible producers implement conservation practices. Dave can help you understand which soil questions are worth taking to NRCS.'], 'Talk before you apply', link, ph('conservation practice on working land'))}
<section class="block"><div class="wrap"><div class="card"><h3>Who decides</h3><p>Eligibility, project scope and contract amounts are determined by you and NRCS. Bellwether Agriculture does not file applications, award funds or decide eligibility. Your county NRCS office is the authority.</p></div></div></section>
<section class="block"><div class="wrap"><h2>Two programs</h2>${cards([
  ['EQIP · Environmental Quality Incentives Program', 'Financial and technical help to implement specific conservation practices on working land.'],
  ['CSP · Conservation Stewardship Program', 'Support for producers who maintain and build on conservation across the whole operation.'],
], 'g2')}</div></section>
<section class="band"><div class="wrap two top"><div><h2>Application cutoff</h2><p><strong>December 18, 2026</strong> — Indiana NRCS FY2027 application cutoff, EQIP and CSP</p><p>Applications are accepted year-round; later applications may enter a later funding cycle. Ask early so your records are in order.</p></div><div><h2>Ask NRCS what counts.</h2><p>Farmers may already be doing some of the work. Ask the county office which eligible improvements or additional activities count toward a scenario. Current practices do not automatically qualify.</p></div></div></section>
<section class="block"><div class="wrap"><h2>How nutrient management is described</h2><p>Indiana's practice guide describes nutrient management (Practice 590) in scenarios, from basic soil testing with one management change, through prescription and precision approaches, to adaptive on-farm trials. Each has its own requirements.</p>${cards([
  ['Basic nutrient management', 'Published FY2026 EQIP guide rate: $32.20 / acre'], ['Prescription nutrient efficiency', 'Published FY2026 EQIP guide rate: $50.19 / acre'],
  ['Precision nutrient application', 'Published FY2026 EQIP guide rate: $87.94 / acre'], ['Adaptive nutrient management', 'Published FY2026 EQIP guide rate: $2,580.88 per eligible field/plot'],
], 'g4')}<p style="margin-top:16px;color:var(--gray-dark)">Source: 2026 Indiana Conservation Program Practice User Guide, February 20, 2026, pp. 103, 105, 107 and 111. These are FY2026 published practice rates for EQIP-related scenarios, not automatic CSP payments, not FY2027 awards, and not an estimate of what any farmer will receive. NRCS rules and contract terms control.</p></div></section>
<section class="block"><div class="wrap two top"><div><h2>Before you go to the county office</h2><ul class="links"><li>Farm number (FSA)</li><li>AD-1026 · highly erodible land / wetland</li><li>${t('[Remaining items of this list to be confirmed]')}</li><li>Your soil tests</li><li>Field maps and current practices</li><li>Appointment with your county office to set a time</li></ul></div><div><h2>Official links</h2><ul class="links"><li><a href="https://www.nrcs.usda.gov/application-cutoff-dates">NRCS application cutoff dates — nrcs.usda.gov/application-cutoff-dates</a></li><li><a href="https://www.farmers.gov">Find your county USDA service center — farmers.gov</a></li><li><a href="https://www.nrcs.usda.gov">FY2026 Indiana EQIP Practice User Guide — nrcs.usda.gov</a></li><li><a href="https://www.nrcs.usda.gov">Indiana Conservation Stewardship Program · Indiana — nrcs.usda.gov</a></li></ul></div></div></section>
${cta(link, 'Talk through your soil tests before you apply.', '', 'Talk before you apply')}` });

pages.push({ slug: 'book-a-call', desc: "Tell Dave what you grow, where your fields are and what you would like to understand. He'll get back to you to set a time.", title: 'Book a Call', cta: 'Book a Call', bar: 'Bring your last soil test', body: () => `
<section class="hero"><div class="wrap" style="grid-template-columns:1fr"><div><h1>Twenty minutes to start with your farm.</h1><p class="lede">Tell Dave what you grow, where your fields are and what you would like to understand. He'll get back to you to set a time.</p><p>Prefer to call or text? ${t('[Phone, once confirmed]')} ${t('[Email, once confirmed]')}</p></div></div></section>
<section class="block"><div class="wrap two top"><div><h2>Request a 20-minute call</h2>
<form class="req" id="request-form" action="#" method="get" novalidate>
<div><label for="acres">How many acres are you farming? <span class="hint">e.g. 400</span></label><input id="acres" name="acres" type="text" inputmode="numeric" autocomplete="off"></div>
<div><label for="crops">What crops are you growing this year? <span class="hint">Corn, soybeans…</span></label><input id="crops" name="crops" type="text" autocomplete="off"></div>
<div><label for="county">What county are your fields in? <span class="hint">Boone</span></label><input id="county" name="county" type="text" autocomplete="off"></div>
<div><label for="program">What does your fertility program look like today? <span class="hint">A sentence or two is plenty</span></label><textarea id="program" name="program"></textarea></div>
<div><label for="name">Your name</label><input id="name" name="name" type="text" autocomplete="name"></div>
<div><label for="how">Best way to reach you</label><select id="how" name="how"><option>Phone</option><option>Text</option><option>Email</option></select></div>
<div><label for="contact">Phone or email</label><input id="contact" name="contact" type="text" autocomplete="off"></div>
<div><label for="times">Best times for a call <span class="hint">Mornings, after chores, evenings…</span></label><input id="times" name="times" type="text" autocomplete="off"></div>
<div><button class="btn" type="submit">Request a 20-minute call</button></div>
</form>
<p class="form-note" id="form-note" role="status" tabindex="-1" hidden></p>
<p style="margin-top:18px;color:var(--gray-dark)">A request is not a confirmed appointment. Dave confirms the time with you.</p></div>
<div><h2>What happens after the request</h2><ol class="steps"><li>You get a note that the request arrived</li><li>Dave reads your four answers</li><li>Dave confirms a time with you</li><li>Twenty minutes on your ground, your soil test and your questions</li></ol></div></div></section>` });

pages.push({ slug: 'privacy', title: 'Privacy policy', cta: 'Book a 20-minute call', bar: 'Bring your last soil test', body: () => `
<section class="hero"><div class="wrap" style="grid-template-columns:1fr"><div><h1>Privacy policy</h1><p class="lede">${t('[Privacy policy wording to come.]')}</p><p>This preview collects nothing: the request form on the Book a Call page does not send what you type to anyone.</p></div></div></section>` });

for (const p of pages) {
  const file = join(ROOT, p.slug, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(p));
}
writeFileSync(join(ROOT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
writeFileSync(join(ROOT, '404.html'), layout({ slug: '', title: 'Page not found', cta: 'Book a 20-minute call', bar: 'Bring your last soil test', body: (link) => `<section class="hero"><div class="wrap" style="grid-template-columns:1fr"><div><h1>That page is not here.</h1><p class="lede"><a href="${link('')}">Back to the Bellwether home page</a></p></div></div></section>` }).replace(/(src|href)="(\.\/)?(assets\/)/g, '$1="/bellwether-agriculture-preview/$3'));
writeFileSync(join(ROOT, '.nojekyll'), '');
console.log('built', pages.length, 'pages');
