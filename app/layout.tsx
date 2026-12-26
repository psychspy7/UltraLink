import Script from "next/script";
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { PredictiveArcCanvasWrapper } from '@/components/threeui/PredictiveArcCanvasWrapper';
import { Navigation } from '@/components/layout/Navigation';
import { ServiceWorkerRegistrar } from '@/components/layout/ServiceWorkerRegistrar';

export const metadata: Metadata = {
  title: 'UltraLink — Near-Ultrasonic Acoustic Communication PWA',
  description:
    'Device-to-device acoustic data transmission using standard Web Audio APIs (17.0–19.0 kHz). 100% offline.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#06B6D4',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full">
      <body className="h-full bg-[#070B14] text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden min-w-0">
        {/* Dynamic ThreeUI PredictiveArcCanvas background */}
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
          <PredictiveArcCanvasWrapper
            variant="void-field"
            hue={205}
            saturation={0.9}
            brightness={0.65}
            speed={1.0}
            className="w-full h-full opacity-65"
          />
        </div>

        {/* PWA Service Worker Registration */}
        <ServiceWorkerRegistrar />

        {/* Navigation Bar */}
        <Navigation />

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28 md:pb-12 min-w-0 relative z-10">
          {children}
        </main>
        <Script id="kitty-new-year-2027" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: "/* KITTY CORP seasonal display — UTC window: 31 Dec 2026 to 3 Jan 2027 IST. */\n(function(){\n\"use strict\";\nconst START=Date.parse(\"2026-12-30T18:30:00Z\"), END=Date.parse(\"2027-01-02T18:30:00Z\");\nconst HOSTS=[\"ultralink.thekittycorp.com\"], MESSAGE=\"A new year of staying connected.\", ID=\"kitty-new-year-2027\";\nif(!HOSTS.includes(location.hostname)||window.__kittyNewYear2027)return;\nwindow.__kittyNewYear2027=true;\nlet timer=0, dismissed=false;\ntry{dismissed=sessionStorage.getItem(ID)===\"dismissed\"}catch{}\nfunction remove(){document.getElementById(ID)?.remove()}\nfunction render(){\nif(document.getElementById(ID)||!document.body)return;\nconst host=document.createElement(\"div\");host.id=ID;\nconst shadow=host.attachShadow({mode:\"open\"});\nconst style=document.createElement(\"style\");style.textContent=\":host{all:initial;position:fixed;inset:0;z-index:2147480000;pointer-events:none;font-family:system-ui,-apple-system,BlinkMacSystemFont,\\\"Segoe UI\\\",sans-serif;color:#f8eed8}\\n.rail{position:absolute;top:0;left:0;width:100%;height:2px;background:linear-gradient(90deg,transparent 4%,#c6a472 36%,#fff1cc 50%,#c6a472 64%,transparent 96%);opacity:.85}\\n.ambient{position:absolute;inset:0;background:radial-gradient(ellipse at 5% 0%,rgba(189,139,65,.09),transparent 38%),radial-gradient(ellipse at 95% 0%,rgba(255,219,145,.08),transparent 28%);pointer-events:none}\\n.card{box-sizing:border-box;position:absolute;left:clamp(15px,3vw,40px);bottom:clamp(18px,3vw,40px);width:min(314px,calc(100vw - 30px));border:1px solid #9a78504d;border-radius:18px;overflow:hidden;isolation:isolate;background:linear-gradient(135deg,#23211e 0%,#141617 55%,#1c1915 100%);box-shadow:0 18px 65px #0005, inset 0 1px #ffedce1a;padding:19px 20px 16px;pointer-events:none}\\n.card::before{content:\\\"\\\";position:absolute;inset:0;z-index:-1;background:radial-gradient(circle at 78% 16%,#cda56c22,transparent 42%);opacity:.9}\\n.burst{position:absolute;right:-26px;top:-34px;width:146px;height:146px;border-radius:50%;background:repeating-conic-gradient(from 4deg,transparent 0deg 9deg,#f0c99154 9deg 9.6deg,transparent 9.6deg 22deg);mask-image:radial-gradient(circle,transparent 0%,transparent 18%,#000 34%,#000 48%,transparent 72%);opacity:.65;animation:kc-bloom 7s ease-in-out infinite alternate}\\n.eyebrow{font-size:9px;letter-spacing:.22em;font-weight:650;color:#dfb97f;text-transform:uppercase;line-height:1.3;margin:0 35px 6px 0}\\n.year{font:400 46px/.92 Georgia,\\\"Times New Roman\\\",serif;letter-spacing:-.07em;color:#fff0d2;margin:0 0 12px;text-shadow:0 2px 20px #efc78325}\\n.message{font-size:11px;color:#d9cdb6;line-height:1.4;margin:0;padding-top:11px;border-top:1px solid #a682553d;max-width:245px}\\nbutton{appearance:none;border:0;background:transparent;color:#d1c1a4;position:absolute;top:9px;right:10px;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font:400 21px/1 system-ui;cursor:pointer;pointer-events:auto}button:hover,button:focus-visible{background:#f4ddbe26;color:white;outline:1px solid #d9b581}\\n@keyframes kc-bloom{from{transform:scale(.92) rotate(-4deg);opacity:.38}to{transform:scale(1.04) rotate(3deg);opacity:.72}}\\n@media(max-width:640px){.card{left:12px;bottom:76px;width:min(266px,calc(100vw - 24px));padding:14px 16px 13px;border-radius:14px}.year{font-size:37px;margin-bottom:9px}.message{font-size:10px;padding-top:8px}.eyebrow{font-size:8px}.burst{width:115px;height:115px;right:-20px;top:-26px}}\\n@media(prefers-reduced-motion:reduce){.burst{animation:none}}\";\nconst ambient=document.createElement(\"div\");ambient.className=\"ambient\";ambient.setAttribute(\"aria-hidden\",\"true\");\nconst rail=document.createElement(\"div\");rail.className=\"rail\";rail.setAttribute(\"aria-hidden\",\"true\");\nconst card=document.createElement(\"aside\");card.className=\"card\";card.setAttribute(\"aria-label\",\"New Year 2027 greeting\");\nconst burst=document.createElement(\"div\");burst.className=\"burst\";burst.setAttribute(\"aria-hidden\",\"true\");\nconst eyebrow=document.createElement(\"p\");eyebrow.className=\"eyebrow\";eyebrow.textContent=\"Happy New Year\";\nconst year=document.createElement(\"p\");year.className=\"year\";year.textContent=\"2027\";\nconst message=document.createElement(\"p\");message.className=\"message\";message.textContent=MESSAGE;\nconst close=document.createElement(\"button\");close.type=\"button\";close.setAttribute(\"aria-label\",\"Dismiss New Year greeting\");close.textContent=\"×\";close.addEventListener(\"click\",()=>{dismissed=true;try{sessionStorage.setItem(ID,\"dismissed\")}catch{};remove()});\ncard.append(burst,eyebrow,year,message,close);shadow.append(style,ambient,rail,card);document.body.append(host);\n}\nfunction tick(){clearTimeout(timer);const now=Date.now();if(now>=END){remove();document.removeEventListener(\"visibilitychange\",tick);window.removeEventListener(\"popstate\",tick);return}if(now>=START&&!dismissed&&location.pathname===\"/\")render();else remove();const next=now<START?Math.min(START-now,30000):Math.min(END-now,1000);timer=setTimeout(tick,Math.max(1,next))}\ndocument.addEventListener(\"visibilitychange\",tick);window.addEventListener(\"popstate\",tick);tick();\n})();\n" }} />
      </body>
    </html>
  );
}
