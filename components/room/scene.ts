import { SPRITE, ROOM_SVG, DEFAULT_PHOTO, BOOT_SVG, GITHUB_SVG, OBSIDIAN_SVG, YARN_SVG } from './sceneArt';
import { getStrings } from './strings';
import { esc, safeUrl, linesToParas, type RoomData } from '@/lib/room';

const ic = (id: string, style = '') => `<svg class="icon" aria-hidden="true"${style ? ` style="${style}"` : ''}><use href="#i-${id}"/></svg>`;
const fill = (tpl: string, vals: Record<string, string>) => tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => vals[k] ?? '');

/** Server-side markup for the office room. Every dynamic string goes through esc(); URLs through safeUrl(). */
export function buildRoomHtml(d: RoomData): string {
  const t = getStrings(d.locale);
  const isAr = d.locale === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const other = isAr ? 'en' : 'ar';
  const attrs = `dir="${dir}" lang="${d.locale}"`;
  const arrow = ic('arrow-right', isAr ? 'transform:scaleX(-1)' : '');
  const gh = safeUrl(d.github), li = safeUrl(d.linkedin), mail = d.email ? `mailto:${d.email}` : undefined;
  const ext = 'target="_blank" rel="noopener noreferrer"';

  const photo = d.frameImage
    ? `<image href="${esc(d.frameImage)}" x="501.5" y="105.5" width="31" height="39" preserveAspectRatio="xMidYMid slice"/>`
    : DEFAULT_PHOTO;
  const svg = fill(ROOM_SVG, { sceneAria: esc(t.sceneAria), caption: esc(d.frameCaption || ''), photo });

  const hs = (k: string, b: string, icon: string, label: string) =>
    `<button class="hs" data-k="${k}" aria-hidden="true" tabindex="-1" data-b="${b}"><span class="chip">${ic(icon)}${esc(label)}</span></button>`;
  const hotspots = [
    hs('board', '560,69,250,150', 'pin', t.posts),
    `<button class="hs lamp" id="lamp" type="button" role="slider" aria-label="${esc(t.lampLabel)}" aria-valuemin="-70" aria-valuemax="-14" aria-valuenow="-42" data-b="538,200,72,76"></button>`,
    hs('laptop', '245,261,225,123', 'laptop', t.names.laptop),
    hs('phone', '506,291,56,93', 'phone', t.names.phone),
    hs('notebook', '654,362,76,24', 'doc', t.names.notebook),
    hs('docs', '706,479,84,52', 'doc', t.names.docs),
    `<button class="hs" id="cat" aria-label="${esc(t.catLabel)}" data-b="610,520.8,110,45"><span class="chip">${ic('heart')}<span id="catchip">${esc(t.catLabel)}</span></span></button>`,
    hs('projects', '284,92,192,86', 'grid', t.names.projects),
    hs('about', '494,96,46,76', 'user', t.names.about),
    `<button class="hs" id="drw" data-k="drawer" aria-hidden="true" tabindex="-1" data-b="632,397.8,186,66"><span class="chip">${ic('doc')}${esc(t.names.drawer)}</span></button>`,
  ].join('\n    ');

  const objItem = (k: keyof typeof t.names, icon: string) =>
    `<li><button class="obj" data-k="${k}">${ic(icon)}<b>${esc(t.names[k])}</b><small>${esc(t.sub[k])}</small></button></li>`;
  const objs = [objItem('about', 'user'), objItem('projects', 'grid'), objItem('board', 'pin'), objItem('notebook', 'doc'), objItem('laptop', 'laptop'), objItem('phone', 'phone'), objItem('docs', 'doc'), objItem('drawer', 'doc')].join('\n    ');

  const scene = `<div class="scene">
    ${svg}
    ${hotspots}
    <div class="ccap" id="catcap" aria-live="polite" hidden></div>
    <div class="ui" id="ui" role="region" tabindex="-1" ${attrs} hidden><div id="dbody"></div></div>
    <button class="ico x" id="dclose" aria-label="${esc(t.close)}" hidden>${ic('close')}</button>
    <div class="tip" id="cattip" role="status" hidden>${esc(t.tryScrub)}</div>
    <div class="swp" id="swp" hidden>${esc(t.swipe)}</div>
    <div class="nbc" id="nbc"><button id="nbprev" type="button" aria-label="${esc(t.prevPages)}">←</button><span id="nbn">1 / 2</span><button id="nbnext" type="button" aria-label="${esc(t.nextPages)}">→</button></div>
  </div>`;

  const headline = d.accent && d.headline.includes(d.accent)
    ? d.headline.split(d.accent).map(esc).join(`<em>${esc(d.accent)}</em>`)
    : esc(d.headline);

  const header = `<header class="top" ${attrs}>
  <div class="brand"><a class="mark" href="/${d.locale}">${esc(d.name)}<span>.</span></a><span class="eyebrow">${esc(t.portfolio)}</span></div>
  <nav class="nv" aria-label="${esc(t.sectionsAria)}"><a href="#room-projects">${esc(t.nvProjects)}</a><a href="#room-about">${esc(t.nvAbout)}</a><a href="#room-docs">${esc(t.nvResume)}</a><a href="#room-phone">${esc(t.nvContact)}</a></nav>
  <div class="tb2"><a class="lang-sw" href="/${other}" hreflang="${other}" lang="${other}">${esc(t.langSwitch)}</a><button class="ico" id="snd" aria-label="${esc(t.sound)}" aria-pressed="true">${ic('sound')}</button><button class="ico" id="theme" aria-label="${esc(t.theme)}">${ic('moon')}</button></div>
</header>`;

  const c = d.chess;
  const chessInfo = c
    ? `<p class="mono-s">${esc(t.chessRatings)}</p><ul class="cr">${[['chessRapid', c.rapid], ['chessBlitz', c.blitz], ['chessBullet', c.bullet]]
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => `<li><b>${esc(v)}</b> ${esc((t as any)[k as string])}</li>`)
        .join('')}</ul>${c.record ? `<p class="mono-s">${esc(t.chessRecord(c.record.win, c.record.loss, c.record.draw))}</p>` : ''}<a class="lnk" href="${esc(c.url)}" ${ext}>${esc(t.chessProfile)}</a>`
    : `<p>${esc(t.chessUnset)}</p>`;

  // ---------- templates (panels) ----------
  const projectsT = `<template id="t-projects"><div class="pnl" ${attrs}><p class="mono-s">${esc(t.selectedWork)}</p>${
    d.projects.length
      ? `<div class="list">${d.projects.map((p) => `<a class="li" href="/${d.locale}/projects/${esc(p.slug)}"><span><b>${esc(p.title)}</b><small>${esc(p.tag)}</small></span>${arrow}</a>`).join('')}</div>`
      : `<p>${esc(t.noProjects)}</p>`
  }</div></template>`;

  const drawerT = `<template id="t-drawer"><div class="pnl" ${attrs}><p class="mono-s">${esc(t.drawerTitle)}</p>
  ${fill(YARN_SVG, { yarnAria: esc(t.yarnAria) })}
  <h3>${esc(t.crochet)}</h3><p>${esc(t.crochetText)}</p></div></template>`;

  const nbT = `<template id="t-notebook"><div class="pnl nbk" ${attrs}><p class="mono-s">${esc(t.nbTitle)}</p>${d.nb
    .map((p, i) => `<div class="nbp"${i ? ' hidden' : ''}><h3>${esc(p.t)}</h3>${linesToParas(p.l).map((x) => `<p>${esc(x)}</p>`).join('')}</div>`)
    .join('')}<div class="nbn"><button class="lnk" data-nb="-1">${esc(t.prev)}</button><span class="mono-s nbc" style="margin:0">1 / ${d.nb.length}</span><button class="lnk" data-nb="1">${esc(t.next)}</button></div></div></template>`;

  const aboutT = `<template id="t-about"><div class="pnl" ${attrs}><p class="mono-s">${esc(t.aboutTitle)}</p><h3>${esc(d.name)}</h3>${
    (d.about || '').split(/\n{2,}/).filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join('')
  }</div></template>`;

  const boardT = `<template id="t-board"><div class="pnl" style="background:var(--cork)" ${attrs}><p class="mono-s" style="color:var(--ink)">${esc(t.latestLinkedIn)}</p>${
    d.posts.length
      ? `<div class="posts">${d.posts.map((p) => { const u = safeUrl(p.url); return `<div class="post"><p>${esc(p.excerpt)}</p>${u ? `<a class="lnk" href="${esc(u)}" ${ext}>${esc(t.viewPost)}</a>` : ''}</div>`; }).join('')}</div>`
      : `<p>${esc(t.noPosts)}</p>`
  }${li ? `<p><a class="lnk" href="${esc(li)}" ${ext}>${esc(t.openLinkedIn)}</a></p>` : ''}</div></template>`;

  const cvList = d.experience.length
    ? `<p class="mono-s" style="margin-top:18px">${esc(t.experience)}</p><div class="list">${d.experience
        .map((e) => `<div class="li"><span><b>${esc(e.role)} · ${esc(e.organization)}</b><small>${esc(e.startDate || '')} – ${esc(e.current ? t.present : e.endDate || '')}</small></span></div>`)
        .join('')}</div>`
    : '';
  const resumeLink = safeUrl(d.resumeUrl);
  const docsT = `<template id="t-docs"><div class="dsk" ${attrs}>
  <div data-v="home"><div class="bfw"><div class="bfold" role="group" aria-label="${esc(t.foldersAria)}">
    <div class="bpap bp1"><button class="bpb" data-go="cv"><b>${esc(t.resume)}</b><small>${esc(t.resumeSub)}</small></button></div>
    <div class="bfront"><span>${esc(t.docsLabel)}</span></div></div></div></div>
  <div data-v="cv" hidden><button class="lnk" data-go="home">${esc(t.backFolders)}</button><div class="sheet"><p class="mono-s">${esc(t.resume)}</p>${
    resumeLink
      ? `<a class="li" href="${esc(resumeLink)}" ${ext}><span><b>${esc(t.resume)}</b><small>${esc(t.resumeSub)}</small></span>${ic('download')}</a>`
      : `<p>${esc(t.noPdf)}</p>`
  }${cvList}</div></div>
</div></template>`;

  const bms = [
    ['about', 'user', t.names.about], ['notebook', 'doc', t.names.notebook], ['projects', 'laptop', t.names.projects], ['board', 'pin', t.names.board], ['docs', 'doc', t.names.docs],
  ].map(([k, i, l]) => `<a class="bm" href="#room-${k}">${ic(i)}${esc(l)}</a>`).join('');
  const extBms = d.bookmarks.map((b) => { const u = safeUrl(b.url); return u ? `<a class="bm" href="${esc(u)}" ${ext}>${ic('globe')}${esc(b.label)}</a>` : ''; }).join('');

  const laptopT = `<template id="t-laptop"><div class="dk" data-root ${attrs}>
  <div class="dki"><button class="di" data-go="chess"><i>${ic('grid')}</i>${esc(t.chess)}</button>
    <button class="di" data-go="browser"><i>${ic('globe')}</i>${esc(t.browser)}</button></div>
  <span data-v="home" hidden></span>
  <div class="win" data-v="chess" hidden><div class="wt"><span>${esc(t.chess)}</span><button class="wx" data-go="home" aria-label="${esc(t.closeWin)}">×</button></div>
    <div class="wb"><div class="bd" id="bd" role="img" aria-label="${esc(t.boardAria)}"></div>
      <div class="wi"><h3>${esc(t.chessTitle)}</h3>${chessInfo}</div></div></div>
  <div class="win" data-v="browser" hidden><div class="wt"><span>${esc(t.browser)}</span><button class="wx" data-go="home" aria-label="${esc(t.closeWin)}">×</button></div>
    <div class="brb">${ic('globe')}<input class="bu" id="bu" type="text" dir="auto" placeholder="${esc(t.searchPh)}" aria-label="${esc(t.searchPh)}" autocomplete="off" spellcheck="false"><button class="btn-p" id="bgo" type="button">${esc(t.go)}</button></div>
    <div class="brp"><h3 style="margin:0 0 2px">${esc(t.start)}</h3><p class="mono-s">${esc(t.startSub)}</p>
      <div class="bms">${bms}${extBms}<button class="bm" data-go="chess" type="button">${ic('chess')}${esc(t.chess)}</button></div>
      <p class="note-s">${esc(t.bmNote)}</p></div></div>
  <div class="lock pwr" id="lock"><button class="pwrb" id="pwron" aria-label="${esc(t.turnOn)}">${ic('power')}</button><p class="hint">${esc(t.pressOn)}</p></div>
  <div class="boot" id="boot" hidden aria-hidden="true">${BOOT_SVG}<div id="bootlog"></div></div>
  <div class="tb"><span>${esc(d.name)}</span><span id="lclock"></span></div>
</div></template>`;

  const app = (inner: string, label: string, href?: string, bg = '') =>
    href
      ? `<a class="pa" href="${esc(href)}" ${href.startsWith('mailto:') ? '' : ext}><i style="${bg}">${inner}</i>${esc(label)}</a>`
      : '';
  const phoneT = `<template id="t-phone"><div class="pf" data-root ${attrs}>
  <div class="pbar"><span id="pclock"></span><span>5G ▮▮▮</span></div>
  <div class="phm" data-v="home"><div class="pwd"><b id="pbig"></b><small id="pdate"></small></div>
    <div class="pg">
      ${app(GITHUB_SVG, 'GitHub', gh, 'background:#26262B')}
      ${app('in', 'LinkedIn', li, 'background:#0A66C2;font:700 22px var(--font-mono)')}
      ${app(ic('mail'), t.mail, mail, 'background:#1F73C2')}
      <button class="pa" data-go="chess"><i style="background:#F3EFE4;color:#0E4C40">${ic('chess', 'width:30px;height:30px')}</i>${esc(t.chess)}</button>
    </div>
    <div class="pdock" role="group" aria-label="${esc(t.favourites)}">
      <span class="pd" aria-hidden="true"><i style="background:var(--paper);color:var(--ink)">${ic('notion', 'width:30px;height:30px')}</i></span>
      <span class="pd" aria-hidden="true"><i style="background:var(--paper);color:var(--ink)">${ic('camera', 'width:30px;height:30px')}</i></span>
      <span class="pd" aria-hidden="true"><i style="background:var(--paper)">${OBSIDIAN_SVG}</i></span></div></div>
  <div class="pap" data-v="chess" hidden><div class="pah"><button class="pb" data-go="home" aria-label="${esc(t.back)}">${isAr ? '›' : '‹'}</button><h3>${esc(t.chess)}</h3></div><p class="mono-s">${esc(t.chessTitle)}</p><div class="bd" role="img" aria-label="${esc(t.boardAria)}"></div><div style="margin:10px 0">${chessInfo}</div><a class="btn-p" href="#room-laptop">${esc(t.openLaptop)}</a></div>
  <button class="pind" data-go="home" aria-label="${esc(t.home)}"></button>
  <div class="lock" id="plock" hidden><b id="plbig" style="font:500 56px/1 var(--font-display)"></b><div class="av2">${esc(d.initials)}</div>
    <input id="ppw" type="password" placeholder="${esc(t.password)}" autocomplete="off" aria-label="${esc(t.password)}"/><button class="btn-p" id="punl">${esc(t.unlock)}</button><button class="btn-s skip" style="color:#F3EFE4;border-color:rgba(243,239,228,.5);min-height:30px">${esc(t.skip)}</button>
    <p class="hint">${esc(t.hint)}</p><p class="perr" id="pperr" role="alert"></p></div>
</div></template>`;

  const sheet = `<div id="sheet" role="dialog" aria-label="${esc(t.panelAria)}" ${attrs} hidden><div class="sh"><span id="sht"></span><button class="ico" id="shx" aria-label="${esc(t.close)}">${ic('close')}</button></div><div id="shb" tabindex="-1"></div></div>
<div id="rot" role="dialog" aria-modal="true" aria-labelledby="rott" ${attrs} hidden><div class="rc">${ic('phone')}<b id="rott">${esc(t.rotTitle)}</b><p>${esc(t.rotBody)}</p><button class="btn-p" id="rotx">${esc(t.rotStay)}</button></div></div>`;

  const themeScript = `<script>(function(){var s=document.currentScript,r=s&&s.parentElement,t=null;try{t=localStorage.getItem('th')}catch(e){}if(!t){t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}if(r)r.dataset.theme=t})()</script>`;

  return `${themeScript}
${SPRITE}
${header}
<div class="rm">
  <h1 ${attrs}>${headline}</h1>
  <p class="lede" ${attrs}>${esc(d.lede)}</p>
  ${scene}
  <ul class="objs" aria-label="${esc(t.objsAria)}" ${attrs}>
    ${objs}
  </ul>
</div>
${sheet}
${projectsT}${drawerT}${nbT}${aboutT}${boardT}${docsT}${laptopT}${phoneT}`;
}
