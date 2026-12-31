import { chromium } from 'playwright';
import { profile as p, experience, education, resume, skills } from '../src/data/portfolio.ts';
import { readFile, writeFile } from 'node:fs/promises';

const font = await readFile('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2');
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
const bullets = (items) => '<ul>' + items.map((text) => '<li>' + text + '</li>').join('') + '</ul>';
const footer = (number) =>
  `<footer>${p.name} &nbsp; · &nbsp; ${p.email}<span>${number} / 2</span></footer>`;
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: 'print' });
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8">
  <title>${p.name} | Resume</title>
  <style>
  @page{size:A4;margin:0}
  @font-face{font-family:Geist;src:url(data:font/woff2;base64,${font.toString('base64')});font-weight:100 900}
  *{box-sizing:border-box}
  body{font:10.8pt/1.47 Geist,sans-serif;margin:0;color:#28252a}
  section{width:210mm;height:296.8mm;padding:13mm 15.5mm 12mm;position:relative;break-after:page}
  section:last-child{break-after:auto}
  h1,h2,h3,p{margin:0}
  h1{font-size:27pt;letter-spacing:-1.4px;color:#0c0b0e;line-height:1.14}
  h2{font-size:10pt;letter-spacing:1.4px;text-transform:uppercase;color:#26292c;border-bottom:1px solid #d7d2d5;margin:20px 0 10px;padding-bottom:4px}
  h3{font-size:12.2pt;color:#0c0b0e;letter-spacing:-.2px;line-height:1.3}
  h1+h3{margin-top:5px;font-weight:530}
  .row,footer,aside{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
  a{color:#343239;text-underline-offset:2px}
  aside{display:grid;grid-template-columns:auto auto;align-items:flex-start;justify-content:flex-start;column-gap:32px;row-gap:4px;margin:12px 0 14px;font-size:9.8pt}
  aside a:nth-of-type(2){grid-column:1;grid-row:2} aside a:nth-of-type(3){grid-column:2;grid-row:2}
  span,.tools,footer{font-size:9.7pt;color:#514c53;font-weight:500;letter-spacing:0}
  .tools{color:#4d5053;margin:5px 0 7px}
  ul{padding-left:17px;margin:5px 0 0}
  li{padding-left:1px;margin:5px 0}
  li::marker{color:#414448}
  article+article{margin-top:16px}
  p{margin:5px 0}
  .project{margin:14px 0 19px}
  .project h3{font-size:13pt}
  .project li{margin-block:5px}
  .project+.project{padding-top:15px;border-top:1px solid #ece8eb}
  .name{font-weight:600;letter-spacing:-.4px;font-size:17pt}
  .achievements p{margin:9px 0}
  footer{position:absolute;left:15.5mm;right:15.5mm;bottom:9mm;border-top:1px solid #dbd8da;padding-top:7px;color:#635c64}
  </style>
  <section>
    <h1>${p.name}</h1><h3>${p.role} · ${p.specialty}</h3>
    <aside>${p.location}<a href="mailto:${p.email}">${p.email}</a><a href="${p.linkedin}">${p.linkedin.replace('https://', '')}</a><a href="${p.github}">${p.github.replace('https://', '')}</a></aside>
    <p>${resume.summary}</p>
    <h2>Experience</h2>
    ${experience
      .map(
        (job) => `<article>
      <div class="row"><h3>${job.role}</h3><span>${job.dates}</span></div>
      ${job.organization ? `<p class="tools">${job.organization}</p>` : ''}
      ${bullets(job.tasks)}
    </article>`,
      )
      .join('')}
    <h2>Skills</h2>
    ${skills.map((s) => `<p><b>${s.group}</b> · ${s.items.map((i) => i[0]).join(', ')}</p>`).join('')}
    <p><b>Data and automation</b> · Python, Pandas, Scikit-learn, Matplotlib, Streamlit, n8n</p>
    <h2>Education</h2>
    ${education.map((e) => `<article><div class="row"><h3>${e.degree}</h3><span>${e.dates} · CGPA ${e.cgpa}</span></div><p>${e.school}</p></article>`).join('')}
    ${footer(1)}
  </section>
  <section>
    <div class="row"><div class="name">${p.name}</div><span>${p.specialty}</span></div>
    <h2>Selected projects</h2>
    ${resume.projectDetails
      .map(
        (pr) => `<article class="project">
      <div class="row"><h3>${pr.title}</h3><span>${pr.status ?? ''}</span></div>
      <p class="tools">${pr.tools}</p>${bullets(pr.points)}
    </article>`,
      )
      .join('')}
    <h2>Leadership, recognition and training</h2>
    <div class="achievements">${resume.milestones.map(([title, org]) => `<p><b>${title}</b> · ${org}</p>`).join('')}</div>
    ${footer(2)}
  </section>
  </html>`);
  await page.evaluate(() => document.fonts.ready);
  const space = await page
    .locator('footer')
    .evaluateAll((footers) =>
      footers.map((el) =>
        Math.floor(
          el.getBoundingClientRect().top - el.previousElementSibling.getBoundingClientRect().bottom,
        ),
      ),
    );
  console.log('Clearance above each footer (px)', space);
  if (process.env.RESUME_PREVIEW_DIR) {
    for (const [i, section] of (await page.locator('section').all()).entries()) {
      await section.screenshot({ path: process.env.RESUME_PREVIEW_DIR + '/resume-' + (i + 1) + '.png' });
    }
  }
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
  if (space.some((height) => height < 12) || pdf.toString('latin1').match(/\/Type \/Page\b/g)?.length !== 2)
    throw new Error('Review the résumé layout. The text no longer fits cleanly on two pages.');
  await writeFile('public/resume.pdf', pdf);
  console.log('Saved two pages to public/resume.pdf');
} finally {
  await browser.close();
}
