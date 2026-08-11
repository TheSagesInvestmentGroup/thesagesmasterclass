const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const DIR = '/home/claude/masterclass/marketing';

const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(DIR, f)).toString('base64');
const IMG = {
  home:  b64('phone_home.png'),
  spot:  b64('phone_spot.png'),
  learn: b64('phone_learn.png'),
  trade: b64('phone_trade.png'),
  dual:  b64('phone_dual.png'),
  level: b64('phone_level.png'),
  cert:  b64('phone_cert.png'),
  scen:  b64('phone_scen.png'),
};

const BASE = `
@font-face{font-family:'Poppins';src:url('file:///usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf');font-weight:700}
@font-face{font-family:'Poppins';src:url('file:///usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf');font-weight:500}
@font-face{font-family:'Poppins';src:url('file:///usr/share/fonts/truetype/google-fonts/Poppins-Regular.ttf');font-weight:400}
@font-face{font-family:'Poppins';src:url('file:///usr/share/fonts/truetype/google-fonts/Poppins-Light.ttf');font-weight:300}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Poppins',sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
.canvas{position:relative;overflow:hidden;
  background:
    radial-gradient(900px 620px at 78% 10%, rgba(61,123,255,.20), transparent 62%),
    radial-gradient(760px 560px at 12% 88%, rgba(34,224,124,.15), transparent 60%),
    linear-gradient(168deg,#070b16 0%,#0d1428 46%,#070a12 100%);
  color:#eef2fa}
/* faint wall-street pinstripe */
.canvas::before{content:'';position:absolute;inset:0;
  background:repeating-linear-gradient(90deg,transparent 0 62px,rgba(232,193,90,.045) 62px 64px)}
/* subtle grid */
.canvas::after{content:'';position:absolute;inset:0;
  background:linear-gradient(rgba(255,255,255,.022) 1px,transparent 1px) 0 0/100% 66px}
.z{position:relative;z-index:3}
.gold{color:#e8c15a}
.grn{color:#22e07c}
.mark{display:flex;align-items:center;gap:12px}
.mark .d{color:#22e07c}
.mark .n{font-weight:700;letter-spacing:.5px}
.mark .s{color:#e8c15a;font-weight:700;letter-spacing:3px}
.rule{height:3px;width:76px;background:linear-gradient(90deg,#e8c15a,rgba(232,193,90,0));border-radius:2px}
.phone{border-radius:46px;box-shadow:0 44px 110px rgba(0,0,0,.72), 0 0 0 1px rgba(255,255,255,.07), 0 0 90px rgba(61,123,255,.20);display:block}
.pill{display:inline-flex;align-items:center;gap:9px;border:1px solid rgba(34,224,124,.5);color:#22e07c;
  border-radius:100px;font-weight:600;letter-spacing:.6px;background:rgba(34,224,124,.08)}
.dot{width:9px;height:9px;border-radius:50%;background:#22e07c;box-shadow:0 0 12px #22e07c}
.foot{position:absolute;left:0;right:0;bottom:0;text-align:center;color:#7c88a0;font-weight:400;z-index:4}
.chip{border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.045);border-radius:14px;
  display:flex;align-items:center;gap:12px;font-weight:500}
.chip .i{filter:saturate(1.1)}
`;

/* ─────────────────── 1. INSTAGRAM / FACEBOOK SQUARE — HERO ─────────────────── */
const sq_hero = `<div class="canvas" style="width:1080px;height:1080px;padding:66px 60px">
  <div class="z mark" style="font-size:25px"><span class="n">SAGES <span class="d">◆</span></span></div>
  <div class="z s" style="color:#e8c15a;font-weight:700;letter-spacing:5.4px;font-size:13px;margin:6px 0 0 0">WALL STREET'S MASTER CLASS</div>
  <div class="z rule" style="margin:30px 0 26px"></div>
  <div class="z" style="width:590px">
    <div style="font-size:63px;line-height:1.06;font-weight:700;letter-spacing:-1.6px">Learn Wall Street with <span class="grn">$100,000</span> that isn't yours.</div>
    <div style="font-size:23px;line-height:1.55;color:#aeb9cd;font-weight:300;margin-top:26px;width:520px">
      A full trading academy and market simulator in one app. Master every concept, practice it with a virtual portfolio, and understand the risk <b style="font-weight:600;color:#eef2fa">before</b> a single real dollar is on the line.</div>
    <div style="display:flex;flex-wrap:wrap;gap:11px;margin-top:32px;width:560px">
      ${['16 learning libraries','Simulated brokerage','Live-style charting','Portfolio challenges'].map(t=>
        `<div class="chip" style="padding:11px 18px;font-size:16px">${t}</div>`).join('')}
    </div>
    <div class="pill z" style="margin-top:34px;padding:13px 24px;font-size:16px"><span class="dot"></span>LEARN · SIMULATE · INVEST · COMPETE · BUILD WEALTH</div>
  </div>
  <img class="phone" src="${IMG.home}" style="position:absolute;right:-52px;top:118px;width:424px;z-index:2">
  <div class="foot" style="bottom:26px;font-size:13.5px">Education &amp; simulated trading only · Virtual money · Not investment advice</div>
</div>`;

/* ─────────────────── 2. STORY / REEL COVER 1080×1920 ─────────────────── */
const story = `<div class="canvas" style="width:1080px;height:1920px;padding:106px 70px;display:flex;flex-direction:column;align-items:center;text-align:center">
  <div class="z mark" style="font-size:32px;justify-content:center"><span class="n">SAGES <span class="d">◆</span></span></div>
  <div class="z" style="color:#e8c15a;font-weight:700;letter-spacing:6px;font-size:15px;margin-top:8px">WALL STREET'S MASTER CLASS</div>
  <div class="z" style="font-size:72px;line-height:1.06;font-weight:700;letter-spacing:-2px;margin-top:48px">
    Learn.<br><span class="grn">Simulate.</span><br>Invest.<br><span class="gold">Compete.</span><br>Build Wealth.</div>
  <div class="z" style="font-size:25px;color:#aeb9cd;font-weight:300;margin-top:30px;width:740px;line-height:1.5">
    The most complete way to learn the markets — before you risk real money.</div>
  <img class="phone" src="${IMG.spot}" style="width:430px;margin-top:42px;z-index:2">
  <div class="z pill" style="margin-top:40px;padding:16px 32px;font-size:19px"><span class="dot"></span>FREE TO START · $9.99/MO ACADEMY</div>
  <div class="foot" style="bottom:52px;font-size:16px">Education &amp; simulated trading only · Not investment advice</div>
</div>`;

/* ─────────────────── 3. LINK PREVIEW / LINKEDIN 1200×630 ─────────────────── */
const og = `<div class="canvas" style="width:1200px;height:630px;padding:56px 58px">
  <div class="z mark" style="font-size:23px"><span class="n">SAGES <span class="d">◆</span></span></div>
  <div class="z" style="color:#e8c15a;font-weight:700;letter-spacing:4.6px;font-size:12px;margin-top:5px">WALL STREET'S MASTER CLASS</div>
  <div class="z rule" style="margin:24px 0 22px"></div>
  <div class="z" style="width:660px">
    <div style="font-size:50px;line-height:1.08;font-weight:700;letter-spacing:-1.3px">The complete Wall Street education &amp; simulation platform</div>
    <div style="font-size:19.5px;line-height:1.55;color:#aeb9cd;font-weight:300;margin-top:20px;width:600px">
      Investopedia-style education · Bloomberg-style market intelligence · TradingView-style charting · brokerage-style simulated trading · fantasy-league competition — in one app.</div>
    <div style="display:flex;gap:34px;margin-top:30px">
      ${[['16','learning libraries'],['$100K','virtual portfolio'],['10','chart timeframes']].map(([n,l])=>
        `<div><div style="font-size:36px;font-weight:700" class="grn">${n}</div><div style="font-size:14px;color:#93a0b8;font-weight:400;margin-top:2px">${l}</div></div>`).join('')}
    </div>
  </div>
  <img class="phone" src="${IMG.home}" style="position:absolute;right:44px;top:66px;width:296px;z-index:2;transform:rotate(4deg)">
  <img class="phone" src="${IMG.learn}" style="position:absolute;right:204px;top:122px;width:258px;z-index:1;transform:rotate(-5deg);opacity:.94">
  <div class="foot" style="bottom:22px;left:58px;right:auto;text-align:left;font-size:12.5px">Education &amp; simulated trading only · Virtual money · Not investment advice</div>
</div>`;

/* ─────────────────── 4. FEATURE GRID SQUARE ─────────────────── */
const feats = [
  ['🎓','Academy','16 libraries, from Wall Street jargon to the options Greeks'],
  ['💹','Simulated brokerage','$100,000 virtual account with real order types'],
  ['📊','Live-style charting','Line, bar &amp; candlesticks across 10 timeframes'],
  ['🎯','Scenario Lab','Make the call — then learn from the consequence'],
  ['🏆','Portfolio challenges','Ranked on risk-adjusted skill, not lucky bets'],
  ['🎖️','Certificates','Earn a gold-seal completion diploma'],
];
const grid = `<div class="canvas" style="width:1080px;height:1080px;padding:70px 64px">
  <div class="z mark" style="font-size:23px"><span class="n">SAGES <span class="d">◆</span></span></div>
  <div class="z" style="font-size:52px;font-weight:700;letter-spacing:-1.2px;margin-top:26px">What's inside</div>
  <div class="z rule" style="margin:20px 0 6px"></div>
  <div class="z" style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:34px">
    ${feats.map(([i,t,d])=>`<div class="chip" style="flex-direction:column;align-items:flex-start;gap:9px;padding:28px 26px;height:212px">
      <div style="font-size:38px">${i}</div>
      <div style="font-size:24px;font-weight:700;letter-spacing:-.3px">${t}</div>
      <div style="font-size:16px;color:#a5b0c6;font-weight:300;line-height:1.45">${d}</div></div>`).join('')}
  </div>
  <div class="z pill" style="margin-top:28px;padding:14px 26px;font-size:17px"><span class="dot"></span>ONE APP · FIVE PLATFORMS' WORTH OF POWER</div>
  <div class="foot" style="bottom:26px;font-size:13.5px">Education &amp; simulated trading only · Not investment advice</div>
</div>`;

/* ─────────────────── 5. PRICING SQUARE ─────────────────── */
const price = `<div class="canvas" style="width:1080px;height:1080px;padding:74px 64px">
  <div class="z mark" style="font-size:23px"><span class="n">SAGES <span class="d">◆</span></span></div>
  <div class="z" style="font-size:54px;font-weight:700;letter-spacing:-1.3px;margin-top:26px">Start free.<br>Go pro when you're ready.</div>
  <div class="z rule" style="margin:22px 0 0"></div>
  <div class="z" style="display:flex;gap:24px;margin-top:52px;height:560px;align-items:stretch">
    <div style="flex:1;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.045);border-radius:22px;padding:38px 32px;display:flex;flex-direction:column">
      <div style="font-size:20px;font-weight:600;line-height:1.3">Student Academy<br>+ Portfolio Challenge</div>
      <div style="font-size:66px;font-weight:700;margin-top:18px;letter-spacing:-2px">$9.99<span style="font-size:21px;color:#93a0b8;font-weight:300">/mo</span></div>
      <div style="margin-top:26px;font-size:17.5px;line-height:2.35;color:#c3ccdd;font-weight:300">
        ✓&nbsp; Full curriculum &amp; quizzes<br>✓&nbsp; Portfolio challenges<br>✓&nbsp; Winner's Circle<br>✓&nbsp; Certificates<br>✓&nbsp; Research library</div>
    </div>
    <div style="flex:1;border:1.5px solid #e8c15a;background:linear-gradient(180deg,rgba(232,193,90,.14),rgba(232,193,90,.03));border-radius:22px;padding:38px 32px;position:relative;display:flex;flex-direction:column">
      <div style="position:absolute;top:-16px;left:32px;background:#e8c15a;color:#12141c;font-size:13px;font-weight:700;letter-spacing:1.6px;padding:7px 16px;border-radius:20px">MOST COMPLETE</div>
      <div style="font-size:20px;font-weight:600;line-height:1.3" class="gold">Trading Pro<br><span style="color:#c3ccdd;font-weight:300;font-size:17px">for serious learners</span></div>
      <div style="font-size:66px;font-weight:700;margin-top:18px;letter-spacing:-2px">$19.99<span style="font-size:21px;color:#93a0b8;font-weight:300">/mo</span></div>
      <div style="margin-top:26px;font-size:17.5px;line-height:2.35;color:#c3ccdd;font-weight:300">
        ✓&nbsp; Everything in Academy<br>✓&nbsp; Simulated brokerage<br>✓&nbsp; Backtesting &amp; alerts<br>✓&nbsp; AI Trade Review<br>✓&nbsp; Market reports</div>
    </div>
  </div>
  <div class="z" style="text-align:center;margin-top:44px;font-size:20px;color:#c3ccdd;font-weight:300">Cancel anytime · Students learn with parent &amp; educator controls</div>
  <div class="z pill" style="margin:26px auto 0;padding:14px 30px;font-size:17px;width:fit-content"><span class="dot"></span>FREE TO DOWNLOAD · FREE TO EXPLORE</div>
  <div class="foot" style="bottom:26px;font-size:13.5px">Education &amp; simulated trading only · Virtual money · Not investment advice</div>
</div>`;

/* ─────────────────── 6. X / TWITTER 1600×900 — PHILOSOPHY ─────────────────── */
const tw = `<div class="canvas" style="width:1600px;height:900px;padding:80px 78px;display:flex;align-items:center">
  <div class="z" style="width:1010px">
    <div class="mark" style="font-size:24px"><span class="n">SAGES <span class="d">◆</span></span></div>
    <div style="color:#e8c15a;font-weight:700;letter-spacing:5px;font-size:12.5px;margin-top:6px">WALL STREET'S MASTER CLASS</div>
    <div class="rule" style="margin:32px 0 30px"></div>
    <div style="font-size:44px;line-height:1.42;font-weight:700;letter-spacing:-1px;white-space:nowrap">
      "If you can <span class="gold">see</span> it, you can learn it.<br>
      If you can learn it, you can <span class="grn">simulate</span> it.<br>
      If you can simulate it, you can understand<br>the <span style="color:#ff6b78">risk</span> before using real money."</div>
    <div style="font-size:20px;color:#93a0b8;font-weight:300;margin-top:36px">The design philosophy behind the Master Class.</div>
  </div>
  <img class="phone" src="${IMG.scen}" style="position:absolute;right:96px;top:88px;width:340px;z-index:2;transform:rotate(3deg)">
  <div class="foot" style="bottom:26px;font-size:13px">Education &amp; simulated trading only · Not investment advice</div>
</div>`;

/* ── 7. SHARE CARD — the square hero composition rebuilt at link-card ratio ── */
const ogHero = `<div class="canvas" style="width:1200px;height:630px;padding:46px 48px">
  <div class="z mark" style="font-size:22px"><span class="n">SAGES <span class="d">◆</span></span></div>
  <div class="z" style="color:#e8c15a;font-weight:700;letter-spacing:4.8px;font-size:11.5px;margin-top:5px">WALL STREET'S MASTER CLASS</div>
  <div class="z rule" style="margin:22px 0 20px"></div>
  <div class="z" style="width:690px">
    <div style="font-size:50px;line-height:1.05;font-weight:700;letter-spacing:-1.4px">Learn Wall Street with <span class="grn">$100,000</span> that isn't yours.</div>
    <div style="font-size:18px;line-height:1.5;color:#aeb9cd;font-weight:300;margin-top:18px;width:620px">
      A full trading academy and market simulator in one app. Practice with a virtual portfolio and understand the risk <b style="font-weight:600;color:#eef2fa">before</b> a single real dollar is on the line.</div>
    <div style="display:flex;flex-wrap:wrap;gap:9px;margin-top:22px;width:660px">
      ${['16 learning libraries','Simulated brokerage','Live-style charting','Portfolio challenges'].map(t=>
        `<div class="chip" style="padding:9px 15px;font-size:14px">${t}</div>`).join('')}
    </div>
    <div class="pill z" style="margin-top:24px;padding:11px 20px;font-size:14px"><span class="dot"></span>LEARN · SIMULATE · INVEST · COMPETE · BUILD WEALTH</div>
  </div>
  <img class="phone" src="${IMG.home}" style="position:absolute;right:-24px;top:74px;width:322px;z-index:2">
  <div class="foot" style="bottom:18px;left:48px;right:auto;text-align:left;font-size:12px">Education &amp; simulated trading only · Virtual money · Not investment advice</div>
</div>`;

const SET = [
  ['07_share_card_1200x630',   ogHero,  1200,  630],
  ['01_instagram_square_hero', sq_hero, 1080, 1080],
  ['02_story_reel_cover',      story,   1080, 1920],
  ['03_link_preview_linkedin', og,      1200,  630],
  ['04_features_square',       grid,    1080, 1080],
  ['05_pricing_square',        price,   1080, 1080],
  ['06_x_twitter_philosophy',  tw,      1600,  900],
];

(async()=>{
  const browser = await chromium.launch({executablePath:'/opt/pw-browsers/chromium', args:['--no-sandbox']});
  for (const [name, body, w, h] of SET){
    const page = await browser.newPage({viewport:{width:w,height:h}, deviceScaleFactor:2});
    await page.setContent(`<html><head><style>${BASE}</style></head><body>${body}</body></html>`, {waitUntil:'load'});
    await page.waitForTimeout(1400);
    await page.screenshot({path:`${DIR}/${name}.png`});
    console.log('rendered', name, `${w}x${h}`);
    await page.close();
  }
  await browser.close();
})();
