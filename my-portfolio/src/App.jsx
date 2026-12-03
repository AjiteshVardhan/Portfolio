/*
  AJITESH VARDHAN — ENGINEERING PORTFOLIO · REV 03 (Dec 2026)
  -----------------------------------------------------------
  Drop-in replacement for src/App.jsx (Vite + React). No Tailwind classes
  needed — all styling lives in the CSS string below, so it renders the
  same anywhere. Only dependency besides React: lucide-react.

  FILES TO PUT IN /public
    /Ajitesh_Vardhan_CV.pdf
    /docs/rr-venturi-final-report.pdf
    /docs/rr-venturi-feasibility.pdf
    /docs/rr-venturi-presentation.pdf
  (or edit the `docs` arrays in PROJECTS)

  PHOTOS: each project has `images: []` — add
    { url: '/photos/xxx.jpg', alt: '...', caption: '...' }
  and they appear in the case-study gallery after the drawing.

  index.html <head>:
    <title>Ajitesh Vardhan — Mechanical Engineering Portfolio</title>
    <meta name="description" content="Mechanical engineering portfolio of Ajitesh Vardhan, Loughborough University: robotic machining, a Rolls-Royce venturi flow-metering study, a self-built wind tunnel and more." />
    <meta name="theme-color" content="#141B24" />
*/

import { useState, useEffect, useRef } from "react";
import CADViewer from "./components/CADViewer";
import {
  Mail,
  Linkedin,
  MapPin,
  Download,
  ArrowUpRight,
  ArrowRight,
  X,
  Menu,
  ChevronLeft,
  ChevronRight,
  Check,
  FileText,
} from "lucide-react";

/* ------------------------------ design tokens ----------------------------- */
/* Taken from the GW2 "Stiff Robots" deck: warm paper, ink, workshop orange,
   engineering blue. Space Grotesk headings, Inter text. */

const C = {
  ink: "#141B24",
  paper: "#F4F2EC",
  paper2: "#E9E6DD",
  card: "#FBFAF6",
  muted: "#4A5260",
  acc: "#D9661A",
  accText: "#A84E0D",
  accDark: "#F09A4E",
  blue: "#2C5F8A",
  line: "#CFCAB9",
  softDark: "#B9C2CC",
  panelDark: "#1F2935",
  lineDark: "#34404E",
};

const LINKS = {
  email: "Ajitesh.vardhan@gmail.com",
  linkedin: "https://linkedin.com/in/ajiteshvardhan",
  cv: "/Docs/CV.pdf",
  location: "Loughborough, UK",
};


const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
:root{
  --ink:${C.ink};--paper:${C.paper};--paper2:${C.paper2};--card:${C.card};--muted:${C.muted};
  --acc:${C.acc};--acc-text:${C.accText};--acc-dark:${C.accDark};--blue:${C.blue};--line:${C.line};
  --soft-dark:${C.softDark};--panel-dark:${C.panelDark};--line-dark:${C.lineDark};
  --head:'Space Grotesk',Arial,sans-serif;--text:'Inter',Arial,sans-serif;
  color-scheme:light;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--text);-webkit-font-smoothing:antialiased}
::selection{background:var(--acc);color:#fff}
:focus-visible{outline:3px solid var(--acc);outline-offset:3px;border-radius:4px}
a{color:inherit}
img{max-width:100%;display:block}
h1,h2,h3{font-family:var(--head);font-weight:600;margin:0}
p{margin:0}

.av-wrap{max-width:1200px;margin:0 auto;padding:0 24px}
.av-section{padding:112px 0;scroll-margin-top:68px}
.av-section.alt{background:var(--paper2)}
.av-section.dark{background:var(--ink);color:var(--paper)}

.av-eyebrow{font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--acc-text)}
.dark .av-eyebrow,.av-hero .av-eyebrow{color:var(--acc-dark)}
.av-h2{font-size:clamp(32px,4.4vw,52px);line-height:1.08;letter-spacing:-.02em}
.av-lede{font-size:18px;line-height:1.6;color:var(--muted);max-width:640px}
.dark .av-lede{color:var(--soft-dark)}
.av-head{display:flex;flex-direction:column;gap:14px;margin-bottom:56px}

/* buttons */
.av-btn{display:inline-flex;align-items:center;gap:10px;font:600 15px/1 var(--text);padding:15px 22px;border-radius:10px;border:2px solid transparent;cursor:pointer;text-decoration:none;transition:transform .2s ease,background .2s ease,color .2s ease,border-color .2s ease,box-shadow .2s ease}
.av-btn:hover{transform:translateY(-2px)}
.av-btn svg{transition:transform .2s ease}
.av-btn:hover svg.mv{transform:translateX(3px)}
.av-btn--acc{background:var(--acc);color:#fff}
.av-btn--acc:hover{background:#C25510;box-shadow:0 12px 28px -14px rgba(217,102,26,.8)}
.av-btn--ghost-d{border-color:#4A5868;color:var(--paper)}
.av-btn--ghost-d:hover{border-color:var(--acc-dark);color:var(--acc-dark)}
.av-btn--ink{background:var(--ink);color:var(--paper)}
.av-btn--ink:hover{background:var(--blue)}
.av-btn--ghost{border-color:var(--line);color:var(--ink)}
.av-btn--ghost:hover{border-color:var(--ink)}

/* nav */
.av-nav{position:fixed;top:0;left:0;right:0;z-index:40;padding-top:env(safe-area-inset-top,0px);transition:background .3s ease,border-color .3s ease,color .3s ease;border-bottom:1px solid transparent;color:var(--paper)}
.av-nav.solid{background:rgba(244,242,236,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-color:var(--line);color:var(--ink)}
.av-nav-in{height:68px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.av-logo{display:flex;align-items:center;gap:12px;text-decoration:none;font:600 16px var(--head);letter-spacing:-.01em}
.av-logo-mark{width:36px;height:36px;border-radius:9px;background:var(--acc);color:#fff;display:flex;align-items:center;justify-content:center;font:700 14px var(--head)}
.av-links{display:flex;gap:30px}
.av-link{font-size:14px;font-weight:500;text-decoration:none;opacity:.75;position:relative;padding:6px 0;transition:opacity .2s}
.av-link:hover,.av-link.on{opacity:1}
.av-link::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--acc);transform:scaleX(0);transform-origin:left;transition:transform .3s ease}
.av-link.on::after{transform:scaleX(1)}
.av-progress{position:absolute;left:0;bottom:-1px;height:2px;background:var(--acc)}
.av-burger{display:none;width:42px;height:42px;border-radius:10px;border:1.5px solid currentColor;background:none;color:inherit;align-items:center;justify-content:center;cursor:pointer;opacity:.85}
.av-mobile{background:var(--paper);color:var(--ink);border-top:1px solid var(--line);padding:18px 24px 24px;display:flex;flex-direction:column;gap:16px}
.av-mobile a.av-link{opacity:1;font-size:17px}

/* hero */
.av-hero{position:relative;background:var(--ink);color:var(--paper);overflow:hidden;min-height:100vh;display:flex;align-items:center}
.av-hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(185,194,204,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(185,194,204,.06) 1px,transparent 1px);background-size:44px 44px;mask-image:radial-gradient(ellipse at 70% 50%,#000 30%,transparent 75%);-webkit-mask-image:radial-gradient(ellipse at 70% 50%,#000 30%,transparent 75%)}
.av-hero-in{position:relative;width:100%;display:grid;grid-template-columns:1.15fr .85fr;gap:40px;align-items:center;padding-top:120px;padding-bottom:96px}
.av-h1{font-size:clamp(46px,7.4vw,96px);line-height:1;letter-spacing:-.035em;margin-top:22px}
.av-h1 .ln{display:block;overflow:hidden;padding-bottom:.06em}
.av-h1 .ln span{display:inline-block;animation:av-up .9s cubic-bezier(.2,.7,.2,1) both}
.av-h1 .ln:nth-child(2) span{animation-delay:.12s;color:var(--acc-dark)}
.av-hero-sub{font-size:19px;line-height:1.6;color:var(--soft-dark);max-width:560px;margin-top:26px}
.av-hero-sub b{color:var(--paper);font-weight:600}
.av-badge{display:inline-flex;align-items:center;gap:10px;margin-top:30px;padding:9px 15px;border-radius:999px;background:rgba(240,154,78,.1);border:1px solid rgba(240,154,78,.35);font-size:13px;font-weight:600;color:var(--acc-dark)}
.av-pulse{width:8px;height:8px;border-radius:50%;background:var(--acc-dark);box-shadow:0 0 0 0 rgba(240,154,78,.7);animation:av-pulse 2s infinite}
.av-ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:36px}
.av-contacts{display:flex;flex-wrap:wrap;gap:22px;margin-top:34px}
.av-ilink{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:var(--soft-dark);text-decoration:none;transition:color .2s}
a.av-ilink:hover{color:var(--acc-dark)}
.av-hero-art{position:relative}
.av-hero-art svg{width:100%;height:auto;display:block}
.av-hero-cap{position:absolute;left:0;right:0;bottom:-6px;text-align:center;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#6F7B89}
.av-scroll{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);width:26px;height:42px;border:2px solid #4A5868;border-radius:14px}
.av-scroll::after{content:"";position:absolute;left:50%;top:8px;width:4px;height:8px;margin-left:-2px;border-radius:2px;background:var(--acc-dark);animation:av-wheel 1.8s infinite}

/* hero robot motion */
.av-drill{animation:av-feed 3.2s ease-in-out 2.2s infinite}
.av-flowline{stroke-dasharray:8 9;animation:av-flow 1.1s linear infinite}
.av-spark{animation:av-blink 3.2s ease-in-out 2.2s infinite;opacity:0}

/* stats */
.av-stats{background:var(--paper);border-bottom:1px solid var(--line)}
.av-stats-in{display:grid;grid-template-columns:repeat(4,1fr)}
.av-stat{padding:46px 28px 46px 0;border-right:1px solid var(--line)}
.av-stat+.av-stat{padding-left:28px}
.av-stat:last-child{border-right:none}
.av-stat-v{font:600 clamp(40px,4.6vw,60px)/1 var(--head);letter-spacing:-.03em;color:var(--acc);font-variant-numeric:tabular-nums}
.av-stat-l{margin-top:12px;font-size:14px;line-height:1.5;color:var(--muted);max-width:240px}

/* reveal */
.rv{opacity:0;transform:translateY(26px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0ms)}
.rv.in{opacity:1;transform:none}

/* svg line-draw */
.av-draw svg{visibility:hidden}.av-draw.prep svg{visibility:visible}
.av-draw text,.av-draw .keep{opacity:0;transition:opacity .7s ease .9s}
.av-draw.drawn text,.av-draw.drawn .keep{opacity:1}

/* project cards */
.av-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
.av-card{display:flex;flex-direction:column;text-align:left;width:100%;height:100%;padding:0;font:inherit;color:inherit;cursor:pointer;background:var(--card);border:2px solid var(--line);border-radius:14px;overflow:hidden;transition:transform .3s cubic-bezier(.2,.7,.2,1),border-color .3s ease,box-shadow .3s ease}
.av-card:hover{transform:translateY(-5px);border-color:var(--ink);box-shadow:0 24px 44px -28px rgba(20,27,36,.55)}
.av-card.feat{flex-direction:row;grid-column:1 / -1;border-color:var(--acc)}
.av-card.feat:hover{border-color:var(--acc)}
.av-card-art{position:relative;aspect-ratio:16/9;background:var(--paper);border-bottom:2px solid var(--line);overflow:hidden}
.av-card.feat .av-card-art{flex:1.1;aspect-ratio:auto;min-height:340px;border-bottom:none;border-right:2px solid var(--line);background:var(--ink)}
.av-card-art svg{width:100%;height:100%;display:block;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.av-card:hover .av-card-art svg{transform:scale(1.035)}
.av-chip{position:absolute;top:14px;left:14px;font-size:12px;font-weight:600;letter-spacing:.08em;padding:5px 10px;border-radius:6px;background:var(--card);border:1.5px solid var(--line);color:var(--ink)}
.av-card.feat .av-chip{background:var(--acc);border-color:var(--acc);color:#fff}
.av-card-body{display:flex;flex-direction:column;flex:1;padding:26px 28px 24px;gap:10px}
.av-card.feat .av-card-body{padding:36px 38px 30px}
.av-meta{display:flex;justify-content:space-between;gap:12px;font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.av-meta .live{color:var(--acc-text);display:inline-flex;align-items:center;gap:7px}
.av-meta .live::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--acc)}
.av-card-t{font-size:24px;line-height:1.2;letter-spacing:-.01em}
.av-card.feat .av-card-t{font-size:32px}
.av-card-c{font-size:15px;line-height:1.55;color:var(--muted)}
.av-kpis{display:flex;flex-wrap:wrap;gap:14px 30px;margin:10px 0 18px}
.av-kpi-v{font:600 22px/1.1 var(--head);color:var(--ink)}
.av-kpi-l{font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-top:4px}
.av-card-foot{margin-top:auto;padding-top:16px;border-top:2px dashed var(--line);display:flex;justify-content:space-between;align-items:center;gap:12px}
.av-tags{display:flex;flex-wrap:wrap;gap:6px}
.av-tag{font-size:12px;font-weight:500;padding:4px 9px;border-radius:6px;background:var(--paper2);color:var(--muted)}
.av-open{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;white-space:nowrap;color:var(--ink);transition:color .2s}
.av-card:hover .av-open{color:var(--acc-text)}
.av-open svg{transition:transform .25s ease}
.av-card:hover .av-open svg{transform:translate(2px,-2px)}

/* timeline */
.av-gantt{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:28px 28px 22px;overflow-x:auto}
.av-g-inner{min-width:760px;position:relative;padding-bottom:26px}
.av-g-row{display:grid;grid-template-columns:200px 1fr;align-items:center;gap:20px;height:46px}
.av-g-lab{font-size:14px;font-weight:500;line-height:1.25}
.av-g-lab small{display:block;font-size:12px;font-weight:400;color:var(--muted)}
.av-g-track{position:relative;height:30px;background:var(--paper2);border-radius:6px}
.av-g-track.axis{background:none;height:22px}
.av-g-yr{position:absolute;top:0;font-size:12px;font-weight:600;letter-spacing:.08em;color:var(--muted);transform:translateX(-50%)}
.av-g-tick{position:absolute;top:18px;width:1px;height:6px;background:var(--line)}
.av-g-bar{position:absolute;top:6px;height:18px;border-radius:4px;background:var(--blue);transform-origin:left center;transform:scaleX(0);transition:transform 1.1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0ms)}
.av-g-bar.live{background:var(--acc)}
.av-g-bar.plan{background:transparent;border:2px dashed var(--blue);opacity:.55}
.in .av-g-bar{transform:scaleX(1)}
.av-g-today{position:absolute;top:0;bottom:0;width:3px;background:var(--acc-text);border-radius:2px;opacity:0;transition:opacity .6s ease 1s}
.in .av-g-today{opacity:1}
.av-g-todaylab{position:absolute;bottom:-24px;transform:translateX(-50%);font-size:11px;font-weight:700;letter-spacing:.1em;color:var(--acc-text);white-space:nowrap}
.av-legend{display:flex;flex-wrap:wrap;gap:22px;margin-top:18px;font-size:13px;color:var(--muted)}
.av-key{display:inline-flex;align-items:center;gap:8px}
.av-sw{width:28px;height:12px;border-radius:3px;background:var(--blue)}

/* skills */
.av-skills{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
.av-panel{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:28px 30px}
.av-panel-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:10px}
.av-panel-h h3{font-size:22px}
.av-panel-h span{font:600 13px var(--head);color:var(--acc-text)}
.av-skill{padding:14px 0;border-top:1.5px solid var(--paper2);display:grid;grid-template-columns:150px 1fr;gap:16px}
.av-skill b{font-size:15px;font-weight:600}
.av-skill span{font-size:14px;line-height:1.5;color:var(--muted)}

/* profile */
.av-prof{display:grid;grid-template-columns:1.4fr 1fr;gap:56px;align-items:start}
.av-bio p{font-size:18px;line-height:1.7;color:var(--ink)}
.av-bio p+p{margin-top:18px}
.av-extras{margin-top:36px;display:grid;grid-template-columns:1fr 1fr;gap:14px}
.av-extra{background:var(--card);border:2px solid var(--line);border-radius:12px;padding:18px 20px}
.av-extra b{display:block;font-size:15px;font-weight:600}
.av-extra span{display:block;margin-top:4px;font-size:13.5px;line-height:1.5;color:var(--muted)}
.av-edu{background:var(--ink);color:var(--paper);border-radius:14px;padding:32px}
.av-edu-i{padding:20px 0;border-top:1px solid var(--line-dark)}
.av-edu-i:first-of-type{border-top:none;padding-top:8px}
.av-edu-q{font:600 18px/1.35 var(--head)}
.av-edu-s{margin-top:6px;font-size:14px;color:var(--soft-dark)}
.av-edu-d{margin-top:4px;font-size:13px;font-weight:600;color:var(--acc-dark)}

/* contact */
.av-contact{text-align:center;display:flex;flex-direction:column;align-items:center}
.av-contact .av-h2{font-size:clamp(36px,5.6vw,68px);max-width:880px;margin-top:16px}
.av-contact .av-lede{margin:22px auto 0;text-align:center}
.av-foot{background:var(--ink);color:#7D8896;border-top:1px solid var(--line-dark)}
.av-foot-in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:24px 24px;font-size:13px}

/* modal */
.av-modal{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:24px}
.av-scrim{position:absolute;inset:0;background:rgba(20,27,36,.6);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);animation:av-fade .3s ease both}
.av-sheet{position:relative;width:100%;max-width:920px;max-height:92vh;display:flex;flex-direction:column;background:var(--paper);border-radius:16px;overflow:hidden;box-shadow:0 40px 90px -30px rgba(0,0,0,.6);animation:av-pop .45s cubic-bezier(.2,.8,.2,1) both}
.av-sheet-h{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:22px 26px;background:var(--card);border-bottom:2px solid var(--line)}
.av-sheet-h h3{font-size:24px;letter-spacing:-.01em;margin-top:6px}
.av-x{flex-shrink:0;width:42px;height:42px;border-radius:10px;border:2px solid var(--line);background:var(--paper);color:var(--ink);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:border-color .2s,transform .2s}
.av-x:hover{border-color:var(--ink);transform:rotate(90deg)}
.av-sheet-b{overflow-y:auto;flex:1;min-height:0}
.av-gal{position:relative;aspect-ratio:16/9;background:var(--paper2)}
.av-gal.darkart{background:var(--ink)}
.av-gal svg,.av-gal img{width:100%;height:100%;display:block;object-fit:cover}
.av-galbtn{position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:none;background:rgba(251,250,246,.92);color:var(--ink);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 18px -8px rgba(0,0,0,.4)}
.av-galbtn:hover{background:var(--acc);color:#fff}
.av-cap{display:flex;justify-content:space-between;gap:16px;padding:10px 26px;font-size:12.5px;color:var(--muted);background:var(--card);border-bottom:2px solid var(--line)}
.av-sb{padding:32px 30px 38px;display:flex;flex-direction:column;gap:40px}
.av-facts{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.av-fact{background:var(--card);border:2px solid var(--line);border-radius:10px;padding:12px 14px}
.av-fact small{display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--acc-text)}
.av-fact span{display:block;margin-top:5px;font-size:14px;font-weight:600;line-height:1.35}
.av-sum{font-size:17px;line-height:1.7}
.av-lab{display:flex;align-items:center;gap:14px;margin-bottom:16px;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--acc-text)}
.av-lab::after{content:"";flex:1;height:2px;background:var(--paper2)}
.av-two{display:grid;grid-template-columns:1fr 1fr;gap:28px}
.av-txt{font-size:15px;line-height:1.65;color:var(--ink)}
.av-ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.av-ul li{display:flex;gap:12px;font-size:15px;line-height:1.55}
.av-ul li::before{content:"";flex-shrink:0;width:7px;height:7px;margin-top:8px;border-radius:2px;background:var(--acc)}
.av-steps{display:flex;gap:0;overflow-x:auto;padding-bottom:6px}
.av-step{flex-shrink:0;width:190px;padding-right:18px}
.av-step-n{display:flex;align-items:center;gap:10px}
.av-step-n b{width:30px;height:30px;border-radius:50%;background:var(--ink);color:var(--paper);display:flex;align-items:center;justify-content:center;font:600 13px var(--head);flex-shrink:0}
.av-step-n i{flex:1;height:2px;background:var(--line)}
.av-step:last-child .av-step-n i{background:transparent}
.av-step h4{margin:12px 0 6px;font:600 14px var(--head);letter-spacing:.06em;text-transform:uppercase}
.av-step p{font-size:13.5px;line-height:1.55;color:var(--muted)}
.av-outs{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:12px 24px}
.av-outs li{display:flex;gap:10px;font-size:14.5px;line-height:1.55}
.av-outs svg{flex-shrink:0;margin-top:3px;color:var(--acc)}
.av-mets{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.av-met-v{font:600 26px/1.1 var(--head);letter-spacing:-.02em;color:var(--acc)}
.av-met-l{margin-top:6px;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.av-chart{background:var(--card);border:2px solid var(--line);border-radius:12px;padding:22px 24px}
.av-chart-t{font:600 17px var(--head);margin-bottom:16px}
.av-brow{display:grid;grid-template-columns:200px 1fr 92px;align-items:center;gap:14px;padding:7px 0}
.av-blab{font-size:14px;line-height:1.3}
.av-btrack{height:22px;background:var(--paper2);border-radius:5px;overflow:hidden}
.av-bfill{height:100%;border-radius:5px;background:var(--blue);transform-origin:left;animation:av-grow 1.1s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d,0ms)}
.av-bfill.acc{background:var(--acc)}
.av-bfill.mute{background:#A9B3BE}
.av-bval{font:600 14px var(--head);text-align:right;font-variant-numeric:tabular-nums}
.av-chart-n{margin-top:12px;font-size:12.5px;line-height:1.5;color:var(--muted)}
.av-docs{display:flex;flex-wrap:wrap;gap:10px}
.av-doc{display:inline-flex;align-items:center;gap:9px;padding:10px 14px;border-radius:10px;background:var(--card);border:2px solid var(--line);font-size:14px;font-weight:500;text-decoration:none;transition:border-color .2s,color .2s}
.av-doc:hover{border-color:var(--acc);color:var(--acc-text)}
.av-doc em{font-style:normal;font-size:11px;font-weight:700;padding:2px 6px;border-radius:4px;background:#F6DDC8;color:var(--acc-text)}
.av-note{font-size:13px;color:var(--muted)}
.av-mtabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.av-mtab{font:600 13px var(--text);padding:8px 14px;border-radius:8px;border:2px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;transition:border-color .2s,background .2s,color .2s}
.av-mtab:hover{border-color:var(--ink)}
.av-mtab.on{background:var(--ink);border-color:var(--ink);color:var(--paper)}

@keyframes av-up{from{transform:translateY(105%)}to{transform:none}}
@keyframes av-pulse{0%{box-shadow:0 0 0 0 rgba(240,154,78,.6)}70%{box-shadow:0 0 0 10px rgba(240,154,78,0)}100%{box-shadow:0 0 0 0 rgba(240,154,78,0)}}
@keyframes av-wheel{0%{transform:translateY(0);opacity:1}100%{transform:translateY(14px);opacity:0}}
@keyframes av-feed{0%,100%{transform:translateY(0)}45%,60%{transform:translateY(16px)}}
@keyframes av-flow{to{stroke-dashoffset:-34}}
@keyframes av-blink{0%,40%,75%,100%{opacity:0}50%,62%{opacity:1}}
@keyframes av-fade{from{opacity:0}to{opacity:1}}
@keyframes av-pop{from{opacity:0;transform:translateY(24px) scale(.97)}to{opacity:1;transform:none}}
@keyframes av-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}

@media (max-width:960px){
  .av-links,.av-nav .av-cvbtn{display:none}
  .av-burger{display:inline-flex}
  .av-hero-in{grid-template-columns:1fr;padding-top:110px}
  .av-hero-art{max-width:440px;margin:0 auto;width:100%}
  .av-scroll{display:none}
  .av-stats-in{grid-template-columns:repeat(2,1fr)}
  .av-stat{padding:34px 20px 34px 0!important;border-right:none;border-bottom:1px solid var(--line)}
  .av-stat:nth-child(odd){border-right:1px solid var(--line)}
  .av-stat:nth-child(even){padding-left:20px!important}
  .av-stat:nth-last-child(-n+2){border-bottom:none}
  .av-grid,.av-skills{grid-template-columns:1fr}
  .av-card.feat{flex-direction:column}
  .av-card.feat .av-card-art{min-height:0;aspect-ratio:16/10;border-right:none;border-bottom:2px solid var(--line)}
  .av-prof{grid-template-columns:1fr;gap:40px}
}
@media (max-width:640px){
  .av-section{padding:80px 0}
  .av-facts,.av-mets{grid-template-columns:1fr 1fr}
  .av-two,.av-outs,.av-extras{grid-template-columns:1fr}
  .av-skill{grid-template-columns:1fr;gap:4px}
  .av-brow{grid-template-columns:1fr 70px;gap:6px 10px}
  .av-blab{grid-column:1 / -1}
  .av-modal{padding:0;align-items:flex-end}
  .av-sheet{max-height:94vh;border-radius:16px 16px 0 0}
  .av-sb{padding:26px 20px 34px}
  .av-card-body,.av-card.feat .av-card-body{padding:22px 22px 20px}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation:none!important;transition:none!important}
  .rv{opacity:1;transform:none}
  .av-draw text,.av-draw .keep{opacity:1}
  .av-draw svg{visibility:visible}
  .av-g-bar{transform:none}.av-g-today{opacity:1}
}
`;

/* --------------------------------- hooks ---------------------------------- */

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduceMotion() || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Reveal({ children, delay = 0, className = "", as = "div", style }) {
  const [ref, inView] = useInView();
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={"rv " + (inView ? "in " : "") + className}
      style={{ "--d": delay + "ms", ...style }}
    >
      {children}
    </Tag>
  );
}

/* Wraps an SVG drawing: every stroke draws itself in when scrolled into view.
   Elements with class "keep" (dashed lines) and text fade in instead. */
function Draw({ children, className = "", style, immediate = false }) {
  const [ref, inView] = useInView(0.2);
  const shapesRef = useRef([]);
  const [prep, setPrep] = useState(false);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!reduceMotion()) {
      const shapes = Array.from(
        el.querySelectorAll(
          "path:not(.keep),line:not(.keep),polyline:not(.keep),polygon:not(.keep),circle:not(.keep),rect:not(.keep),ellipse:not(.keep)"
        )
      );
      shapes.forEach((s, i) => {
        const d = Math.min(i, 40) * 28;
        s.setAttribute("pathLength", "1");
        s.style.strokeDasharray = "1 1";
        s.style.strokeDashoffset = "1";
        s.style.fillOpacity = "0";
        s.style.transition =
          "stroke-dashoffset 1.3s cubic-bezier(.45,.05,.3,1) " + d + "ms, fill-opacity .6s ease " + (d + 600) + "ms";
      });
      shapesRef.current = shapes;
    }
    setPrep(true);
  }, []);
  // Wait two frames after the hidden state is painted so the transition runs.
  useEffect(() => {
    if (!prep || !(immediate || inView)) return;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => {
        shapesRef.current.forEach((s) => {
          s.style.strokeDashoffset = "0";
          s.style.fillOpacity = "1";
        });
        setGo(true);
      });
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [prep, immediate, inView]);
  return (
    <div ref={ref} className={"av-draw " + (prep ? "prep " : "") + (go ? "drawn " : "") + className} style={style}>
      {children}
    </div>
  );
}

function CountUp({ to, decimals = 0, prefix = "", suffix = "", duration = 1400 }) {
  const [ref, inView] = useInView(0.4);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduceMotion()) {
      setVal(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / duration);
      const e = 1 - Math.pow(1 - k, 3);
      setVal(to * e);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, decimals, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function useScrollState() {
  const [s, setS] = useState({ y: 0, p: 0 });
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const d = document.documentElement;
        const max = d.scrollHeight - window.innerHeight;
        setS({ y: window.scrollY, p: max > 0 ? Math.min(1, window.scrollY / max) : 0 });
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return s;
}

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function SectionHead({ eyebrow, title, lede }) {
  return (
    <Reveal className="av-head">
      <p className="av-eyebrow">{eyebrow}</p>
      <h2 className="av-h2">{title}</h2>
      {lede ? <p className="av-lede">{lede}</p> : null}
    </Reveal>
  );
}

/* ------------------------- technical drawings (SVG) ------------------------ */
/* Schematic line drawings in the deck's style. Each draws itself in on scroll
   (see <Draw>). `dark` switches to the ink-background palette. */

const pal = (dark) =>
  dark
    ? { s: C.softDark, f: "#5B6878", a: C.accDark, bg: C.ink, t: C.softDark, w: C.paper }
    : { s: C.ink, f: "#9AA2AC", a: C.acc, bg: C.paper, t: C.muted, w: C.ink };

const TXT = { fontFamily: "Inter, Arial, sans-serif", letterSpacing: "0.04em" };

function RobotDrawing({ dark = true, hero = false }) {
  const p = pal(dark);
  return (
    <svg viewBox="0 0 590 460" role="img" aria-label="Line drawing of a small robot arm carrying a self-clamping drill head on an aluminium workpiece, with drilling thrust reacted through the workpiece" preserveAspectRatio="xMidYMid meet">
      {/* floor + base */}
      <line x1="20" y1="418" x2="500" y2="418" stroke={p.f} strokeWidth="2" />
      <rect x="45" y="392" width="140" height="26" rx="6" fill={p.bg} stroke={p.s} strokeWidth="3" />
      <line x1="115" y1="392" x2="115" y2="352" stroke={p.s} strokeWidth="12" strokeLinecap="round" />
      {/* links */}
      <line x1="115" y1="352" x2="168" y2="148" stroke={p.s} strokeWidth="12" strokeLinecap="round" />
      <line x1="168" y1="148" x2="345" y2="168" stroke={p.s} strokeWidth="12" strokeLinecap="round" />
      <line x1="345" y1="168" x2="345" y2="206" stroke={p.s} strokeWidth="12" strokeLinecap="round" />
      {/* joints */}
      <circle cx="115" cy="352" r="16" fill={p.bg} stroke={p.s} strokeWidth="4" />
      <circle cx="168" cy="148" r="16" fill={p.bg} stroke={p.s} strokeWidth="4" />
      <circle cx="345" cy="168" r="16" fill={p.bg} stroke={p.s} strokeWidth="4" />
      {/* workpiece */}
      <rect x="230" y="360" width="250" height="46" rx="4" fill={dark ? C.lineDark : C.paper2} stroke={p.s} strokeWidth="2.5" />
      <g stroke={p.f} strokeWidth="1.5">
        <line x1="250" y1="406" x2="270" y2="386" />
        <line x1="440" y1="406" x2="460" y2="386" />
        <line x1="455" y1="406" x2="475" y2="386" />
      </g>
      <text x="446" y="388" fontSize="12" fill={p.t} textAnchor="end" style={TXT}>6082 Al</text>
      {/* pressure-foot clamp */}
      <rect x="318" y="206" width="54" height="78" rx="8" fill={p.bg} stroke={p.a} strokeWidth="4" />
      <line x1="326" y1="266" x2="282" y2="350" stroke={p.a} strokeWidth="5" strokeLinecap="round" />
      <line x1="364" y1="266" x2="408" y2="350" stroke={p.a} strokeWidth="5" strokeLinecap="round" />
      <rect x="262" y="350" width="40" height="10" rx="3" fill={p.a} stroke={p.a} strokeWidth="1" />
      <rect x="388" y="350" width="40" height="10" rx="3" fill={p.a} stroke={p.a} strokeWidth="1" />
      {/* drill bit — feeds into the work */}
      <g className={hero ? "av-drill" : undefined}>
        <rect x="337" y="284" width="16" height="14" rx="3" fill={p.bg} stroke={p.w} strokeWidth="2.5" />
        <line x1="345" y1="298" x2="345" y2="342" stroke={p.w} strokeWidth="4" strokeLinecap="round" />
      </g>
      {hero ? (
        <g className="av-spark">
          <circle cx="345" cy="360" r="5" fill={p.a} className="keep" />
          <circle cx="345" cy="360" r="11" fill="none" stroke={p.a} strokeWidth="1.5" className="keep" />
        </g>
      ) : null}
      {/* thrust path: tip → workpiece → feet */}
      <path className={"keep" + (hero ? " av-flowline" : "")} d="M345 372 C 330 392 300 388 282 364" fill="none" stroke={p.a} strokeWidth="2.5" strokeDasharray="8 9" />
      <path className={"keep" + (hero ? " av-flowline" : "")} d="M345 372 C 360 392 390 388 408 364" fill="none" stroke={p.a} strokeWidth="2.5" strokeDasharray="8 9" />
      {/* annotations */}
      <line x1="390" y1="226" x2="440" y2="200" stroke={p.f} strokeWidth="1.5" />
      <text x="444" y="196" fontSize="13" fill={p.t} style={TXT}>suction-foot clamp</text>
      <line x1="353" y1="320" x2="440" y2="300" stroke={p.f} strokeWidth="1.5" />
      <text x="444" y="296" fontSize="13" fill={p.a} style={TXT}>Ø3 · 69.3 N</text>
      <text x="230" y="446" fontSize="12" fill={p.t} style={TXT}>thrust reacted through the workpiece, not the arm</text>
      <path className="keep" d="M210 110 C 260 70 330 90 360 128" fill="none" stroke={p.f} strokeWidth="1.5" strokeDasharray="5 6" />
      <text x="214" y="96" fontSize="12" fill={p.t} style={TXT}>arm stays unloaded</text>
    </svg>
  );
}

function Arrows({ x, cy, gap = 16, color }) {
  return (
    <g stroke={color} strokeWidth="1.6" fill={color}>
      {[cy - gap, cy, cy + gap].map((y, i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x + 16} y2={y} />
          <polygon points={`${x + 16},${y - 3.5} ${x + 23},${y} ${x + 16},${y + 3.5}`} stroke="none" />
        </g>
      ))}
    </g>
  );
}

function VenturiDrawing() {
  const p = pal(false);
  return (
    <svg viewBox="0 0 400 225" role="img" aria-label="Section drawing of a venturi flow meter with pressure tappings" preserveAspectRatio="xMidYMid meet">
      <line className="keep" x1="26" y1="118" x2="376" y2="118" stroke={p.f} strokeWidth="1" strokeDasharray="11 5 2 5" />
      <path d="M36 76 H120 C140 76 146 99 168 99 H212 C268 99 304 76 352 76" fill="none" stroke={p.s} strokeWidth="2.2" />
      <path d="M36 160 H120 C140 160 146 137 168 137 H212 C268 137 304 160 352 160" fill="none" stroke={p.s} strokeWidth="2.2" />
      <line x1="36" y1="66" x2="36" y2="170" stroke={p.s} strokeWidth="2.2" />
      <line x1="352" y1="66" x2="352" y2="170" stroke={p.s} strokeWidth="2.2" />
      <Arrows x={4} cy={118} color={C.blue} />
      <g stroke={p.s} strokeWidth="1.5" fill="none">
        <line x1="90" y1="76" x2="90" y2="62" />
        <circle cx="90" cy="57" r="4" />
        <line x1="205" y1="99" x2="205" y2="86" />
        <circle cx="205" cy="81" r="4" />
      </g>
      <text x="100" y="61" fontSize="10" fill={p.t} style={TXT}>p1</text>
      <text x="215" y="85" fontSize="10" fill={p.t} style={TXT}>p2</text>
      <g stroke={p.a} strokeWidth="1.6">
        <line x1="190" y1="99" x2="190" y2="84" />
        <line x1="190" y1="137" x2="190" y2="152" />
      </g>
      <text x="190" y="174" fontSize="10.5" fill={p.s} textAnchor="middle" style={TXT}>throat d  ·  β = d / D</text>
      <text x="190" y="44" fontSize="11" fill={C.accText} textAnchor="middle" style={{ ...TXT, fontWeight: 600 }}>β 0.5 · 0.6 · 0.7</text>
      <text x="36" y="205" fontSize="9.5" fill={p.t} style={TXT}>CNC ALUMINIUM + FDM PETG / ABS · ISO 5167-4</text>
    </svg>
  );
}

function WindTunnelDrawing() {
  const p = pal(false);
  return (
    <svg viewBox="0 0 400 225" role="img" aria-label="Side elevation of a desktop wind tunnel with contraction, test section, force balance and fan" preserveAspectRatio="xMidYMid meet">
      <path d="M88 77 C66 73 58 60 56 46" fill="none" stroke={p.s} strokeWidth="2" />
      <path d="M88 149 C66 153 58 166 56 180" fill="none" stroke={p.s} strokeWidth="2" />
      <line x1="88" y1="77" x2="132" y2="77" stroke={p.s} strokeWidth="2" />
      <line x1="88" y1="149" x2="132" y2="149" stroke={p.s} strokeWidth="2" />
      <g stroke={p.f} strokeWidth="1.2">
        <line x1="98" y1="80" x2="98" y2="146" />
        <line x1="106" y1="80" x2="106" y2="146" />
        <line x1="114" y1="80" x2="114" y2="146" />
        <line x1="122" y1="80" x2="122" y2="146" />
      </g>
      <path d="M132 77 C162 77 172 104 200 104" fill="none" stroke={p.s} strokeWidth="2" />
      <path d="M132 149 C162 149 172 122 200 122" fill="none" stroke={p.s} strokeWidth="2" />
      <line x1="200" y1="104" x2="268" y2="104" stroke={p.s} strokeWidth="2" />
      <line x1="200" y1="122" x2="268" y2="122" stroke={p.s} strokeWidth="2" />
      <g stroke={p.a} strokeWidth="1.6" fill="none">
        <path d="M216 117 h5 l3 -3 h6 l3 3 h5 v2 h-22 z" />
        <circle cx="221" cy="120" r="1.8" />
        <circle cx="233" cy="120" r="1.8" />
      </g>
      <line x1="227" y1="122" x2="227" y2="136" stroke={p.s} strokeWidth="1.2" />
      <rect x="218" y="136" width="18" height="10" rx="2" fill="none" stroke={p.s} strokeWidth="1.6" />
      <text x="227" y="160" fontSize="9.5" fill={p.t} textAnchor="middle" style={TXT}>HX711 24-bit</text>
      <line x1="268" y1="104" x2="320" y2="88" stroke={p.s} strokeWidth="2" />
      <line x1="268" y1="122" x2="320" y2="138" stroke={p.s} strokeWidth="2" />
      <rect x="320" y="84" width="38" height="58" rx="3" fill="none" stroke={p.s} strokeWidth="2" />
      <circle cx="339" cy="113" r="17" fill="none" stroke={p.s} strokeWidth="1.5" />
      <g stroke={p.s} strokeWidth="1.5">
        <line x1="339" y1="113" x2="339" y2="98" />
        <line x1="339" y1="113" x2="352" y2="120" />
        <line x1="339" y1="113" x2="326" y2="120" />
      </g>
      <g stroke={p.a} strokeWidth="1.3">
        <line x1="132" y1="64" x2="200" y2="64" />
        <line x1="132" y1="59" x2="132" y2="69" />
        <line x1="200" y1="59" x2="200" y2="69" />
      </g>
      <text x="166" y="54" fontSize="11" fill={C.accText} textAnchor="middle" style={{ ...TXT, fontWeight: 600 }}>CR 4:1</text>
      <Arrows x={10} cy={113} color={C.blue} />
      <text x="36" y="205" fontSize="9.5" fill={p.t} style={TXT}>BELL-MOUTH · STRAIGHTENER · STRAIN-GAUGE BALANCE</text>
    </svg>
  );
}

function BracketDrawing() {
  const p = pal(false);
  // Rig plate grid: columns B–J, rows 2–6 (as on the CADMAT test rig).
  const cols = ["B", "C", "D", "E", "F", "G", "H", "I", "J"];
  const cx = (i) => 66 + i * 36;
  const ry = (r) => 44 + (r - 2) * 34;
  const used = { "0-2": 1, "3-2": 1, "7-3": 1, "3-6": 1 };
  const B2 = [cx(0), ry(2)];
  const E2 = [cx(3), ry(2)];
  const I3 = [cx(7), ry(3)];
  const E6 = [cx(3), ry(6)];
  const plate =
    `M${E2[0]} ${E2[1] - 11} L${I3[0] - 6} ${I3[1] - 13} A14 14 0 0 1 ${I3[0] + 9} ${I3[1] + 11} ` +
    `L${E6[0] + 12} ${E6[1] + 7} A12 12 0 0 1 ${E6[0] - 9} ${E6[1] - 8} L${E2[0] + 38} ${E2[1] + 60} ` +
    `Q${E2[0] + 44} ${E2[1] + 50} ${E2[0] + 36} ${E2[1] + 42} L${E2[0] + 6} ${E2[1] + 10} Z`;
  const arm = `M${B2[0]} ${B2[1] - 5} H${E2[0]} V${B2[1] + 5} H${B2[0]} Z`;
  const bosses = [
    [B2, 11],
    [E2, 11],
    [I3, 14],
    [E6, 12],
  ];
  const holes = [
    [cx(4) + 10, ry(3) - 6, 9, 7, -15],
    [cx(5) + 6, ry(3) + 2, 9, 7, 20],
    [cx(4) + 12, ry(4) - 8, 8, 8, 0],
    [cx(4) + 4, ry(4) + 18, 6, 10, 25],
  ];
  return (
    <svg viewBox="0 0 400 225" role="img" aria-label="Final CADMAT bracket on the rig grid: a thin arm from B2 to E2 and a triangular plate with four lightening holes reaching the load point at I3, braced to E6" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="av-fea" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C9DAE8" />
          <stop offset="0.55" stopColor="#E6E9DF" />
          <stop offset="1" stopColor="#F4C49C" />
        </linearGradient>
      </defs>
      {/* rig plate */}
      <rect x="30" y="10" width="350" height="190" rx="8" fill={C.paper2} stroke={p.f} strokeWidth="1" />
      {cols.map((c, i) => (
        <text key={c} x={cx(i)} y="26" fontSize="9" fill={p.t} textAnchor="middle" style={{ ...TXT, fontWeight: 600 }}>
          {c}
        </text>
      ))}
      {[2, 3, 4, 5, 6].map((r) => (
        <text key={r} x="40" y={ry(r) + 3} fontSize="9" fill={p.t} textAnchor="middle" style={{ ...TXT, fontWeight: 600 }}>
          {r}
        </text>
      ))}
      <g fill="none" stroke={p.f} strokeWidth="1" strokeDasharray="2 2">
        {cols.map((c, i) =>
          [2, 3, 4, 5, 6].map((r) =>
            used[i + "-" + r] ? null : <circle key={c + r} className="keep" cx={cx(i)} cy={ry(r)} r="4.5" />
          )
        )}
      </g>
      {/* outline layer: strokes of every part (draws in first) */}
      <g fill="none" stroke={p.s} strokeWidth="4" strokeLinejoin="round">
        <path d={arm} />
        <path d={plate} />
        {bosses.map(([[x, y], r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>
      {/* fill layer: covers the inner halves so only the union's outline shows */}
      <g fill="url(#av-fea)" stroke="none">
        <path d={arm} />
        <path d={plate} />
        {bosses.map(([[x, y], r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>
      {/* lightening holes + fixing holes */}
      <g fill={C.paper2} stroke={p.s} strokeWidth="1.6">
        {holes.map(([x, y, rx, ryy, rot], i) => (
          <ellipse key={i} cx={x} cy={y} rx={rx} ry={ryy} transform={`rotate(${rot} ${x} ${y})`} />
        ))}
        {bosses.map(([[x, y]], i) => (
          <circle key={i} cx={x} cy={y} r="4.5" />
        ))}
      </g>
      {/* load at I3 */}
      <g stroke={p.a} strokeWidth="2.2" fill={p.a}>
        <line x1={I3[0]} y1={I3[1] + 18} x2={I3[0]} y2={I3[1] + 56} />
        <polygon points={`${I3[0] - 5},${I3[1] + 56} ${I3[0] + 5},${I3[1] + 56} ${I3[0]},${I3[1] + 65}`} stroke="none" />
      </g>
      <text x={I3[0] + 10} y={I3[1] + 50} fontSize="11.5" fill={C.accText} style={{ ...TXT, fontWeight: 700 }}>30 kg</text>
      <text x={cx(5) + 4} y={ry(6) + 4} fontSize="10.5" fill={C.blue} style={{ ...TXT, fontWeight: 700 }}>13.31 g</text>
      <text x={cx(5) + 4} y={ry(6) + 17} fontSize="9" fill={p.t} style={TXT}>δ 0.49 mm at 30 kg</text>
      <text x="30" y="216" fontSize="9.5" fill={p.t} style={TXT}>FINAL DESIGN · 4 mm ACRYLIC · FEA + MATLAB · NX CAM</text>
    </svg>
  );
}

function BridgeDrawing() {
  const p = pal(false);
  const bottom = [60, 130, 200, 270, 340];
  const top = [95, 165, 235, 305];
  const members = [];
  for (let i = 0; i < top.length; i++) {
    members.push([bottom[i], 158, top[i], 110]);
    members.push([top[i], 110, bottom[i + 1], 158]);
  }
  return (
    <svg viewBox="0 0 400 225" role="img" aria-label="Elevation of a Warren truss bridge carrying a 130 kg test load" preserveAspectRatio="xMidYMid meet">
      <line x1="60" y1="158" x2="340" y2="158" stroke={p.s} strokeWidth="2.6" />
      <line x1="95" y1="110" x2="305" y2="110" stroke={p.s} strokeWidth="2.2" />
      <g stroke={p.s} strokeWidth="1.8">
        {members.map((m, i) => (
          <line key={i} x1={m[0]} y1={m[1]} x2={m[2]} y2={m[3]} />
        ))}
      </g>
      <g fill={p.bg} stroke={p.s} strokeWidth="1.6">
        {bottom.map((x, i) => (
          <circle key={"b" + i} cx={x} cy="158" r="3" />
        ))}
        {top.map((x, i) => (
          <circle key={"t" + i} cx={x} cy="110" r="3" />
        ))}
      </g>
      <polygon points="51,173 69,173 60,161" fill="none" stroke={p.s} strokeWidth="1.6" />
      <polygon points="331,173 349,173 340,161" fill="none" stroke={p.s} strokeWidth="1.6" />
      <g stroke={p.a} strokeWidth="2.2" fill={p.a}>
        <line x1="200" y1="66" x2="200" y2="98" />
        <polygon points="195,98 205,98 200,107" stroke="none" />
      </g>
      <text x="200" y="56" fontSize="11.5" fill={C.accText} textAnchor="middle" style={{ ...TXT, fontWeight: 600 }}>130 kg test load</text>
      <g stroke={C.blue} strokeWidth="1.2">
        <line x1="60" y1="192" x2="340" y2="192" />
        <line x1="60" y1="187" x2="60" y2="197" />
        <line x1="340" y1="187" x2="340" y2="197" />
      </g>
      <text x="200" y="186" fontSize="10.5" fill={C.blue} textAnchor="middle" style={{ ...TXT, fontWeight: 600 }}>m = 798.7 g</text>
      <text x="36" y="214" fontSize="9.5" fill={p.t} style={TXT}>TRUSS ANALYSIS · BEST STRUCTURAL EFFICIENCY IN COHORT</text>
    </svg>
  );
}

function TrebuchetDrawing() {
  const p = pal(false);
  return (
    <svg viewBox="0 0 400 225" role="img" aria-label="Trebuchet elevation with predicted projectile trajectory to a target" preserveAspectRatio="xMidYMid meet">
      <line x1="28" y1="172" x2="372" y2="172" stroke={p.s} strokeWidth="2" />
      <g stroke={p.s} strokeWidth="2.2" fill="none">
        <line x1="118" y1="172" x2="150" y2="98" />
        <line x1="182" y1="172" x2="150" y2="98" />
        <line x1="131" y1="142" x2="169" y2="142" />
      </g>
      <line x1="112" y1="128" x2="224" y2="44" stroke={p.s} strokeWidth="2.6" />
      <circle cx="150" cy="98" r="4" fill={p.bg} stroke={p.s} strokeWidth="1.8" />
      <line x1="112" y1="128" x2="112" y2="140" stroke={p.s} strokeWidth="1.6" />
      <rect x="100" y="140" width="24" height="20" rx="2" fill="none" stroke={p.s} strokeWidth="2" />
      <line x1="224" y1="44" x2="242" y2="58" stroke={p.s} strokeWidth="1.5" />
      <circle cx="244" cy="60" r="4.5" fill={p.s} stroke={p.s} strokeWidth="1" />
      <path className="keep" d="M244 60 C282 18 332 64 354 158" fill="none" stroke={p.a} strokeWidth="1.8" strokeDasharray="5 5" />
      <g stroke={p.a} strokeWidth="2">
        <line x1="348" y1="158" x2="360" y2="170" />
        <line x1="360" y1="158" x2="348" y2="170" />
      </g>
      <text x="282" y="24" fontSize="10.5" fill={C.accText} style={{ ...TXT, fontWeight: 600 }}>x(t), y(t) · Excel</text>
      <text x="36" y="206" fontSize="9.5" fill={p.t} style={TXT}>ONE-WEEK SPRINT · PROJECT LEAD</text>
    </svg>
  );
}

/* ---------------------------------- data ----------------------------------- */
/* Sourced from the CV (Dec 2026), the Rolls-Royce venturi final report and the
   GW2 interim deck. Edit here — the UI is fully data-driven. */

const STATS = [
  { to: 130, suffix: " kg", l: "carried by a 798.7 g truss bridge, the lightest in the cohort" },
  { to: 69.3, decimals: 1, suffix: " N", l: "drilling thrust my robot drill head reacts, where the arm alone holds 8.5–13.7 N" },
  { to: 0.19, decimals: 2, suffix: " µm", l: "Ra on the machined Rolls-Royce venturi, against an ISO limit of 2.8 µm" },
  { to: 24, suffix: "-bit", l: "ADC resolution in my wind-tunnel force balance" },
];

const PROJECTS = [
  {
    id: "01",
    featured: true,
    live: true,
    title: "Stiff Robots for Metal Machining",
    context: "Individual Part C project · Loughborough University",
    period: "Oct 2026 – ongoing",
    status: "In progress",
    role: "Concepts, calculations, CAD & build",
    team: "Individual (supervised)",
    summary:
      "Robot arms are cheap and have a big reach, but they bend when they cut: a typical industrial arm is under 1 N/µm stiff against over 50 N/µm for a CNC machine tool. My calculations show the lab’s small arm can hold only 8.5–13.7 N against the 69.3 N needed to drill a 3 mm hole in aluminium. So rather than stiffening the whole arm, I’m designing a drill head that clamps itself to the workpiece, so the cutting thrust never travels back through the arm.",
    brief:
      "Design, build and test a lightweight drill head for the lab’s OpenMANIPULATOR-X that measurably increases stiffness along the drill axis when drilling aluminium, while keeping the arm’s workspace and degrees of freedom.",
    constraints: [
      "£100 build budget, parts from approved suppliers",
      "Servo limit: 2.05 N·m per joint (half of the 4.1 N·m stall)",
      "0.5 kg payload and 380 mm reach",
      "Keep the arm’s workspace and degrees of freedom",
    ],
    cycle: [
      { k: "Research", t: "Literature on robot stiffness, joint-stiffness identification and drilling loads; the 2018 Lai et al. support-arm robot as datum" },
      { k: "Concepts", t: "10 stiffening concepts scored in a weighted Pugh matrix; top three taken to CAD; self-clamping head (Option B) selected 27 Nov" },
      { k: "Calc 1", t: "Sandvik drilling model: 3 mm drill in 6082 Al at 0.04 mm/rev → 46.2 N, 69.3 N design thrust with a 1.5 safety factor" },
      { k: "Calc 2", t: "Robot statics in MATLAB, τ = JᵀF: the shoulder would need 479–765% of its allowable torque, so the arm holds only 8.5–13.7 N" },
      { k: "Calc 3", t: "Joint-stiffness model C = J Kθ⁻¹ Jᵀ: tip stiffness 0.31–3.05 N/mm, so 23–220 mm of tip movement at full thrust" },
      { k: "Design", t: "Three over-centre toggle legs with Ø36 mm suction feet, DC spindle and N20 lead-screw feed; pump and electronics kept at the base" },
      { k: "Next", t: "FEA of legs and barrel, measure joint stiffness on the robot, then build, ROS drilling cycle and stiffness tests (Feb–Mar 2027)" },
    ],
    outcomes: [
      "Showed from first principles that the arm can hold only 8.5–13.7 N of the 69.3 N drilling thrust",
      "Scored 10 concepts with a weighted Pugh matrix and selected a self-clamping drill head",
      "Designed the head in CAD with an exploded view and motion study: toggle-leg suction clamp, spindle sled and ~10 mm lead-screw feed",
      "Kept wrist mass to about 0.33 kg by moving the pump, valve, supply and driver to the base",
      "Rejected an 18,000 rpm motor that was 15× short of the 0.081 N·m needed and chose one with 2× torque margin",
      "Characterised the lab robot: Dynamixel servos, ROS on a Raspberry Pi, link lengths and torque limits",
    ],
    metrics: [
      { v: "69.3 N", l: "design thrust" },
      { v: "8.5–13.7 N", l: "arm alone can hold" },
      { v: "10 → 1", l: "concepts to design" },
      { v: "~0.33 kg", l: "head on the wrist" },
    ],
    chart: {
      title: "Drilling thrust against what the arm can hold, N",
      max: 69.3,
      rows: [
        { l: "Drilling needs (3 mm, 6082 Al)", v: 69.3, kind: "acc" },
        { l: "Arm holds, near pose", v: 13.7, kind: "" },
        { l: "Arm holds, mid pose", v: 10.2, kind: "" },
        { l: "Arm holds, far pose", v: 8.5, kind: "" },
      ],
      note: "Planar 3R statics, τ = JᵀF plus gravity, at a 2.05 N·m servo limit. The clamp is designed so close to none of this thrust goes through the arm.",
    },
    tags: ["Robotics", "MATLAB statics", "Pugh matrix", "Siemens NX"],
    Drawing: RobotDrawing,
    darkArt: true,
    drawingCaption: "Schematic: self-clamping drill head reacting thrust through the workpiece",
    images: [],
    docs: [],
    span: { start: [2026, 10], end: null, plan: [2027, 5] },
  },
  {
    id: "02",
    title: "Venturi Flow-Metering Study",
    context: "Industry-based project with Rolls-Royce Submarines",
    period: "Oct 2025 – Mar 2026",
    status: "Complete",
    role: "Design, CAD & uncertainty analysis",
    team: "5 engineers",
    summary:
      "A closed-loop water rig, built with Rolls-Royce Submarines, to quantify how venturi throat diameter (β ratio) drives flow-rate measurement uncertainty. Taken from Siemens NX CAD through CNC-machined aluminium and FDM-printed venturis to testing and a recommended throat-diameter tolerance, for £73.59 of a £100 budget.",
    brief:
      "Rolls-Royce wanted to understand how throat diameter affects the uncertainty of a venturi flow measurement. Our team designed, built and tested a rig to answer that with data, and recommended a throat-diameter tolerance to minimise error.",
    constraints: [
      "£100 budget for the whole rig: one CNC venturi alone cost £50",
      "Geometry and surface finish to ISO 5167-4",
      "Bench pump capped flow at 30 L/min",
      "Instrument resolution: ±0.5 L/min rotameter, ±0.005 bar Bourdon gauges",
    ],
    cycle: [
      { k: "Brief", t: "Scoped with Rolls-Royce engineers: how does β drive flow-rate uncertainty?" },
      { k: "CAD", t: "Full Siemens NX model of the venturi assembly and rig adaptors" },
      { k: "Analysis", t: "Hand calculations and an analytical uncertainty model across operating conditions" },
      { k: "Make", t: "CNC-machined aluminium venturi (β 0.7), plus FDM PETG HF (β 0.5) and ABS (β 0.6) on a Bambu H2D" },
      { k: "Test", t: "Closed-loop rig with rotameter and gauges; surface roughness measured by profilometer" },
      { k: "Report", t: "Technical report and presentation to Rolls-Royce and academic staff" },
    ],
    outcomes: [
      "Compared β = 0.5, 0.6 and 0.7 venturis across machined and printed builds",
      "Recommended a throat-diameter tolerance to minimise flow-rate uncertainty",
      "Profilometer check: machined Ra 0.19 µm met the ISO limit; printed PETG at 14.9 µm did not",
      "Diagnosed rig errors (sharp adaptor transitions, a faulty gauge) behind low discharge coefficients",
      "Delivered the rig at £73.59 against the £100 budget",
      "Proposed an ADS1115 16-bit ADC and Arduino upgrade for 64× finer pressure resolution",
    ],
    metrics: [
      { v: "β 0.5–0.7", l: "geometries tested" },
      { v: "0.19 µm", l: "machined Ra" },
      { v: "£73.59", l: "of £100 budget" },
      { v: "5", l: "person team" },
    ],
    chart: {
      title: "Internal surface roughness Ra, µm",
      max: 14.92,
      rows: [
        { l: "CNC aluminium (β 0.7)", v: 0.19, kind: "" },
        { l: "ISO 5167-4 limit (d = 28 mm)", v: 2.8, kind: "mute" },
        { l: "FDM PETG HF (β 0.5)", v: 14.92, kind: "acc" },
      ],
      note: "ISO 5167-4 allows Ra ≤ 10⁻⁴·d. Surface finish was one of the main drivers of the difference in discharge coefficient between the builds.",
    },
    tags: ["Siemens NX", "Uncertainty analysis", "CNC", "FDM", "ISO 5167-4"],
    Drawing: VenturiDrawing,
    drawingCaption: "Schematic venturi section: pressure tappings p1/p2 and interchangeable throat",
    images: [
      { url: "/images/Venturi.png", caption: "CNC-machined aluminium venturi with pressure gauges" },
      { url: "/images/Venturi_Rig.png", caption: "Venturi installed on the closed-loop test rig" },
      { url: "/images/Venturi_3dprint.png", caption: "3D-printed venturi with gauges fitted" },
    ],
    // Add report PDFs to public/Docs and list them here, e.g.
    // { name: "Final technical report", type: "PDF", href: "/Docs/RR_Venturi_Report.pdf" },
    docs: [],
    span: { start: [2025, 10], end: [2026, 3] },
  },
  {
    id: "03",
    live: true,
    title: "Desktop Wind Tunnel",
    context: "Personal project: aero, electronics and firmware, end to end",
    period: "Apr 2026 – ongoing",
    status: "In progress",
    role: "Everything: aero design, CAD, PCB, build",
    team: "Solo",
    summary:
      "A self-funded desktop wind tunnel for measuring drag on 1/64 model cars. A bell-mouth inlet, 4:1 contraction and flow straightener give a uniform test section; a strain-gauge balance read by a 24-bit HX711 ADC measures the force; and a dual-layer PCB I designed in EasyEDA runs data acquisition and fan-speed control.",
    brief:
      "Build a rig that can resolve the tiny aerodynamic forces on 1/64 model cars at a desk, from the intake lip to the electronics, within the limits of a consumer 3D printer.",
    constraints: [
      "180 × 180 × 180 mm build volume, far smaller than the tunnel",
      "Desktop footprint and a self-funded budget",
      "Very small drag forces to resolve reliably",
    ],
    cycle: [
      { k: "Concept", t: "Bell-mouth inlet, 4:1 area contraction and flow straightener for a uniform velocity profile" },
      { k: "CAD", t: "Multi-part interlocking assembly with tongue-and-groove joints to beat the build volume" },
      { k: "Electronics", t: "Strain-gauge load cell on a 24-bit HX711; dual-layer EasyEDA PCB for DAQ and fan control" },
      { k: "Build", t: "Printing, support removal and smoothing of internal surfaces in the test section" },
      { k: "Test", t: "Drag measurement on 1/64 cars and hardware–software debugging" },
      { k: "Iterate", t: "Ongoing: balance sensitivity and flow quality" },
    ],
    outcomes: [
      "Tunnel prints within a 180 mm cube and assembles into an aligned, continuous duct",
      "Custom force balance resolving drag on 1/64-scale models",
      "Self-designed dual-layer PCB automating data capture and fan regulation",
      "Post-processed internal surfaces to cut roughness and flow disturbance in the test section",
    ],
    metrics: [
      { v: "4:1", l: "contraction ratio" },
      { v: "24-bit", l: "HX711 ADC" },
      { v: "2-layer", l: "custom PCB" },
      { v: "1:64", l: "model scale" },
    ],
    tags: ["Aerodynamics", "PCB design", "HX711", "FDM"],
    Drawing: WindTunnelDrawing,
    drawingCaption: "Schematic tunnel elevation: bell-mouth, straightener, 4:1 contraction, balance, fan",
    images: [
      { url: "/images/Initial tunnel.png", caption: "Tunnel CAD: bell-mouth and contraction" },
      { url: "/images/Flow straightener.png", caption: "Honeycomb flow straightener CAD" },
      { url: "/images/PCB.png", caption: "Dual-layer PCB for data acquisition and fan control" },
    ],
    models: [
      { url: "/models/DoIt12.stl", caption: "Contraction section" },
      { url: "/models/Flow straightener.stl", caption: "Flow straightener" },
    ],
    docs: [],
    span: { start: [2026, 4], end: null },
  },
  {
    id: "04",
    title: "CADMAT Bracket Competition",
    context: "Design–make competition: a lightweight acrylic bracket",
    period: "Feb – Mar 2026",
    status: "Complete",
    role: "Concepts, analysis & testing",
    team: "3 engineers",
    summary:
      "A bracket cut from 4 mm acrylic, scored on carrying as much load as possible at minimum deflection and, above all, minimum mass. FEA showed which members did no work, a MATLAB model checked every member’s stress, and NX CAM made it. Between test rounds we cut the mass from 20.27 g to 13.31 g, raising our design score by 75% and our ranking by nine places.",
    brief:
      "Design a lightweight acrylic bracket that supports the maximum load with the minimum deflection, fixed to the test rig at set points.",
    constraints: [
      "4 mm acrylic sheet",
      "At least one fixing in column B and two from columns D–G",
      "Score = ML¹·³ · (2δ)⁻⁰·⁵ · m⁻¹·⁴ + bonus, so mass mattered most",
      "25% bonus only if it broke between 25 and 30 kg",
    ],
    cycle: [
      { k: "Concepts", t: "Each of us proposed bracket layouts across the fixing grid" },
      { k: "FEA", t: "NX FEA showed members beyond the first fixings were effectively zero-force, so they were removed" },
      { k: "MATLAB", t: "Iterated the load through every node combination and checked stress in each 4 × 4 mm arm stayed below yield" },
      { k: "Material", t: "Measured acrylic stiffness from a physical test (E ≈ 3.0 GPa) against the 1.5 GPa assumed for buckling" },
      { k: "CAM", t: "NX CAM toolpaths to machine the bracket from sheet" },
      { k: "Test & refine", t: "First test at 20.27 g; iterated the skeleton, sanded and removed stress raisers; final test at 13.31 g" },
    ],
    outcomes: [
      "Mass down 34.3%, from 20.27 g to 13.31 g, while still carrying 30 kg",
      "Design score up 75%, from 57,586 to 100,540, and ranking up nine places",
      "Deflection better than about 80% of teams: 0.49 mm at 30 kg",
      "Lesson: still about 20% heavier than the average bracket, so weight was the next gain",
      "Lesson: linear buckling FEA is unreliable on odd geometry; we would use a second test block to find the buckling point deliberately",
    ],
    metrics: [
      { v: "−34.3%", l: "mass" },
      { v: "+75%", l: "design score" },
      { v: "0.49 mm", l: "deflection at 30 kg" },
      { v: "+9", l: "places in ranking" },
    ],
    chart: {
      title: "Bracket mass, g",
      max: 20.27,
      rows: [
        { l: "First test", v: 20.27, kind: "mute" },
        { l: "Final design", v: 13.31, kind: "acc" },
      ],
      note: "Both versions carried 30 kg. Deflection at 30 kg: 0.46 mm first, 0.49 mm final.",
    },
    tags: ["NX FEA", "MATLAB", "NX CAM", "Lightweighting"],
    Drawing: BracketDrawing,
    drawingCaption: "Final bracket on the rig grid (schematic): fixings B2, E2, E6, load at I3",
    images: [
      { url: "/images/Buckling_FEA.png", caption: "NX analysis of the final bracket with its lightening holes" },
      { url: "/images/Deflection_FEA_2.png", caption: "NX deflection study during the iterations" },
    ],
    docs: [{ name: "MATLAB node-optimisation script", type: "M", href: "/Docs/Combined_OptimalNodes.m" }],
    span: { start: [2026, 2], end: [2026, 3] },
  },
  {
    id: "05",
    title: "Smart Campus Bridge",
    context: "Detailed design–build · best structural efficiency in the cohort",
    period: "Apr 2025",
    status: "Complete",
    role: "Truss analysis & CAD",
    team: "Team project",
    summary:
      "The lightest bridge in the cohort at 798.7 g, which still carried a 130 kg test load, about 163 times its own mass, and achieved the best structural-efficiency score in the year.",
    brief: "Design, cost and build a model bridge to the structural requirement at the best balance of strength, weight and cost.",
    constraints: ["Fixed materials budget", "Strength, weight and cost scored together", "Fabrication from the CAD drawings"],
    cycle: [
      { k: "Analysis", t: "Truss analysis to optimise members for strength, weight and cost" },
      { k: "CAD", t: "Detailed models defining geometry and material use" },
      { k: "Build", t: "Fabrication guided by the CAD drawings" },
      { k: "Test", t: "130 kg load test, passed" },
    ],
    outcomes: [
      "798.7 g: the lightest bridge in the cohort",
      "Withstood 130 kg, about 163× its own mass",
      "Best structural-efficiency score in the cohort",
    ],
    metrics: [
      { v: "798.7 g", l: "total mass" },
      { v: "130 kg", l: "load held" },
      { v: "163×", l: "load-to-mass" },
      { v: "1st", l: "efficiency" },
    ],
    tags: ["Truss analysis", "CAD", "Cost analysis"],
    Drawing: BridgeDrawing,
    drawingCaption: "Schematic truss: 130 kg centre load on a 798.7 g structure",
    images: [
      { url: "/images/Bridge.jpg", caption: "The finished bridge" },
      { url: "/images/Assembly_1.png", caption: "Bridge assembly drawing" },
    ],
    docs: [],
    span: { start: [2025, 4], end: [2025, 4] },
  },
  {
    id: "06",
    title: "Trebuchet Sprint",
    context: "One-week design–build–test challenge as project lead",
    period: "Oct 2024",
    status: "Complete",
    role: "Project lead",
    team: "Team project",
    summary:
      "A one-week sprint, leading the team through design, build and test of a trebuchet able to hit several targets, with launch angles predicted from equations of motion modelled in Excel.",
    brief: "Seven days from concept to a working prototype accurate enough to hit several target distances.",
    constraints: ["Seven days, concept to test", "Several target distances", "Hand tools and stock materials"],
    cycle: [
      { k: "Lead", t: "Owned the plan and prioritised tasks to deliver on deadline" },
      { k: "Model", t: "Equations of motion in Excel to predict trajectory and launch angle per target" },
      { k: "Build", t: "Coordinated the build of the prototype" },
      { k: "Tune", t: "Adjusted counterweight mass and sling length after test launches" },
    ],
    outcomes: [
      "Functional prototype delivered on the one-week deadline",
      "Launch angles for each target predicted from the Excel model",
      "Range accuracy and consistency improved by iteration",
    ],
    metrics: [
      { v: "1 week", l: "concept to test" },
      { v: "Lead", l: "role" },
      { v: "Multi", l: "target ranges" },
    ],
    tags: ["Leadership", "Excel modelling", "Rapid prototyping"],
    Drawing: TrebuchetDrawing,
    drawingCaption: "Schematic trebuchet with Excel-predicted trajectory",
    images: [],
    docs: [],
    span: { start: [2024, 10], end: [2024, 10] },
  },
];

const SKILLS = [
  {
    name: "Design & CAD",
    items: [
      { n: "Siemens NX", e: "Primary CAD on every project: parts, assemblies, drawings" },
      { n: "NX Open Python", e: "Parametric concept models driven by journals (robot stiffening)" },
      { n: "GD&T", e: "Drawings toleranced for manufacture" },
      { n: "DFMA", e: "Interlocking printed assemblies designed around a 180 mm build volume" },
    ],
  },
  {
    name: "Analysis",
    items: [
      { n: "First-principles models", e: "Robot statics (τ = JᵀF), joint stiffness and drilling loads" },
      { n: "NX FEA", e: "Found zero-force members to cut bracket mass by a third (CADMAT)" },
      { n: "Uncertainty analysis", e: "Throat-tolerance recommendation for Rolls-Royce" },
      { n: "Testing", e: "Load and deflection tests, material stiffness from physical data" },
    ],
  },
  {
    name: "Manufacture & build",
    items: [
      { n: "NX CAM", e: "Self-generated CNC toolpaths, machined and tested" },
      { n: "FDM printing", e: "PETG and ABS functional parts, incl. post-processing" },
      { n: "Machining", e: "CNC aluminium venturi: turned, bored and screw-cut" },
      { n: "PCB assembly", e: "Dual-layer EasyEDA board, through-hole soldering" },
    ],
  },
  {
    name: "Software & data",
    items: [
      { n: "MATLAB", e: "Robot statics and truss stress scripts; 8th in the cohort exam" },
      { n: "Python", e: "NX Open scripting, SQLite and API integration" },
      { n: "Excel", e: "Numerical and trajectory modelling" },
      { n: "EasyEDA", e: "Schematic capture and two-layer board layout" },
    ],
  },
];

const BIO = [
  "I’m a third-year mechanical engineering student at Loughborough who likes owning the whole loop: research it, model it, analyse it, make it, test it. My current project is working out how to make low-cost robot arms stiff enough to machine metal; before that I helped build a flow-metering rig for Rolls-Royce Submarines, and I’m building a desktop wind tunnel, PCB and all, in my spare time.",
  "The tools I reach for most are Siemens NX (CAD, FEA, CAM and NX Open), MATLAB and Python, and the workshop: FDM printing, CNC and PCB assembly.",
];

const EDUCATION = [
  { q: "BEng Mechanical Engineering with Placement Year", s: "Loughborough University", d: "2024 – 2028" },
  { q: "A-Levels: Mathematics, Physics, Computer Science", s: "Reading School", d: "2017 – 2024" },
];

const EXTRAS = [
  { t: "LAMDA Grade 8, Speaking", d: "Distinction: confident presenting technical work" },
  { t: "Computer science mentor", d: "Tutoring GCSE students in programming" },
  { t: "Assistant cricket coach", d: "Under-9s, Shinfield Cricket Club" },
  { t: "Scout leader", d: "Led diverse groups at Eurocamp" },
];

/* ------------------------------ nav + hero --------------------------------- */

const NAV = [
  ["Projects", "projects"],
  ["Timeline", "timeline"],
  ["Skills", "skills"],
  ["Profile", "profile"],
  ["Contact", "contact"],
];
const NAV_IDS = NAV.map((n) => n[1]);

function Nav() {
  const { y, p } = useScrollState();
  const active = useActiveSection(NAV_IDS);
  const [open, setOpen] = useState(false);
  const solid = y > 40 || open;
  return (
    <header className={"av-nav" + (solid ? " solid" : "")}>
      <div className="av-wrap av-nav-in">
        <a className="av-logo" href="#top" aria-label="Back to top">
          <span className="av-logo-mark">AV</span>
          <span>Ajitesh Vardhan</span>
        </a>
        <nav className="av-links" aria-label="Primary">
          {NAV.map(([t, id]) => (
            <a key={id} href={"#" + id} className={"av-link" + (active === id ? " on" : "")}>
              {t}
            </a>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <a className="av-btn av-btn--acc av-cvbtn" style={{ padding: "11px 16px", fontSize: 14 }} href={LINKS.cv} download>
            CV <Download size={15} />
          </a>
          <button type="button" className="av-burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="av-mobile">
          {NAV.map(([t, id]) => (
            <a key={id} href={"#" + id} className="av-link" onClick={() => setOpen(false)}>
              {t}
            </a>
          ))}
          <a className="av-btn av-btn--acc" style={{ alignSelf: "flex-start" }} href={LINKS.cv} download onClick={() => setOpen(false)}>
            Download CV <Download size={16} />
          </a>
        </div>
      ) : null}
      <div className="av-progress" style={{ width: p * 100 + "%" }} aria-hidden="true" />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="av-hero">
      <div className="av-hero-grid" aria-hidden="true" />
      <div className="av-wrap av-hero-in">
        <div>
          <p className="av-eyebrow rv in" style={{ animation: "av-fade .8s ease both" }}>
            Mechanical engineering portfolio
          </p>
          <h1 className="av-h1">
            <span className="ln">
              <span>Ajitesh</span>
            </span>
            <span className="ln">
              <span>Vardhan</span>
            </span>
          </h1>
          <p className="av-hero-sub" style={{ animation: "av-pop .9s cubic-bezier(.2,.8,.2,1) .35s both" }}>
            Mechanical engineering student at <b>Loughborough University</b>. I take designs from first-principles
            models and Siemens NX through to parts I can make and test: currently <b>stiffening low-cost robot
            arms to drill metal</b> with a self-clamping drill head, after a flow-metering study with <b>Rolls-Royce Submarines</b>.
          </p>
          <div style={{ animation: "av-pop .9s cubic-bezier(.2,.8,.2,1) .5s both" }}>
            <div className="av-ctas">
              <a className="av-btn av-btn--acc" href="#projects">
                See my work <ArrowRight size={17} className="mv" />
              </a>
              <a className="av-btn av-btn--ghost-d" href={LINKS.cv} download>
                Download CV <Download size={17} />
              </a>
            </div>
            <div className="av-contacts">
              <a className="av-ilink" href={"mailto:" + LINKS.email}>
                <Mail size={15} /> {LINKS.email}
              </a>
              <a className="av-ilink" href={LINKS.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={15} /> LinkedIn
              </a>
              <span className="av-ilink">
                <MapPin size={15} /> {LINKS.location}
              </span>
            </div>
          </div>
        </div>
        <Draw className="av-hero-art" immediate>
          <RobotDrawing dark hero />
        </Draw>
      </div>
      <a className="av-scroll" href="#work" aria-label="Scroll to content" />
    </section>
  );
}

function Stats() {
  return (
    <section className="av-stats" id="work" aria-label="Key results">
      <div className="av-wrap av-stats-in">
        {STATS.map((s, i) => (
          <Reveal key={i} className="av-stat" delay={i * 100}>
            <div className="av-stat-v">
              <CountUp to={s.to} decimals={s.decimals || 0} prefix={s.prefix || ""} suffix={s.suffix || ""} />
            </div>
            <p className="av-stat-l">{s.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- projects --------------------------------- */

function ProjectCard({ p, onOpen }) {
  const Art = p.Drawing;
  return (
    <button
      type="button"
      className={"av-card" + (p.featured ? " feat" : "")}
      onClick={() => onOpen(p)}
      aria-haspopup="dialog"
      aria-label={"Open case study: " + p.title}
    >
      <Draw className="av-card-art">
        <Art dark={!!p.darkArt} />
        <span className="av-chip">{p.featured ? "Current · " + p.id : "PRJ " + p.id}</span>
      </Draw>
      <div className="av-card-body">
        <div className="av-meta">
          <span>{p.period}</span>
          <span className={p.live ? "live" : ""}>{p.status}</span>
        </div>
        <h3 className="av-card-t">{p.title}</h3>
        <p className="av-card-c">{p.featured ? p.summary.split(". ")[0] + "." : p.context}</p>
        <div className="av-kpis">
          {p.metrics.slice(0, p.featured ? 4 : 3).map((m) => (
            <div key={m.l}>
              <div className="av-kpi-v">{m.v}</div>
              <div className="av-kpi-l">{m.l}</div>
            </div>
          ))}
        </div>
        <div className="av-card-foot">
          <div className="av-tags">
            {p.tags.slice(0, 3).map((t) => (
              <span key={t} className="av-tag">
                {t}
              </span>
            ))}
          </div>
          <span className="av-open">
            Case study <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </button>
  );
}

function Projects({ onOpen }) {
  return (
    <section id="projects" className="av-section">
      <div className="av-wrap">
        <SectionHead
          eyebrow="Selected work"
          title="Projects, from brief to test"
          lede="Each one opens as a case study: the brief, the constraints, the design cycle and what came out of it."
        />
        <div className="av-grid">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={p.featured ? 0 : (i % 2) * 110} style={p.featured ? { gridColumn: "1 / -1" } : undefined}>
              <ProjectCard p={p} onOpen={onOpen} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* One WebGL canvas at a time; tabs switch between a project's models. */
function ModelViewer({ models }) {
  const [i, setI] = useState(0);
  const m = models[Math.min(i, models.length - 1)];
  const src = m.url.startsWith("data:") ? m.url : encodeURI(m.url);
  return (
    <div>
      {models.length > 1 ? (
        <div className="av-mtabs" role="tablist" aria-label="3D models">
          {models.map((x, k) => (
            <button
              key={x.url}
              type="button"
              role="tab"
              aria-selected={k === i}
              className={"av-mtab" + (k === i ? " on" : "")}
              onClick={() => setI(k)}
            >
              {x.caption}
            </button>
          ))}
        </div>
      ) : null}
      <CADViewer key={src} url={src} accentHex={C.acc} height="380px" />
    </div>
  );
}

function BarChart({ chart }) {
  return (
    <div className="av-chart">
      <p className="av-chart-t">{chart.title}</p>
      {chart.rows.map((r, i) => (
        <div className="av-brow" key={r.l}>
          <span className="av-blab">{r.l}</span>
          <div className="av-btrack">
            <div
              className={"av-bfill " + (r.kind || "")}
              style={{ width: Math.max(1.2, (r.v / chart.max) * 100) + "%", "--d": 200 + i * 160 + "ms" }}
            />
          </div>
          <span className="av-bval">{r.v}</span>
        </div>
      ))}
      {chart.note ? <p className="av-chart-n">{chart.note}</p> : null}
    </div>
  );
}

function ProjectModal({ p, onClose }) {
  const closeRef = useRef(null);
  const [slide, setSlide] = useState(0);
  const Art = p.Drawing;
  const slides = [{ kind: "drawing", caption: p.drawingCaption }].concat(
    (p.images || []).map((im) => ({ kind: "image", ...im }))
  );
  const cur = slides[Math.min(slide, slides.length - 1)];

  useEffect(() => {
    const prev = document.activeElement;
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && slides.length > 1) setSlide((s) => (s + 1) % slides.length);
      if (e.key === "ArrowLeft" && slides.length > 1) setSlide((s) => (s - 1 + slides.length) % slides.length);
    };
    window.addEventListener("keydown", onKey);
    const ov = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = ov;
      if (prev && prev.focus) prev.focus();
    };
  }, [onClose, slides.length]);

  return (
    <div className="av-modal" role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="av-scrim" onClick={onClose} />
      <div className="av-sheet">
        <div className="av-sheet-h">
          <div>
            <p className="av-eyebrow">
              PRJ {p.id} · {p.period} · {p.status}
            </p>
            <h3>{p.title}</h3>
            <p className="av-note" style={{ marginTop: 4 }}>
              {p.context}
            </p>
          </div>
          <button type="button" ref={closeRef} className="av-x" onClick={onClose} aria-label="Close case study">
            <X size={18} />
          </button>
        </div>

        <div className="av-sheet-b">
          <div className={"av-gal" + (cur.kind === "drawing" && p.darkArt ? " darkart" : "")}>
            {cur.kind === "drawing" ? (
              <Draw immediate style={{ width: "100%", height: "100%" }}>
                <Art dark={!!p.darkArt} />
              </Draw>
            ) : (
              <img src={encodeURI(cur.url)} alt={cur.alt || cur.caption || p.title} style={{ objectFit: "contain" }} />
            )}
            {slides.length > 1 ? (
              <>
                <button type="button" className="av-galbtn" style={{ left: 14 }} onClick={() => setSlide((slide - 1 + slides.length) % slides.length)} aria-label="Previous image">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" className="av-galbtn" style={{ right: 14 }} onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next image">
                  <ChevronRight size={18} />
                </button>
              </>
            ) : null}
          </div>
          <div className="av-cap">
            <span>{cur.caption || ""}</span>
            <span style={{ whiteSpace: "nowrap" }}>
              {Math.min(slide, slides.length - 1) + 1} / {slides.length}
            </span>
          </div>

          <div className="av-sb">
            <div className="av-facts">
              {[
                ["Role", p.role],
                ["Team", p.team],
                ["Timeline", p.period],
                ["Status", p.status],
              ].map(([k, v]) => (
                <div className="av-fact" key={k}>
                  <small>{k}</small>
                  <span>{v}</span>
                </div>
              ))}
            </div>

            <p className="av-sum">{p.summary}</p>

            <div className="av-two">
              <div>
                <p className="av-lab">The brief</p>
                <p className="av-txt">{p.brief}</p>
              </div>
              <div>
                <p className="av-lab">Constraints</p>
                <ul className="av-ul">
                  {p.constraints.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <p className="av-lab">Design cycle</p>
              <div className="av-steps">
                {p.cycle.map((c, i) => (
                  <div className="av-step" key={c.k}>
                    <div className="av-step-n">
                      <b>{i + 1}</b>
                      <i />
                    </div>
                    <h4>{c.k}</h4>
                    <p>{c.t}</p>
                  </div>
                ))}
              </div>
            </div>

            {p.models && p.models.length ? (
              <div>
                <p className="av-lab">3D model · drag to rotate, scroll to zoom</p>
                <ModelViewer models={p.models} />
              </div>
            ) : null}

            {p.chart ? (
              <div>
                <p className="av-lab">The numbers</p>
                <BarChart chart={p.chart} />
              </div>
            ) : null}

            <div>
              <p className="av-lab">Outcomes</p>
              <ul className="av-outs">
                {p.outcomes.map((o) => (
                  <li key={o}>
                    <Check size={16} />
                    {o}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="av-lab">Key figures</p>
              <div className="av-mets">
                {p.metrics.map((m) => (
                  <div key={m.l}>
                    <div className="av-met-v">{m.v}</div>
                    <div className="av-met-l">{m.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {p.docs && p.docs.length ? (
              <div>
                <p className="av-lab">Documents</p>
                <div className="av-docs">
                  {p.docs.map((d) => (
                    <a key={d.name} className="av-doc" href={d.href} target="_blank" rel="noreferrer">
                      <FileText size={15} />
                      {d.name}
                      <em>{d.type}</em>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <p className="av-note">Drawings, data and full write-up available on request.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- timeline --------------------------------- */

const T0 = [2024, 9];
const T1 = [2027, 7];
const mIndex = ([y, m]) => y * 12 + (m - 1);
const SPAN = mIndex(T1) - mIndex(T0);
const pct = (ym, endOfMonth = false) => ((mIndex(ym) - mIndex(T0) + (endOfMonth ? 1 : 0)) / SPAN) * 100;

function Timeline() {
  const [ref, inView] = useInView(0.2);
  const now = new Date();
  const nowYm = [now.getFullYear(), now.getMonth() + 1];
  const todayPct = Math.min(100, Math.max(0, pct(nowYm) + (now.getDate() / 31) * (100 / SPAN)));
  const years = [2025, 2026, 2027];
  return (
    <section id="timeline" className="av-section alt">
      <div className="av-wrap">
        <SectionHead
          eyebrow="Track record"
          title="Two and a half years of building things"
          lede="Every project on one axis: finished work in blue, live work in orange, planned work dashed."
        />
        <Reveal>
          <div className="av-gantt">
            <div ref={ref} className={"av-g-inner" + (inView ? " in" : "")}>
              <div className="av-g-row">
                <span />
                <div className="av-g-track axis">
                  {years.map((y) => (
                    <span key={y}>
                      <span className="av-g-yr" style={{ left: pct([y, 1]) + "%" }}>
                        {y}
                      </span>
                      <span className="av-g-tick" style={{ left: pct([y, 1]) + "%" }} />
                    </span>
                  ))}
                </div>
              </div>
              {PROJECTS.map((p, i) => {
                const s = pct(p.span.start);
                const live = !p.span.end;
                const e = live ? todayPct : pct(p.span.end, true);
                const planE = p.span.plan ? pct(p.span.plan, true) : null;
                return (
                  <div className="av-g-row" key={p.id}>
                    <span className="av-g-lab">
                      {p.title}
                      <small>{p.period}</small>
                    </span>
                    <div className="av-g-track">
                      {planE && planE > e ? (
                        <span className="av-g-bar plan" style={{ left: e + "%", width: planE - e + "%", "--d": 900 + i * 90 + "ms" }} />
                      ) : null}
                      <span
                        className={"av-g-bar" + (live ? " live" : "")}
                        style={{ left: s + "%", width: Math.max(1.4, e - s) + "%", "--d": i * 90 + "ms" }}
                      />
                    </div>
                  </div>
                );
              })}
              <div style={{ position: "absolute", top: 40, bottom: 26, left: 220, right: 0, pointerEvents: "none" }}>
                <span className="av-g-today" style={{ left: todayPct + "%" }}>
                  <span className="av-g-todaylab">TODAY</span>
                </span>
              </div>
            </div>
          </div>
          <div className="av-legend">
            <span className="av-key">
              <span className="av-sw" /> Complete
            </span>
            <span className="av-key">
              <span className="av-sw" style={{ background: C.acc }} /> In progress
            </span>
            <span className="av-key">
              <span className="av-sw" style={{ background: "transparent", border: "2px dashed " + C.blue }} /> Planned
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------- skills · profile · contact · footer ------------------ */

function Skills() {
  return (
    <section id="skills" className="av-section">
      <div className="av-wrap">
        <SectionHead
          eyebrow="Capabilities"
          title="Tools, each with the proof"
          lede="Every skill below is tied to a project where I used it."
        />
        <div className="av-skills">
          {SKILLS.map((cat, i) => (
            <Reveal key={cat.name} className="av-panel" delay={(i % 2) * 110}>
              <div className="av-panel-h">
                <h3>{cat.name}</h3>
                <span>{String(cat.items.length).padStart(2, "0")}</span>
              </div>
              {cat.items.map((it) => (
                <div key={it.n} className="av-skill">
                  <b>{it.n}</b>
                  <span>{it.e}</span>
                </div>
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Profile() {
  return (
    <section id="profile" className="av-section alt">
      <div className="av-wrap">
        <SectionHead eyebrow="Profile" title="About me" />
        <div className="av-prof">
          <Reveal className="av-bio">
            {BIO.map((t) => (
              <p key={t.slice(0, 20)}>{t}</p>
            ))}
            <div className="av-extras">
              {EXTRAS.map((x, i) => (
                <Reveal key={x.t} className="av-extra" delay={i * 80}>
                  <b>{x.t}</b>
                  <span>{x.d}</span>
                </Reveal>
              ))}
            </div>
          </Reveal>
          <Reveal className="av-edu" delay={140}>
            <p className="av-eyebrow" style={{ color: C.accDark, marginBottom: 14 }}>
              Education
            </p>
            {EDUCATION.map((e) => (
              <div key={e.q} className="av-edu-i">
                <p className="av-edu-q">{e.q}</p>
                <p className="av-edu-s">{e.s}</p>
                <p className="av-edu-d">{e.d}</p>
              </div>
            ))}
            <a className="av-btn av-btn--acc" style={{ marginTop: 22 }} href={LINKS.cv} download>
              Full CV (PDF) <Download size={16} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="av-section dark">
      <div className="av-wrap av-contact">
        <Reveal>
          <p className="av-eyebrow">Get in touch</p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="av-h2">Building something physical? I’d like to help.</h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="av-lede">
            Want to talk about a project, a role or anything on this page? Email is the quickest way to reach me.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="av-ctas" style={{ justifyContent: "center" }}>
            <a className="av-btn av-btn--acc" href={"mailto:" + LINKS.email}>
              <Mail size={17} /> {LINKS.email}
            </a>
            <a className="av-btn av-btn--ghost-d" href={LINKS.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={17} /> LinkedIn
            </a>
          </div>
          <p className="av-ilink" style={{ marginTop: 26, justifyContent: "center", display: "flex" }}>
            <MapPin size={15} /> {LINKS.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="av-foot">
      <div className="av-wrap av-foot-in" style={{ padding: "24px 24px" }}>
        <span>© {new Date().getFullYear()} Ajitesh Vardhan</span>
        <span>Drawings are schematic and not to scale</span>
        <a href="#top" style={{ textDecoration: "none" }}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

/* ----------------------------------- app ----------------------------------- */

export default function App() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    document.title = "Ajitesh Vardhan — Mechanical Engineering Portfolio";
  }, []);
  return (
    <>
      <style>{CSS}</style>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Projects onOpen={setActive} />
        <Timeline />
        <Skills />
        <Profile />
        <Contact />
      </main>
      <Footer />
      {active ? <ProjectModal p={active} onClose={() => setActive(null)} /> : null}
    </>
  );
}
