import type { Metadata } from "next";
import MobileMenu from "./MobileMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import HomeRegistrationInfo from "./HomeRegistrationInfo";
import LegendsAthleteCarousel from "./LegendsAthleteCarousel";
import TotalElevationProfile from "./TotalElevationProfile";
import { getHomeCopy } from "./i18n/home";
import type { Locale } from "./i18n/config";

export const metadata: Metadata = {
  title: { absolute: "Legends Bike Race 2027 | Stage Race de Gravel na Serra Gaúcha" },
  description: "Participe da Legends Bike Race 2027, uma stage race premium de gravel por Canela, Gramado, São Francisco de Paula e Nova Petrópolis.",
  alternates: {
    canonical: "/",
    languages: { "pt-BR": "/", es: "/es", en: "/en", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Legends Bike Race 2027 | Gravel na Serra Gaúcha",
    description: "Escolha entre Legends Ultimate e Legends Short e viva uma stage race premium de gravel pela Serra Gaúcha.",
    images: [{
      url: "/images/home/ciclista-ponte.jpg",
      width: 1920,
      height: 1080,
      alt: "Ciclista cruzando ponte de madeira sobre um rio na Serra Gaúcha",
      type: "image/jpeg",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Legends Bike Race 2027 | Gravel na Serra Gaúcha",
    description: "Uma stage race premium de gravel por quatro destinos da Serra Gaúcha.",
    images: ["/images/home/ciclista-ponte.jpg"],
  },
};

function Logo({ className = "" }: { className?: string }) {
  return <img className={`officialLogo ${className}`} src="/legends-logo-official.png" alt="Legends Bike Race" />;
}

const seasonPartnerCopy: Record<Locale, readonly string[]> = {
  "pt": [
    "Temporada 2027",
    "Patrocinadores e parceiros",
    "Organização e realização",
    "Patrocínio oficial",
    "Mecânica e bike oficial",
    "Apoio"
  ],
  "es": [
    "Temporada 2027",
    "Patrocinadores y socios",
    "Organización y realización",
    "Patrocinio oficial",
    "Mecánica y bicicleta oficial",
    "Apoyo"
  ],
  "en": [
    "2027 season",
    "Sponsors and partners",
    "Organization",
    "Official sponsorship",
    "Mechanical support and official bike",
    "Support"
  ]
};

const seasonPartnerGroups: { label: 2 | 3 | 4 | 5; brands: { name: string; href?: string; logo?: string }[] }[] = [
  { label: 2, brands: [{ name: "Threerace Sports", href: "https://www.threerace.com/", logo: "/tr3-logo-footer-exact.svg" }] },
  { label: 3, brands: [
    {"name": "100%", "href": "https://www.100percent.com/pages/shop-cycling", "logo": "/patrocinadores-2027/100percent.svg"},
    {"name": "Sidi", "href": "https://sidi.com/en", "logo": "/patrocinadores-2027/sidi.png"},
    {"name": "Draisiana", "href": "https://www.draisiana.com/", "logo": "/patrocinadores-2027/draisiana-emblema.png"},
  ] },
  { label: 4, brands: [
    {"name": "Danda Bike", "href": "https://dandabikeshop.com.br/", "logo": "/patrocinadores-2027/danda-35-anos.png"},
    {"name": "Specialized", "href": "https://www.specialized.com/br/pt", "logo": "/patrocinadores-2027/specialized-flat.svg"},
  ] },
  { label: 5, brands: [
    {"name": "WindFit", "href": "https://www.windfit.com.br/", "logo": "/patrocinadores-2027/windfit.png"},
    {"name": "Federação Gaúcha de Ciclismo (FGC)", "logo": "/patrocinadores-2027/fgc-oficial-branca.webp"},
  ] },
];

export function HomePage({ locale = "pt" }: { locale?: Locale }) {
  const t = getHomeCopy(locale);
  const partnerLabels = seasonPartnerCopy[locale];
  const localizedFaqs = t.faq.items;
  const homeHref = locale === "pt" ? "/" : `/${locale}`;
  const registrationHref = `${homeHref}#inscricoes`;
  const faqHref = locale === "pt" ? "/faq#perguntas" : `${homeHref}#faq`;

  return (
    <main className="redesign" lang={t.htmlLang}>
      <style>{`
        .redesign{--paper:#f4f0db;--ink:#0b0d0c;--copper:#c67a3b;--line:rgba(198,122,59,.34)}
        .redesign .wide{width:min(1440px,calc(100% - 96px));margin-inline:auto}
        .redesign .kicker{text-transform:uppercase;letter-spacing:.24em;color:var(--copper);font:600 14px 'Barlow Condensed';margin:0 0 18px}
        .redesign h2{font:700 clamp(48px,5.7vw,88px) 'Barlow Condensed';text-transform:uppercase;line-height:.9;letter-spacing:-.02em;margin:0}
        .redesign h2 em{font-style:normal;color:var(--copper)}
        .redesign .sectionHead{display:grid;grid-template-columns:1.4fr .8fr;gap:80px;align-items:end;margin-bottom:70px}
        .redesign .sectionHead p{font-size:18px;line-height:1.75;color:#9ba097;margin:0}
        .heroRedesign{min-height:calc(100svh - 170px);background-image:linear-gradient(90deg,rgba(6,8,7,.98),rgba(6,8,7,.77) 38%,rgba(6,8,7,.14) 72%),linear-gradient(0deg,#111411 0%,rgba(17,20,17,.94) 14%,rgba(17,20,17,.52) 34%,rgba(17,20,17,0) 58%),url('/images/home/ciclista-ponte.jpg');background-repeat:no-repeat;background-position:0 0,0 0,50% 50%;background-size:auto,auto,auto 108%;display:grid;grid-template-rows:104px 1fr auto;color:#f1ece3;animation:heroBreath 18s cubic-bezier(.42,0,.2,1) infinite alternate}@keyframes heroBreath{0%{background-position:0 0,0 0,50% 50%;background-size:auto,auto,auto 108%}100%{background-position:0 0,0 0,53% 47%;background-size:auto,auto,auto 114%}}@media(min-width:641px){.heroRedesign{animation-name:heroBreathWide;background-size:auto,auto,108% auto}@keyframes heroBreathWide{0%{background-position:0 0,0 0,50% 50%;background-size:auto,auto,108% auto}100%{background-position:0 0,0 0,53% 47%;background-size:auto,auto,114% auto}}}@keyframes heroTextReveal{from{opacity:0;transform:translateY(26px);filter:blur(7px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}@keyframes heroAccentReveal{from{color:#f1ece3;letter-spacing:.08em}to{color:var(--legends-terracotta,var(--copper));letter-spacing:inherit}}.heroCopy .kicker{opacity:0;animation:heroTextReveal .68s cubic-bezier(.16,1,.3,1) .1s forwards}.heroCopy h1{opacity:0;animation:heroTextReveal .82s cubic-bezier(.16,1,.3,1) .23s forwards}.heroCopy h1 .heroAccent{display:inline-block;animation:heroAccentReveal .7s cubic-bezier(.16,1,.3,1) .8s forwards}.heroCopy .heroIntro{opacity:0;animation:heroTextReveal .7s cubic-bezier(.16,1,.3,1) .43s forwards}.heroCopy .heroCtas{opacity:0;animation:heroTextReveal .7s cubic-bezier(.16,1,.3,1) .58s forwards}@media(prefers-reduced-motion:reduce){.heroRedesign{animation:none;background-size:auto,auto,cover}.heroCopy .kicker,.heroCopy h1,.heroCopy h1 .heroAccent,.heroCopy .heroIntro,.heroCopy .heroCtas{animation:none;opacity:1;transform:none;filter:none}}
        .heroRedesign .nav{border-bottom:1px solid rgba(241,236,227,.12)}
        .heroRedesign .navCta{display:inline-flex;align-items:center;justify-content:center;background:var(--copper);border:0;color:#fff;padding:11px 17px;font-size:13px;letter-spacing:.09em;white-space:nowrap}
        .heroRedesign .navCta:hover{background:#df8b45;color:#fff}
        .languageSwitcher{display:flex;align-items:center;gap:7px;padding:0 2px}.languageSwitcher a{display:grid;place-items:center;min-width:41px;height:41px;border:1px solid transparent;color:#d4cec4;font:16px/1 system-ui,sans-serif;letter-spacing:0;transition:.2s}.languageSwitcher a span{font-size:1.56em;line-height:1}.languageSwitcher a:hover{border-color:rgba(198,122,59,.55);color:#fff;transform:translateY(-1px)}.languageSwitcher a.isActive{border-color:var(--copper);color:#fff}.languageSwitcherMobile{justify-content:flex-start;margin-bottom:4px;padding:0}.languageSwitcherMobile a{width:44px;height:38px;border-color:rgba(198,122,59,.28);font-size:18px}.languageSwitcherMobile a.isActive{background:rgba(198,122,59,.18);color:#fff}
        .desktopNavCluster{display:flex;align-items:center;justify-content:flex-end;gap:22px;margin-left:auto}
        .desktopNavCluster .navLinks{gap:28px;align-items:center;white-space:nowrap}
        .navDivider{width:1px;height:30px;flex:0 0 1px;background:var(--copper);opacity:.72}
        .mobileNavActions{display:none;align-items:center}
        @media(max-width:1120px){.desktopNavCluster{display:none}.mobileNavActions{display:flex}}
        .heroMain{display:flex;align-items:center;padding:70px 0}.heroCopy{max-width:790px}
        .heroCopy h1{font:700 clamp(36.4px,3.78vw,61.6px) 'Barlow Condensed';text-transform:uppercase;line-height:.88;margin:18px 0 28px}
        .heroCopy h1 .heroAccent{color:var(--legends-terracotta,var(--copper))}
        .heroIntro{font-size:20px;line-height:1.55;color:#ddd5c9;max-width:680px}.heroCtas{display:flex;gap:20px;align-items:center;margin-top:34px;flex-wrap:wrap}
        .secondaryCta{padding:17px 24px;border:1px solid rgba(241,236,227,.35);text-transform:uppercase;letter-spacing:.1em;font:600 14px 'Barlow Condensed'}
        .heroMusicCta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:58px}
        .heroMusicCta:hover{border-color:var(--copper);color:#fff;background:rgba(198,122,59,.16)}
        .heroMusicCta svg{width:18px;height:18px;flex:0 0 auto}
        .launchSummary{background:#0c0f0d;color:#f1ece3;border-bottom:1px solid rgba(198,122,59,.25);padding:34px 0}.launchSummaryGrid{display:grid;grid-template-columns:1.3fr repeat(7,auto);gap:22px;align-items:center}.launchSummaryTitle span{color:#c67a3b;font:600 11px 'Barlow Condensed';letter-spacing:.18em;text-transform:uppercase}.launchSummaryTitle strong{display:block;font:700 27px 'Barlow Condensed';text-transform:uppercase;margin-top:4px}.launchFact{padding-left:20px;border-left:1px solid rgba(241,236,227,.16)}.launchFact strong{display:block;font:700 24px 'Barlow Condensed'}.launchFact span{display:block;color:#9fa39d;font-size:10px;text-transform:uppercase;letter-spacing:.08em;margin-top:2px}
        .formatChoice{padding:96px 0;background:#111411;color:#f1ece3}.formatChoiceHead{display:grid;grid-template-columns:1.1fr .9fr;gap:70px;align-items:end;margin-bottom:34px}.formatChoiceHead p:last-child{margin:0;color:#9fa49c;line-height:1.7}.formatCards{display:grid;grid-template-columns:1fr 1fr;gap:20px}.formatCard{padding:34px;border:1px solid var(--line);background:#0b0e0c}.formatCard:first-child{background:linear-gradient(135deg,rgba(198,122,59,.14),#0b0e0c 65%)}.formatCard .tag{color:var(--copper);font:600 12px 'Barlow Condensed';letter-spacing:.15em;text-transform:uppercase}.formatCard h3{display:flex;align-items:baseline;gap:.2em;margin:12px 0;font:700 42px/1 'Barlow Condensed';text-transform:uppercase}.formatCard h3 .journeyScript{font-size:.72em;color:var(--copper)}.formatCard p{margin:0;color:#a7aba4;line-height:1.6}.formatFacts{display:flex;flex-wrap:wrap;gap:8px;margin:23px 0}.formatFacts span{padding:8px 10px;border:1px solid rgba(255,255,255,.14);font:600 11px 'Barlow Condensed';letter-spacing:.05em;text-transform:uppercase}.formatCard a{display:flex;justify-content:space-between;padding-top:20px;border-top:1px solid rgba(255,255,255,.12);font:700 13px 'Barlow Condensed';letter-spacing:.1em;text-transform:uppercase;color:#fff}
        .manifestoRedesign{background:var(--paper);color:var(--ink);padding:110px 0}
        .manifestoFeature{min-height:auto;background:none;overflow:visible}
        .manifestoContent{width:100%;padding:0}
        .manifestoQuote{font:700 clamp(30px,3.35vw,54px) 'Barlow Condensed';text-transform:uppercase;line-height:1.08;max-width:none;margin:0}.manifestoQuote em{font-style:normal;color:var(--copper)}
        .manifestoButton{display:flex;align-items:center;justify-content:space-between;gap:24px;width:min(100%,560px);margin-top:42px;padding:22px 28px;background:var(--copper);color:#111;font:700 18px 'Barlow Condensed';letter-spacing:.08em;text-transform:uppercase}.manifestoButton span:last-child{font-size:28px}
        .manifestoHighlights{display:grid;grid-template-columns:repeat(4,1fr);width:100%;margin-top:72px;border-top:1px solid rgba(17,17,17,.22)}
        .manifestoHighlights span{padding:24px 24px 0 0;border-right:1px solid rgba(17,17,17,.2);font:700 15px 'Barlow Condensed';line-height:1.25;text-transform:uppercase;letter-spacing:.05em}.manifestoHighlights span:not(:first-child){padding-left:24px}.manifestoHighlights span:last-child{border-right:0}

        .factsBand{background:#111411;color:#f1ece3;padding:120px 0}.factsGrid{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
        .fact{padding:34px 28px;border-right:1px solid var(--line)}.fact:last-child{border:0}.fact span{color:var(--copper);font:600 13px 'Barlow Condensed';letter-spacing:.16em}.fact h3{font:700 31px 'Barlow Condensed';text-transform:uppercase;margin:38px 0 16px}.fact p{color:#989e95;line-height:1.65;margin:0}
        .engineHome{padding:112px 0;background:#080a09;color:#f1ece3;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
        .engineHomeHead{display:grid;grid-template-columns:1.15fr .85fr;gap:70px;align-items:end;margin-bottom:48px}.engineHomeHead p:last-child{color:#a3a89f;font-size:17px;line-height:1.7;margin:0}.engineHome h2{font-size:clamp(48px,5vw,78px)}
        .engineFlow{display:grid;grid-template-columns:repeat(5,1fr);margin-bottom:28px;border:1px solid var(--line)}.engineFlow span{position:relative;padding:19px 15px;text-align:center;color:#d7d1c8;font:700 14px 'Barlow Condensed';letter-spacing:.09em;text-transform:uppercase;border-right:1px solid var(--line)}.engineFlow span:last-child{border:0}.engineFlow span:not(:last-child):after{content:'›';position:absolute;right:-7px;z-index:2;color:var(--copper);background:#080a09;padding:0 2px;font-size:23px;line-height:16px}
        .engineCards{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line);border-left:1px solid var(--line)}.engineCard{min-height:190px;padding:27px;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}.engineIcon{display:grid;place-items:center;width:35px;height:35px;border:1px solid var(--copper);color:var(--copper);font-size:18px}.engineCard h3{margin:25px 0 9px;font:700 25px 'Barlow Condensed';text-transform:uppercase}.engineCard p{margin:0;color:#969c93;font-size:14px;line-height:1.6}.engineHomeBottom{display:grid;grid-template-columns:1fr auto;gap:28px;align-items:center;margin-top:32px}.engineModes{display:flex;gap:25px;flex-wrap:wrap;color:#b9beb6;font-size:14px}.engineModes strong{color:#f1ece3}.engineLink{display:inline-flex;align-items:center;gap:35px;padding:18px 23px;background:var(--copper);color:#fff;font:700 15px 'Barlow Condensed';letter-spacing:.08em;text-transform:uppercase}
        .modes{background:var(--paper);color:var(--ink);padding:140px 0}.modeGrid{display:grid;grid-template-columns:1fr 1fr;gap:24px}.modeCard{padding:48px;border:1px solid #bdb4a7;background:#ede6d9}.modeCard.dark{background:#101310;color:#f1ece3;border-color:#101310}.modeCard .tag{color:var(--copper);text-transform:uppercase;letter-spacing:.16em;font:600 13px 'Barlow Condensed'}.modeCard h3{font:700 48px 'Barlow Condensed';text-transform:uppercase;margin:22px 0}.modeCard p{line-height:1.75;color:#555950}.modeCard.dark p{color:#a5aaa1}.modeCard ul{list-style:none;padding:0;margin:28px 0 0;display:grid;gap:12px}.modeCard li:before{content:'→';color:var(--copper);margin-right:12px}
        .routePreview{position:relative;overflow:hidden;background-color:#0d0f0e;background-image:linear-gradient(rgba(13,15,14,.9),rgba(13,15,14,.9)),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='600' viewBox='0 0 900 600'%3E%3Cg fill='none' stroke='%23c67a3b' stroke-opacity='.22' stroke-width='1.15'%3E%3Cpath d='M-60 90C90 10 180 170 330 86S600 5 760 98 990 88 980-40'/%3E%3Cpath d='M-70 125C95 38 188 198 345 117S610 34 775 127 1010 116 990-10'/%3E%3Cpath d='M-70 160C100 70 200 228 360 147S625 66 790 158 1018 149 1000 25'/%3E%3Cpath d='M-50 470C105 390 210 550 365 465S640 382 805 475 1010 458 990 340'/%3E%3Cpath d='M-60 505C110 420 220 580 380 495S655 415 820 505 1020 492 1000 375'/%3E%3Cellipse cx='690' cy='265' rx='170' ry='112'/%3E%3Cellipse cx='690' cy='265' rx='140' ry='88'/%3E%3Cellipse cx='690' cy='265' rx='105' ry='62'/%3E%3Cellipse cx='155' cy='305' rx='130' ry='90'/%3E%3Cellipse cx='155' cy='305' rx='96' ry='62'/%3E%3C/g%3E%3C/svg%3E");background-size:auto,900px 600px;color:#f1ece3;padding:118px 0}.routePreview .sectionHead{grid-template-columns:1.08fr .92fr;align-items:center;margin-bottom:52px}.routePreview .sectionHead>p{color:#d5cfc5}.routePreview .sectionHead>p strong{color:#f1ece3}.routeSummary{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line);background:rgba(11,13,12,.82);backdrop-filter:blur(10px)}.routeSummary span{padding:22px 20px;border-right:1px solid var(--line);text-align:center;color:#f1ece3;font:700 25px 'Barlow Condensed';letter-spacing:.04em;text-transform:uppercase}.routeSummary span:last-child{border-right:0}.routeSummary small{display:block;margin-top:5px;color:var(--copper);font-size:10px;letter-spacing:.13em}.stageGridNew{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--line);background:rgba(10,12,11,.78);backdrop-filter:blur(8px)}.stageNew{padding:28px 24px;min-height:445px;border-right:1px solid var(--line);display:flex;flex-direction:column;justify-content:space-between;transition:.25s}.stageNew:last-child{border:0}.stageNew:hover{z-index:2;background:rgba(40,25,15,.86);box-shadow:inset 0 0 0 1px var(--copper),0 0 34px rgba(198,122,59,.16);transform:translateY(-5px)}.stageNew small{color:var(--copper);letter-spacing:.15em;font:600 13px 'Barlow Condensed'}.stageNew img{width:100%;height:180px;object-fit:contain;opacity:.88;filter:sepia(1) saturate(3.4) hue-rotate(338deg) brightness(1.08)}.stageNew h3{font:700 34px 'Barlow Condensed';text-transform:uppercase;line-height:.95;margin:0 0 12px}.stageNew p{color:#d2ccc2;font:600 13px 'Barlow Condensed';letter-spacing:.08em;text-transform:uppercase;margin:0}
        .destinationStory{background:var(--paper);color:var(--ink);padding:140px 0}.destinationText{display:grid;grid-template-columns:1.4fr .8fr;gap:80px}.destinationText p{font-size:18px;line-height:1.8;color:#4d504a}.cityStrip{display:grid;grid-template-columns:repeat(4,1fr);margin-top:70px;border-top:1px solid #bdb4a7}.cityStrip a{padding:30px 20px 0 0;min-height:150px;border-right:1px solid #bdb4a7}.cityStrip a:last-child{border:0;padding-left:22px}.cityStrip strong{font:700 34px 'Barlow Condensed';text-transform:uppercase;line-height:.95}.cityStrip span{display:block;color:var(--copper);margin-top:16px;font-size:13px;text-transform:uppercase;letter-spacing:.1em}
        .includedSection{background:#101310;color:#f1ece3;padding:92px 0}.kitCompactHead{display:flex;align-items:end;justify-content:space-between;gap:50px;margin-bottom:30px}.kitCompactHead .kicker{margin-bottom:10px}.kitCompactHead h2{font-size:clamp(42px,4.2vw,66px)}.kitCompactHead>p{max-width:470px;margin:0 0 5px;color:#9ca198;font-size:16px;line-height:1.6}.kitCarousel{position:relative}.kitCarouselControls{display:flex;justify-content:flex-end;gap:10px;margin-bottom:14px}.kitCarouselControls button{width:48px;height:48px;border:1px solid var(--line);background:#171a17;color:var(--copper);font-size:23px;cursor:pointer;transition:.2s}.kitCarouselControls button:hover{background:var(--copper);color:#101310}.kitCarouselViewport{overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.kitCarouselViewport::-webkit-scrollbar{display:none}.kitDetailTrack{display:flex;gap:14px}.kitDetailCard{flex:0 0 calc((100% - 28px)/3);margin:0;overflow:hidden;border:1px solid var(--line);background:#171a17;scroll-snap-align:start}.kitDetailMedia{height:clamp(280px,28vw,400px);display:flex;align-items:center;justify-content:center;padding:22px;background:radial-gradient(circle at 50% 48%,rgba(198,122,59,.12),transparent 62%),#111410}.kitDetailProduct{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 18px 24px rgba(0,0,0,.3))}.kitDetailCard figcaption{display:flex;justify-content:space-between;gap:18px;align-items:baseline;padding:18px 20px 20px;border-top:1px solid var(--line)}.kitDetailCard strong{color:#f1ece3;font:700 21px/1 'Barlow Condensed';letter-spacing:.04em;text-transform:uppercase}.kitDetailCard figcaption span{color:#8f958c;font-size:13px;text-align:right}.supportStrip{display:grid;grid-template-columns:repeat(4,1fr);margin-top:22px;border:1px solid var(--line)}.supportGroup{padding:20px 22px;border-right:1px solid var(--line)}.supportGroup:last-child{border-right:0}.supportGroup h3{margin:0 0 13px;color:var(--copper);font:700 17px 'Barlow Condensed';letter-spacing:.1em;text-transform:uppercase}.supportGroup ul{list-style:none;margin:0;padding:0;display:grid;gap:7px}.supportGroup li{color:#b8bdb5;font-size:13px;line-height:1.35}.supportGroup li:before{content:'✓';margin-right:8px;color:var(--copper)}
        .safetySection{background:#0b0d0c;color:#f1ece3;padding:120px 0}.safetyGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}.safetyCard{border:1px solid var(--line);padding:30px}.safetyCard h3{font:700 26px 'Barlow Condensed';color:var(--copper);margin:0 0 14px}.safetyCard p{color:#9ca198;line-height:1.6;margin:0}
        .profileSection{background:var(--paper);color:var(--ink);padding:140px 0}.profileBox{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.profileBox blockquote{font:700 clamp(42px,5vw,72px) 'Barlow Condensed';text-transform:uppercase;line-height:.92;margin:0}.profileBox blockquote em{font-style:normal;color:var(--copper)}.profileBox ul{list-style:none;padding:0;margin:0;display:grid;gap:18px}.profileBox li{border-bottom:1px solid #bdb4a7;padding-bottom:18px;font-size:17px;line-height:1.6}
        .faqSection{background:#121411;color:#f1ece3;padding:120px 0 26px}.faqList{border-top:1px solid var(--line)}.faqList details{border-bottom:1px solid var(--line);padding:24px 0}.faqList summary{cursor:pointer;font:600 24px 'Barlow Condensed';text-transform:uppercase;list-style:none}.faqList summary:after{content:'+';float:right;color:var(--copper)}.faqList details[open] summary:after{content:'–'}.faqList p{max-width:850px;color:#a9aea6;line-height:1.75}
        @media(max-width:1000px){.redesign .wide{width:min(100% - 48px,920px)}.redesign .sectionHead,.destinationText,.profileBox,.engineHomeHead{grid-template-columns:1fr}.launchSummaryGrid{grid-template-columns:1fr repeat(4,1fr)}.launchSummaryTitle{grid-column:1/-1}.manifestoQuote{font-size:clamp(30px,5vw,46px)}.factsGrid,.safetyGrid,.stageGridNew{grid-template-columns:1fr 1fr}.modeGrid{grid-template-columns:1fr}.supportStrip{grid-template-columns:1fr 1fr}.supportGroup:nth-child(2){border-right:0}.supportGroup:nth-child(-n+2){border-bottom:1px solid var(--line)}.engineCards{grid-template-columns:1fr 1fr}}
        @media(max-width:640px){.redesign .wide{width:calc(100% - 32px)}.heroRedesign{grid-template-rows:82px 1fr auto;min-height:100svh;background-position:38% center}.heroRedesign .navCta{display:inline-flex;padding:9px 11px;font-size:10px;letter-spacing:.06em}.heroMain{padding:44px 0}.heroCopy h1{font-size:39.2px}.heroIntro{font-size:16px}.launchSummary{padding:25px 0}.launchSummaryGrid{display:flex;flex-wrap:wrap;gap:0;align-items:stretch}.launchSummaryTitle{width:100%;margin-bottom:16px}.launchSummaryTitle strong{font-size:24px}.launchFact{flex:0 0 25%;min-width:0;padding:10px 8px;border-left:1px solid rgba(241,236,227,.16)}.launchFact:nth-child(n+6){flex-basis:33.333%;border-top:1px solid rgba(241,236,227,.16)}.launchFact strong{font-size:21px;white-space:nowrap}.launchFact span{font-size:9px;line-height:1.25;letter-spacing:.05em}.manifestoRedesign,.factsBand,.modes,.daySection,.routePreview,.destinationStory,.includedSection,.safetySection,.profileSection,.faqSection,.engineHome{padding:68px 0}.manifestoQuote{font-size:30px;line-height:1.04}.manifestoButton{font-size:16px;padding:18px 20px;margin-top:30px}.manifestoHighlights{grid-template-columns:1fr 1fr;margin-top:48px}.manifestoHighlights span{border-bottom:1px solid rgba(17,17,17,.2);padding:18px 10px 18px 0}.manifestoHighlights span:not(:first-child){padding-left:10px}.factsGrid,.stageGridNew,.safetyGrid,.cityStrip,.engineCards{grid-template-columns:1fr}.fact,.stageNew,.safetyCard,.cityStrip a{border-right:0;border-bottom:1px solid var(--line)}.modeCard{padding:34px 26px}.daySection{padding:64px 0}.daySection .sectionHead{margin-bottom:30px}.timelineItem{grid-template-columns:32px 76px 1fr;gap:12px;padding:13px 0}.timelineIcon{width:28px;height:28px;font-size:14px}.timelineItem strong{font-size:19px}.timelineItem span:last-child{font-size:14px}.stageNew{min-height:330px}.destinationText{gap:20px}.cityStrip a:last-child{padding-left:0}.kitCompactHead{display:block;margin-bottom:24px}.kitCompactHead h2{font-size:42px}.kitCompactHead>p{margin-top:15px}.kitDetailCard{flex-basis:100%}.kitDetailMedia{height:300px;padding:18px}.supportStrip{grid-template-columns:1fr 1fr}.supportGroup{padding:17px 15px}.supportGroup h3{font-size:15px}.supportGroup li{font-size:12px}.profileBox{gap:34px}.engineHomeHead{gap:22px;margin-bottom:34px}.engineFlow{grid-template-columns:1fr}.engineFlow span{border-right:0;border-bottom:1px solid var(--line);padding:13px}.engineFlow span:last-child{border:0}.engineFlow span:not(:last-child):after{content:'⌄';right:auto;bottom:-8px;left:calc(50% - 7px)}.engineCard{min-height:0}.engineHomeBottom{grid-template-columns:1fr}.engineModes{display:grid;gap:10px}.engineLink{justify-content:space-between}}
        @media(max-width:800px){.routePreview .sectionHead{grid-template-columns:1fr;gap:28px}.routeSummary{grid-template-columns:1fr}.routeSummary span{padding:15px;border-right:0;border-bottom:1px solid var(--line)}.routeSummary span:last-child{border-bottom:0}.routePreview{padding:76px 0}.stageNew img{height:155px}}
        @media(max-width:1000px){.formatChoiceHead{grid-template-columns:1fr;gap:24px}}
        @media(max-width:640px){.formatCards{grid-template-columns:1fr}.formatChoice{padding:68px 0}}
        /* Mantém a apresentação escura mesmo diante das regras legadas globais. */
        .redesign .routePreview{background:#0d0f0e linear-gradient(rgba(13,15,14,.9),rgba(13,15,14,.9)) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='600' viewBox='0 0 900 600'%3E%3Cg fill='none' stroke='%23c67a3b' stroke-opacity='.22' stroke-width='1.15'%3E%3Cpath d='M-60 90C90 10 180 170 330 86S600 5 760 98 990 88 980-40'/%3E%3Cpath d='M-70 125C95 38 188 198 345 117S610 34 775 127 1010 116 990-10'/%3E%3Cpath d='M-70 160C100 70 200 228 360 147S625 66 790 158 1018 149 1000 25'/%3E%3Cpath d='M-50 470C105 390 210 550 365 465S640 382 805 475 1010 458 990 340'/%3E%3Cpath d='M-60 505C110 420 220 580 380 495S655 415 820 505 1020 492 1000 375'/%3E%3Cellipse cx='690' cy='265' rx='170' ry='112'/%3E%3Cellipse cx='690' cy='265' rx='140' ry='88'/%3E%3Cellipse cx='690' cy='265' rx='105' ry='62'/%3E%3Cellipse cx='155' cy='305' rx='130' ry='90'/%3E%3Cellipse cx='155' cy='305' rx='96' ry='62'/%3E%3C/g%3E%3C/svg%3E") !important;background-size:auto,900px 600px !important;color:#f1ece3 !important}.redesign .routePreview .sectionHead h2,.redesign .routePreview .stageNew h3{color:#f1ece3 !important}.redesign .routePreview .sectionHead>p{color:#d5cfc5 !important}.redesign .routePreview .stageGridNew{background:rgba(10,12,11,.78) !important;border-color:var(--line) !important}.redesign .routePreview .stageNew{background:transparent !important;border-color:var(--line) !important}.redesign .routePreview .stageNew p{color:#d2ccc2 !important}.redesign .routePreview .stageNew:hover{background:rgba(40,25,15,.86) !important}
        .redesign .routePreview{background-color:#0d0f0e !important;background-image:linear-gradient(rgba(13,15,14,.76),rgba(13,15,14,.76)),url('/contour-lines-legends.png') !important;background-size:auto,cover !important;background-position:center !important;background-repeat:no-repeat !important}
        .redesign .routePreview{padding:86px 0}.redesign .routePreview .sectionHead{grid-template-columns:1.28fr .72fr;align-items:center;gap:48px;margin-bottom:30px}.redesign .routePreview .sectionHead h2{font-size:clamp(45px,4.2vw,67px);line-height:.92}.redesign .routeSummary{border-left:1px solid var(--line);border-top:0;border-bottom:0;border-right:0;background:rgba(11,13,12,.48)}.redesign .routeSummary span{padding:18px 14px;font-size:23px}.redesign .routeSummary small{font-size:9px}.routeExplorer{display:grid;grid-template-columns:410px minmax(0,1fr);border:1px solid var(--line);background:rgba(8,10,9,.86)}.routeStageNav{position:relative;display:flex;flex-direction:column;border-right:1px solid var(--line)}.routeStageNav:before{content:'';position:absolute;left:38px;top:54px;bottom:54px;width:1px;background:var(--copper);opacity:.7}.routeStageTab{position:relative;min-height:126px;padding:22px 24px 22px 76px;border:0;border-bottom:1px solid var(--line);background:transparent;color:#f1ece3;text-align:left;cursor:pointer;transition:background .2s,box-shadow .2s}.routeStageTab:last-child{border-bottom:0}.routeStageTab:hover{background:rgba(186,112,73,.08)}.routeStageTab:focus-visible{outline:2px solid #f5f0dc;outline-offset:-4px}.routeStageTab.isSelected{background:rgba(186,112,73,.19);box-shadow:inset 4px 0 0 var(--copper)}.routeStageMarker{position:absolute;left:27px;top:50%;width:23px;height:23px;border:1px solid var(--copper);border-radius:50%;background:#0d0f0e;transform:translateY(-50%)}.routeStageTab.isSelected .routeStageMarker{background:var(--copper);box-shadow:0 0 0 5px #0d0f0e}.routeStageCopy{display:grid;gap:4px}.routeStageCopy small{color:var(--copper);font:600 11px 'Barlow Condensed';letter-spacing:.15em}.routeStageCopy strong{font:700 27px/.96 'Barlow Condensed';text-transform:uppercase}.routeStageCopy span{color:#d2ccc2;font:600 12px 'Barlow Condensed';letter-spacing:.08em;text-transform:uppercase}.routeStageCopy em{color:var(--copper);font:600 10px 'Barlow Condensed';font-style:normal;letter-spacing:.13em;text-transform:uppercase}.routeStageDetail{position:relative;min-height:504px;padding:38px 38px 32px;display:grid;grid-template-columns:minmax(235px,.55fr) 1fr;grid-template-rows:1fr auto;gap:20px 34px}.routeDetailCopy>small{color:var(--copper);font:600 13px 'Barlow Condensed';letter-spacing:.15em}.routeDetailCopy h3{font:700 clamp(52px,5vw,78px)/.9 'Barlow Condensed';text-transform:uppercase;margin:10px 0 40px}.routeDetailStats{display:grid;gap:22px}.routeDetailStats span{display:block;padding-bottom:15px;border-bottom:1px solid var(--line)}.routeDetailStats strong{display:block;font:700 31px 'Barlow Condensed';letter-spacing:.03em;text-transform:uppercase}.routeDetailStats small{display:block;margin-top:4px;color:var(--copper);font:600 10px 'Barlow Condensed';letter-spacing:.14em;text-transform:uppercase}.routeEligibility{display:inline-block;margin-top:24px;padding:9px 12px;border:1px solid var(--line);color:var(--copper);font:600 11px 'Barlow Condensed';letter-spacing:.13em;text-transform:uppercase}.routeDetailMap{align-self:center;justify-self:center;width:min(100%,640px);height:310px;object-fit:contain;opacity:.95;filter:brightness(0) saturate(100%) invert(52%) sepia(25%) saturate(1440%) hue-rotate(335deg) brightness(87%) contrast(82%)}.routeDetailLink{grid-column:1/-1;display:inline-flex;align-items:center;justify-self:start;gap:30px;padding:10px 0 6px;border-bottom:1px solid var(--copper);color:var(--copper);font:700 13px 'Barlow Condensed';letter-spacing:.12em;text-transform:uppercase}.routeDetailLink span{font-size:21px}@media(max-width:1000px){.routeExplorer{grid-template-columns:330px minmax(0,1fr)}.routeStageTab{padding-left:66px}.routeStageNav:before{left:32px}.routeStageMarker{left:21px}.routeStageDetail{grid-template-columns:210px 1fr;padding:30px}.routeDetailMap{height:270px}}@media(max-width:800px){.redesign .routePreview .sectionHead{grid-template-columns:1fr;gap:22px}.redesign .routeSummary{border:1px solid var(--line);grid-template-columns:repeat(3,1fr)}.redesign .routeSummary span{border-right:1px solid var(--line);border-bottom:0}.redesign .routeSummary span:last-child{border-right:0}.redesign .routePreview{padding:68px 0}.routeExplorer{display:block;border:0;background:transparent}.routeStageNav{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(205px,72%);overflow-x:auto;border:1px solid var(--line);scroll-snap-type:x mandatory;scrollbar-width:none}.routeStageNav::-webkit-scrollbar{display:none}.routeStageNav:before{display:none}.routeStageTab{min-height:116px;padding:18px 18px 18px 22px;border-bottom:0;border-right:1px solid var(--line);scroll-snap-align:start}.routeStageTab:last-child{border-right:0}.routeStageMarker{display:none}.routeStageTab.isSelected{box-shadow:inset 0 3px 0 var(--copper)}.routeStageDetail{min-height:460px;margin-top:12px;border:1px solid var(--line);grid-template-columns:1fr 1.25fr;padding:28px}.routeDetailCopy h3{font-size:48px;margin-bottom:28px}.routeDetailMap{height:250px}}@media(max-width:560px){.redesign .routePreview{padding:56px 0}.redesign .routePreview .sectionHead{margin-bottom:22px}.redesign .routePreview .sectionHead h2{font-size:40px}.redesign .routeSummary span{padding:13px 7px;font-size:18px}.redesign .routeSummary small{font-size:7px;letter-spacing:.08em}.routeStageNav{grid-auto-columns:82%}.routeStageCopy strong{font-size:24px}.routeStageDetail{min-height:0;grid-template-columns:1fr;grid-template-rows:auto auto auto;padding:24px 20px}.routeDetailCopy h3{font-size:48px;margin:8px 0 24px}.routeDetailStats{grid-template-columns:1fr 1fr;gap:12px}.routeDetailStats strong{font-size:25px}.routeDetailMap{grid-row:2;width:100%;height:210px}.routeDetailLink{grid-row:3}.routeEligibility{margin-top:18px}}
        .routeCardGrid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.routeStageCard{min-height:238px;padding:24px 26px;display:grid;grid-template-columns:minmax(150px,.72fr) minmax(0,1.28fr);gap:24px;align-items:center;border:1px solid rgba(198,122,59,.5);background:rgba(7,9,8,.72);color:#f1ece3;transition:background .22s,border-color .22s,transform .22s}.routeStageCard:hover{border-color:var(--copper);background:rgba(30,20,13,.84);transform:translateY(-3px)}.routeStageCard:focus-visible{outline:2px solid #f5f0dc;outline-offset:3px}.routeStageCardMap{width:100%;height:165px;object-fit:contain;filter:brightness(0) saturate(100%) invert(52%) sepia(25%) saturate(1440%) hue-rotate(335deg) brightness(92%) contrast(88%)}.routeStageCardCopy{display:grid;gap:15px;align-content:center;min-width:0}.routeStageCardCopy small{color:var(--copper);font:700 12px 'Barlow Condensed';letter-spacing:.16em;text-transform:uppercase}.routeStageCardCopy strong{font:700 clamp(27px,2.25vw,38px)/.95 'Barlow Condensed';text-transform:uppercase}.routeStageCardCopy strong i{color:#f1ece3;font-style:normal;font-weight:400}.routeStageCardCopy>span{color:#d2ccc2;font:700 14px 'Barlow Condensed';letter-spacing:.08em;text-transform:uppercase}@media(max-width:1000px){.routeCardGrid{grid-template-columns:1fr}.routeStageCard{min-height:210px;grid-template-columns:minmax(170px,.55fr) 1fr}.routeStageCardMap{height:150px}}@media(max-width:560px){.routeCardGrid{gap:16px}.routeStageCard{min-height:158px;padding:18px 16px;grid-template-columns:34% minmax(0,66%);gap:14px}.routeStageCardMap{height:112px}.routeStageCardCopy{gap:12px}.routeStageCardCopy small{font-size:10px;letter-spacing:.14em}.routeStageCardCopy strong{font-size:24px;line-height:.94}.routeStageCardCopy>span{font-size:12px}.redesign .routeSummary{display:none}}
        .redesign .engineHome{padding:90px 0}.redesign .engineHomeHead{align-items:center;margin-bottom:36px}.redesign .engineHome h2{font-size:clamp(46px,4.4vw,68px);line-height:.9}.engineIntroSide{display:grid;justify-items:start;gap:24px}.engineIntroSide p{max-width:570px}.redesign .engineIntroSide .engineLink{margin:0;padding:16px 22px;gap:28px}.redesign .engineCardsCompact{grid-template-columns:repeat(3,1fr);border:1px solid var(--line)}.redesign .engineCardsCompact .engineCard{min-height:0;padding:24px;display:grid;grid-template-columns:38px 1fr;gap:18px;border:0;border-right:1px solid var(--line);align-items:start}.redesign .engineCardsCompact .engineCard:last-child{border-right:0}.redesign .engineCardsCompact .engineCard h3{margin:1px 0 7px;font-size:22px}.redesign .engineCardsCompact .engineCard p{line-height:1.5}@media(max-width:800px){.redesign .engineCardsCompact{grid-template-columns:1fr}.redesign .engineCardsCompact .engineCard{border-right:0;border-bottom:1px solid var(--line)}.redesign .engineCardsCompact .engineCard:last-child{border-bottom:0}.engineIntroSide{gap:18px}}
        .heroRedesign{position:relative;isolation:isolate}.heroRedesign:after{content:'';position:absolute;z-index:0;right:0;bottom:0;left:0;height:270px;pointer-events:none;background:linear-gradient(180deg,rgba(17,20,17,0) 0%,rgba(17,20,17,.42) 48%,#111411 100%)}.heroRedesign>.nav,.heroRedesign>.heroMain{position:relative;z-index:1}.heroCopy h1 .heroBrand{display:block;color:#f1ece3;font-size:1.92em;line-height:.72;letter-spacing:-.04em;opacity:.72;white-space:nowrap}.heroCopy h1 .heroBrand>span{display:inline}.heroCopy h1 .heroEdition{display:inline-block}@media(min-width:1000px){.heroCopy{max-width:1120px}.heroCopy h1 .heroBrand{font-size:2.5em;letter-spacing:-.05em}}.heroCopy h1 .heroAccent{margin-left:.07em}@media(max-width:760px){.heroCopy h1 .heroBrand{font-size:1.58em;line-height:.76;letter-spacing:-.035em;white-space:normal}.heroCopy h1 .heroBrand>span{display:block}.heroCopy h1 .heroEdition{display:block;margin-top:.22em}.heroCopy h1 .heroAccent{margin-left:0}}html{scroll-behavior:smooth}.backToTop{position:fixed;right:22px;bottom:22px;z-index:1000;display:inline-flex;align-items:center;gap:7px;padding:4px;border:0;background:transparent;color:#f1ece3;font:700 12px 'Barlow Condensed';letter-spacing:.11em;text-transform:uppercase;text-shadow:0 1px 8px rgba(0,0,0,.9);transition:.2s}.backToTop span{color:var(--copper);font-size:17px;line-height:1}.backToTop:hover{color:var(--copper);transform:translateY(-2px)}@media(max-width:640px){.backToTop{right:14px;bottom:14px;padding:4px}.backToTop b{display:inline}.backToTop span{font-size:18px}}
        .heroCopy h1 .heroBrand>span+span{margin-left:.13em}@media(max-width:760px){.heroCopy h1 .heroBrand>span+span{margin-left:0}}
        @media(min-width:1000px){.heroMain{align-items:center;padding:42px 0 70px}.heroCopy{max-width:1040px}.heroCopy h1{font-size:clamp(44px,3vw,52px);line-height:.9;margin:16px 0 24px}.heroCopy h1 .heroBrand{font-size:1.9em;line-height:.76;letter-spacing:-.045em;opacity:.94;white-space:nowrap}.heroCopy h1 .heroAccent{font-size:1.28em;line-height:.96;margin:12px 0 0}.heroIntro{max-width:720px;font-size:20px}.heroCtas{margin-top:30px}}
        .launchDateFact strong{font-size:48px;line-height:.86}.launchDateFact span{font-size:20px;margin-top:6px}
        @media(max-width:640px){.launchDateFact{flex-basis:25%}.launchDateFact strong{font-size:24px;line-height:.92}.launchDateFact span{font-size:10px;margin-top:4px;white-space:nowrap}}
        .launchIncluded{background:var(--paper);color:var(--ink);padding:100px 0}.launchIncludedHead{display:grid;grid-template-columns:1.3fr .8fr;gap:70px;align-items:end;margin-bottom:45px}.launchIncludedHead>p{color:#646761;line-height:1.7;margin:0}.launchProducts{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid rgba(17,17,17,.16)}.launchProduct{padding:22px;border-right:1px solid rgba(17,17,17,.16)}.launchProduct:last-child{border:0}.launchProduct img{width:100%;aspect-ratio:1/1;object-fit:contain}.launchProduct h3{font:700 23px 'Barlow Condensed';text-transform:uppercase;margin:12px 0 0}.launchServices{display:grid;grid-template-columns:repeat(4,1fr);margin-top:18px;border-top:1px solid rgba(17,17,17,.18);border-left:1px solid rgba(17,17,17,.18)}.launchServices span{padding:15px;border-right:1px solid rgba(17,17,17,.18);border-bottom:1px solid rgba(17,17,17,.18);font:600 12px 'Barlow Condensed';text-transform:uppercase}.launchDocs{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px}.launchDocs a{padding:13px 16px;border:1px solid var(--copper);font:700 12px 'Barlow Condensed';text-transform:uppercase;letter-spacing:.07em}.launchDocs a:first-child{background:var(--copper);color:#fff}.launchFaqLink{display:inline-flex;margin-top:25px}.redesign .heroCopy .kicker{font-size:clamp(30px,2.3vw,36px);line-height:1.05;letter-spacing:.18em}@media(max-width:900px){.launchIncludedHead{grid-template-columns:1fr}.launchProducts,.launchServices{grid-template-columns:1fr 1fr}.launchProduct:nth-child(2){border-right:0}}@media(max-width:620px){.launchIncluded{padding:68px 0}.launchIncludedHead{margin-bottom:26px}.launchIncludedHead>p{display:none}.launchProducts{grid-template-columns:1fr 1fr}.redesign .heroCopy .kicker{font-size:28px;line-height:1.08;letter-spacing:.12em}}


      `}</style>

      <section className="heroRedesign" id="inicio">
        <nav className="nav wide" aria-label={t.navigation.aria}>
          <a className="brand" href="#inicio"><Logo /></a>
          <div className="desktopNavCluster">
            <div className="navLinks"><a href={homeHref}>{t.footer.home}</a><a href="/a-prova">{t.navigation.race}</a><a href="#percursos">{t.navigation.routes}</a><a data-launch-link="incluido" href="#incluido">{t.navigation.included}</a><a href={faqHref}>{t.navigation.faq}</a></div>
            <span className="navDivider" aria-hidden="true" />
            <LanguageSwitcher locale={locale} />
            <a className="navCta" href="/passport/acesso">{t.navigation.athleteArea}</a>
          </div>
          <div className="mobileNavActions"><MobileMenu locale={locale} /></div>
        </nav>
        <div className="heroMain wide"><div className="heroCopy"><p className="kicker">{t.hero.date}</p><h1><span className="heroBrand"><span>Legends</span><span>Bike Race</span></span><span className="heroAccent">{t.hero.titleAccent}</span></h1><p className="heroIntro"><strong>{t.hero.introStrong}</strong></p><div className="heroCtas"><a className="button" href={registrationHref}>{t.navigation.register} <span>↘</span></a><a className="secondaryCta heroMusicCta" href="https://open.spotify.com/intl-pt/track/2su8sM7wAhh7hubZ6LHRlQ?si=aaeb3195d73c4ef1" target="_blank" rel="noreferrer" aria-label="Ouça a trilha da Legends no Spotify"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M6.9 9.2c3.8-1.15 7.9-.7 10.4.85M7.7 12.1c3.05-.88 6.35-.5 8.45.75M8.5 14.9c2.25-.58 4.68-.28 6.22.68" fill="none" stroke="#111411" strokeWidth="1.55" strokeLinecap="round"/></svg>Ouça a trilha</a></div></div></div>
      </section>

      <TotalElevationProfile locale={locale} />
      <HomeRegistrationInfo locale={locale} />

      <LegendsAthleteCarousel />

      <section className="launchIncluded" id="incluido"><div className="wide">
        <div className="launchIncludedHead"><div><p className="kicker">{t.launch.includedEyebrow}</p><h2>{t.launch.includedTitleLead}<br /><em>{t.launch.includedTitleAccent}</em></h2></div><p>{t.launch.includedDescription}</p></div>
        <div className="launchProducts">{t.launch.products.map((name, index) => <article className="launchProduct" key={name}><img src={["/images/kit/camiseta-casual.webp","/images/kit/bag-50-litros.webp","/images/kit/cap-ciclismo.webp","/images/kit/placa-gravel.webp"][index]} alt={name} /><h3>{name}</h3></article>)}</div>
        <div className="launchServices">{t.launch.services.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="launchDocs"><a href={registrationHref}>{t.launch.includedCta} →</a><a href={locale === "pt" ? "/regulamento" : `/${locale}/regulamento`}>{t.launch.regulation}</a><a href={locale === "pt" ? "/documentos-medicos" : `/${locale}/documentos-medicos`}>{t.launch.medical}</a></div>
      </div></section>

      <section className="manifestoRedesign" id="conceito"><div className="wide manifestoFeature">
        <div className="manifestoContent">
          <p className="kicker">{t.manifesto.eyebrow}</p>
          <h2 className="manifestoQuote">{t.manifesto.lead} <em>{t.manifesto.accent}</em></h2>
          <a className="manifestoButton" href="/a-prova"><span>{t.manifesto.cta}</span><span>→</span></a>
        </div>
        <figure className="manifestoKitVisual">
          <img src="/kit-legends-ultimate.webp" alt={t.manifesto.imageAlt} />
          <figcaption>{t.manifesto.caption}</figcaption>
        </figure>
      </div></section>

      <section className="season-partners" id="parceiros" aria-labelledby="season-partners-title">
      <style>{`.season-partners{--partners-accent:#c67a3b;background:#111411;color:#f4f0db;padding:58px 0 62px;scroll-margin-top:96px;text-align:center}
.season-partners .season-partners-year{color:var(--partners-accent);font-size:.84rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;margin:0 0 12px}
.season-partners .season-partners-title{font:inherit;font-size:clamp(1.9rem,4vw,3.35rem);font-weight:800;line-height:1.02;letter-spacing:-.02em;text-transform:uppercase;margin:0 0 28px}
.season-partners-group+.season-partners-group{margin-top:28px}
.season-partners-group h3{font:inherit;font-size:.84rem;font-weight:650;letter-spacing:.1em;text-transform:uppercase;margin:0 0 12px}
.season-partners-logos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));justify-items:center;align-items:center;gap:18px 24px;list-style:none;padding:0;margin:0 auto;width:min(400px,100%)}
.season-partners-logos:not([data-sponsor-row]) li:last-child:nth-child(odd){grid-column:1 / -1}
.season-partners-logos[data-sponsor-row]{grid-template-columns:repeat(3,minmax(0,1fr));width:min(470px,100%)}
@media(max-width:560px){.season-partners-logos[data-sponsor-row]{width:min(324px,100%);column-gap:12px}}
.season-partners-logos li{--mark-width:140px;width:min(100%,var(--mark-width));min-width:0}
.season-partners-logos li:has(img[src$="/100percent.svg"]){--mark-width:104px}
.season-partners-logos li:has(img[src$="/draisiana-emblema.png"]){--mark-width:65px}
.season-partners-logos li:has(img[src$="/danda-35-anos.png"]){--mark-width:146px}
.season-partners-logos li:has(img[src$="/specialized-flat.svg"]){--mark-width:156px}
.season-partners-logos li:has(img[src$="/fgc-oficial-branca.webp"]){--mark-width:64px}
.season-partners-logos li:has(img[alt="Threerace Sports"]){--mark-width:150px}
.season-partners-logos li:has(img[alt="Legends Bike Race"]){--mark-width:128px}
.season-partners-mark{display:grid;place-items:center;min-height:68px;width:100%;padding:0 3px;box-sizing:border-box;color:inherit;font-weight:750}
.season-partners-mark:focus-visible{outline:2px solid currentColor;outline-offset:4px}
.season-partners-mark img{display:block;width:100%;height:auto;max-height:58px;object-fit:contain;filter:brightness(0) invert(1)}
.season-partners-mark img[src$="/draisiana-emblema.png"]{filter:none;mix-blend-mode:screen}
.season-partners-mark img[src$="/fgc-oficial-branca.webp"]{max-height:64px;filter:none}
.season-partners-group:first-of-type .season-partners-mark img{max-height:82px}
@media(max-width:768px){.season-partners-group+.season-partners-group{margin-top:24px}.season-partners-mark{min-height:58px}.season-partners-mark img{max-height:48px}.season-partners-group:first-of-type .season-partners-mark img{max-height:62px}}
@media(max-width:560px){.season-partners{padding:44px 0 48px}.season-partners .season-partners-title{margin-bottom:18px}.season-partners-group+.season-partners-group{margin-top:18px}.season-partners-logos{gap:12px 20px;width:min(324px,100%)}.season-partners-mark{min-height:56px}.season-partners-mark img{max-height:46px;max-width:var(--mark-width)}.season-partners-group:first-of-type .season-partners-mark img{max-height:52px}}`}</style>
      <div className="wide">
        <p className="season-partners-year">{partnerLabels[0]}</p>
        <h2 className="season-partners-title" id="season-partners-title">{partnerLabels[1]}</h2>
        {seasonPartnerGroups.filter(({ brands }) => brands.length > 0).map(({ label, brands }) => (
          <div className="season-partners-group" key={label}>
            <h3>{partnerLabels[label]}</h3>
            <ul className="season-partners-logos" data-sponsor-row={label === 3 ? "" : undefined}>
              {brands.map(({ name, logo, href }) => {
                const mark = logo ? <img src={logo} alt={name} loading="lazy" /> : name;
                return <li key={name}>{href ? <a className="season-partners-mark" href={href} target={href.startsWith("https://") ? "_blank" : undefined} rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}>{mark}</a> : <span className="season-partners-mark">{mark}</span>}</li>;
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>

      <section className="faqSection" id="faq"><div className="wide"><div className="sectionHead"><div><p className="kicker">{t.faq.eyebrow}</p><h2>{t.faq.titleLead}<br /><em>{t.faq.titleAccent}</em></h2></div><p>{t.faq.description}</p></div><div className="faqList">{localizedFaqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div><a className="launchFaqLink button" href={faqHref}>{t.faq.all} <span>→</span></a></div></section>
    </main>
  );
}

export default function Home() {
  return <HomePage locale="pt" />;
}


