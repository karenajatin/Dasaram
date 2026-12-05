import {
  COLLECTION_PIECES,
  CollectionPiece,
  MEMBERSHIP_TIERS,
  PATRON_QUOTES,
} from '../data/dasaramData';

/**
 * Builds a complete, zero-dependency, single-file HTML5 static edition of Dasaram
 * ready for direct deployment to GitHub Pages.
 */
export function buildStaticDasaramHtml(uploadedPieces: CollectionPiece[] = []): string {
  const allPieces = [...uploadedPieces, ...COLLECTION_PIECES];
  const collectionCards = allPieces
    .map(
      (p) => `
      <article class="piece ${p.span}">
        ${
          p.imageUrl
            ? `<div class="gold-frame"><span class="gf-c gf-tl"></span><span class="gf-c gf-tr"></span><span class="gf-c gf-bl"></span><span class="gf-c gf-br"></span><span class="gf-m gf-mt"></span><span class="gf-m gf-mb"></span><span class="gf-m gf-ml"></span><span class="gf-m gf-mr"></span><div class="gold-frame-inner"><img src="${p.imageUrl}" alt="${p.name.replace(/"/g, '&quot;')}" /></div></div>`
            : ''
        }
        <div class="piece-meta">
          <span><strong class="gold">${p.edition}</strong> · ${p.category} · ${p.allocation}</span>
          <span class="price">${p.price}</span>
        </div>
        <h3>${p.name}</h3>
        <p>${p.tagline}</p>
        <div class="piece-foot">${p.fabric} · ${p.origin}</div>
      </article>`
    )
    .join('\n');

  const tierCards = MEMBERSHIP_TIERS.map(
    (t) => `
      <div class="tier ${t.id === 'inner-circle' ? 'tier-gold' : ''}">
        <div class="piece-meta">
          <span class="gold">${t.allocation}</span>
          <span class="price">${t.annualDues}</span>
        </div>
        <h3>${t.name}</h3>
        <p>${t.summary}</p>
        <ul>${t.privileges.map((item) => `<li>${item}</li>`).join('')}</ul>
      </div>`
  ).join('\n');

  const quotes = PATRON_QUOTES.map(
    (q) => `
      <figure>
        <blockquote>&ldquo;${q.quote}&rdquo;</blockquote>
        <figcaption><strong>${q.author}</strong> — ${q.role}, ${q.organization}</figcaption>
      </figure>`
  ).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dasaram — Private Couture House</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Manrope:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    :root { --bg:#0a0a0a; --surface:#0f0f10; --gold:#c6a87c; --gold-hi:#dec499; --text:#edeae4; --muted:#9a968e; --line:rgba(255,255,255,0.1); }
    * { box-sizing:border-box; margin:0; padding:0; }
    html { scroll-behavior:smooth; background:var(--bg); color:var(--text); font-family:"Manrope",sans-serif; letter-spacing:0.01em; }
    body { background:var(--bg); color:var(--text); line-height:1.7; }
    h1,h2,h3 { font-family:"Cormorant Garamond",Georgia,serif; font-weight:400; letter-spacing:-0.02em; }
    a { color:inherit; text-decoration:none; }
    .wrap { max-width:1280px; margin:0 auto; padding:0 28px; }
    header { position:sticky; top:0; z-index:40; background:rgba(10,10,10,0.94); border-bottom:1px solid rgba(198,168,124,0.16); }
    .nav { display:flex; align-items:center; justify-content:space-between; gap:24px; height:76px; }
    .brand { font-family:"Cormorant Garamond",serif; font-size:26px; letter-spacing:0.04em; }
    nav { display:flex; gap:28px; font-size:13px; color:var(--muted); }
    nav a:hover { color:var(--text); }
    .btn { display:inline-block; padding:12px 26px; border:1px solid var(--gold); color:var(--text); font-size:13px; transition:all 180ms ease; cursor:pointer; background:transparent; }
    .btn:hover { background:var(--gold); color:#0a0a0a; box-shadow:0 0 28px -10px rgba(198,168,124,0.35); }
    .btn-fill { background:var(--gold); color:#0a0a0a; font-weight:500; }
    .btn-fill:hover { background:var(--gold-hi); }
    .hero { min-height:92vh; display:flex; align-items:center; border-bottom:1px solid rgba(198,168,124,0.16); background:radial-gradient(circle at 76% 42%, rgba(198,168,124,0.12), transparent 52%); }
    .hero h1 { font-size:clamp(2.8rem,6vw,5.2rem); line-height:1.03; max-width:14ch; margin:20px 0 28px; }
    .hero p { color:var(--muted); max-width:46ch; margin-bottom:36px; }
    .gold { color:var(--gold); }
    section { padding:112px 0; border-bottom:1px solid rgba(198,168,124,0.14); }
    h2 { font-size:clamp(2.2rem,4vw,3.4rem); line-height:1.08; margin:10px 0 40px; }
    .grid { display:grid; grid-template-columns:repeat(12,1fr); gap:28px; }
    .piece { background:var(--surface); border:1px solid var(--line); padding:32px; transition:border-color 180ms ease; }
    .piece:hover { border-color:rgba(198,168,124,0.55); }
    .piece.wide { grid-column:span 7; }
    .piece.narrow { grid-column:span 5; }
    .piece.half { grid-column:span 6; }
    .piece-meta { display:flex; justify-content:space-between; gap:16px; font-size:12px; color:var(--muted); margin-bottom:18px; }
    .price { color:var(--text); font-variant-numeric:tabular-nums; }
    .piece h3 { font-size:28px; margin-bottom:10px; }
    .piece p { color:var(--muted); font-size:14px; }
    .piece-foot { margin-top:24px; padding-top:16px; border-top:1px solid rgba(255,255,255,0.08); font-size:12px; color:#7c776e; }
    .gold-frame { position:relative; height:360px; margin-bottom:22px; padding:22px; background:radial-gradient(circle at 50% 45%,#11100e 0%,#070708 78%); border:2px solid #d4ab62; box-shadow:0 0 18px -6px rgba(212,171,98,0.45), inset 0 0 0 5px #070708, inset 0 0 0 6.5px #b99049; }
    .gold-frame-inner { width:100%; height:100%; background:#09090b; display:flex; align-items:center; justify-content:center; overflow:hidden; }
    .gold-frame-inner img { max-width:100%; max-height:100%; object-fit:contain; }
    .gf-c { position:absolute; width:14px; height:14px; background:linear-gradient(135deg,#fff7dc,#c6a87c); border:1.5px solid #f7e2a8; transform:rotate(45deg); box-shadow:0 0 8px rgba(247,226,168,0.5); }
    .gf-tl { top:-7px; left:-7px; } .gf-tr { top:-7px; right:-7px; } .gf-bl { bottom:-7px; left:-7px; } .gf-br { bottom:-7px; right:-7px; }
    .gf-m { position:absolute; width:12px; height:12px; background:linear-gradient(135deg,#ffffff,#d4ab62); border:1.5px solid #f7e2a8; transform:rotate(45deg); }
    .gf-mt { top:-6px; left:calc(50% - 6px); } .gf-mb { bottom:-6px; left:calc(50% - 6px); } .gf-ml { left:-6px; top:calc(50% - 6px); } .gf-mr { right:-6px; top:calc(50% - 6px); }
    .tiers { display:grid; grid-template-columns:repeat(2,1fr); gap:28px; }
    .tier { background:var(--surface); border:1px solid var(--line); padding:40px; }
    .tier-gold { border-color:rgba(198,168,124,0.5); }
    .tier h3 { font-size:34px; margin-bottom:12px; }
    .tier p { color:var(--muted); font-size:14px; margin-bottom:24px; }
    .tier ul { list-style:none; border-top:1px solid var(--line); padding-top:24px; display:grid; gap:12px; font-size:14px; color:#d4cfc6; }
    .quotes { display:grid; grid-template-columns:repeat(3,1fr); gap:32px; margin-top:56px; padding-top:48px; border-top:1px solid var(--line); }
    blockquote { font-family:"Cormorant Garamond",serif; font-size:21px; font-style:italic; color:#dfd9cf; line-height:1.5; }
    figcaption { margin-top:16px; font-size:12px; color:var(--muted); }
    form { max-width:640px; display:grid; gap:16px; margin-top:32px; }
    input, select, textarea { width:100%; background:#0a0a0a; border:1px solid var(--line); color:var(--text); padding:13px 16px; font:inherit; font-size:14px; }
    input:focus, select:focus, textarea:focus { outline:none; border-color:var(--gold); }
    footer { padding:56px 0; font-size:13px; color:var(--muted); }
    .foot-row { display:flex; justify-content:space-between; flex-wrap:wrap; gap:20px; }
    @media (max-width:860px) { nav { display:none; } .piece.wide,.piece.narrow,.piece.half { grid-column:span 12; } .tiers,.quotes { grid-template-columns:1fr; } }
  </style>
</head>
<body>
  <header>
    <div class="wrap nav">
      <a href="#top" class="brand">Dasaram</a>
      <nav>
        <a href="#collections">Collections</a>
        <a href="#atelier">Atelier</a>
        <a href="#membership">Membership</a>
        <a href="#contact">Contact</a>
      </nav>
      <a href="#membership" class="btn">Request Access</a>
    </div>
  </header>
  <main id="top">
    <section class="hero">
      <div class="wrap">
        <div class="gold" style="font-size:13px;">Milan · Kyoto · New York — Private Couture House</div>
        <h1>Quiet Architecture in Obsidian and Gold.</h1>
        <p>Dasaram crafts numbered architectural garments for patrons who measure authority in silence, textile weight, and permanence.</p>
        <a href="#collections" class="btn btn-fill">Enter the House</a>
      </div>
    </section>
    <section id="collections">
      <div class="wrap">
        <div class="gold" style="font-size:13px;">Edition IV · Archive</div>
        <h2>Numbered Pieces of Quiet Permanence</h2>
        <div class="grid">${collectionCards}</div>
      </div>
    </section>
    <section id="atelier">
      <div class="wrap">
        <div class="gold" style="font-size:13px;">The Atelier · Philosophy</div>
        <h2>Restraint Is the Highest Form of Craft.</h2>
        <p style="color:var(--muted);max-width:62ch;">Every Dasaram silhouette begins on heavy drafting linen, calibrated by proportion rather than ornament. We reserve single-edition looms in Biella and Kyoto for double-faced cashmere, high-twist merino crepe, and four-ply mulberry silk.</p>
      </div>
    </section>
    <section id="membership">
      <div class="wrap">
        <div class="gold" style="font-size:13px;">Private Admission</div>
        <h2>Membership &amp; Inner Circle</h2>
        <div class="tiers">${tierCards}</div>
        <div class="quotes">${quotes}</div>
        <form onsubmit="event.preventDefault(); this.innerHTML='<p class=gold>Your request has been received. Our team will contact you as soon as possible.</p>';">
          <input type="text" required placeholder="Full Name" />
          <input type="email" required placeholder="Private Email" />
          <input type="tel" required placeholder="Mobile Number" />
          <textarea rows="3" placeholder="Sponsor reference or preferred fitting salon"></textarea>
          <button type="submit" class="btn btn-fill">Submit Request</button>
          <p class="gold" style="font-size:12px;">Our team will contact you as soon as possible.</p>
        </form>
      </div>
    </section>
    <section id="contact">
      <div class="wrap">
        <div class="gold" style="font-size:13px;">Private Salons</div>
        <h2>By Appointment Only</h2>
        <p style="color:var(--muted);">Milan · Via Borgospesso 14 &nbsp;|&nbsp; Kyoto · Higashiyama Vault &nbsp;|&nbsp; New York · East 74th Street</p>
      </div>
    </section>
  </main>
  <footer>
    <div class="wrap">
      <div class="foot-row">
        <span>&copy; ${new Date().getFullYear()} Dasaram. All rights reserved.</span>
        <span>concierge@dasaram.house</span>
      </div>
      <div style="margin-top:24px;padding:18px 20px;border:1px solid rgba(198,168,124,0.22);background:#0f0f10;font-size:12px;color:var(--muted);">
        <strong class="gold">Portfolio Showcase Notice:</strong> This website does not sell any products or services. We have created this website solely to showcase our website design and development skills. Please do not submit any private or sensitive personal information.
      </div>
    </div>
  </footer>
</body>
</html>`;
}
