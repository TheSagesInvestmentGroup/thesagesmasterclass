const { chromium } = require('playwright');
const FILE='file:///home/claude/masterclass/build/SAGES_Wall_Street_Master_Class.html';

const SHOTS = [
  ['home',   "setTab('home');state.homeChart.type='candle';homeTf('1Y');renderHome()"],
  ['spot',   "setTab('markets');setMView('spot');state.chart='candle';spotTf('1D')"],
  ['learn',  "setTab('learn')"],
  ['trade',  "setTab('trade')"],
  ['dual',   "setTab('markets');setMView('dual');allDecks()"],
  ['level',  "setTab('more');openSub('level')"],
  ['cert',   "setTab('more');openSub('achieve');document.getElementById('mainarea').scrollTop=900"],
  ['scen',   "setTab('more');openSub('scen')"],
];

(async()=>{
  const browser = await chromium.launch({executablePath:'/opt/pw-browsers/chromium', args:['--no-sandbox']});
  const page = await browser.newPage({viewport:{width:1500,height:950}, deviceScaleFactor:3});
  await page.goto(FILE);
  await page.waitForTimeout(2000);
  // clear the age gate as an adult
  await page.evaluate("document.getElementById('gy').value=String(new Date().getFullYear()-32);submitAge();finishGate()");
  await page.waitForTimeout(1200);
  // let the sim build some price history
  await page.waitForTimeout(3000);
  // Marketing shots: show the product in a healthy market rather than a random red tick.
  // (All data in the app is explicitly labelled simulated, so this is a presentation choice, not a claim.)
  await page.evaluate(`
    for(const s in INSTR){ INSTR[s].o = INSTR[s].p * (1 - (0.004 + Math.random()*0.018)); }
    // hand-build a pleasing upward-trending series for the hero charts
    function upSeries(end){
      const start=end/1.45, a=new Array(80);
      for(let i=0;i<80;i++){
        const trend=start+Math.pow(i/79,0.94)*(end-start);
        const wave=Math.sin(i/7.1)*end*0.028 + Math.sin(i/2.7)*end*0.013;
        const noise=(Math.sin(i*12.9898)*43758.5453%1)*end*0.026;  // deterministic jitter -> real candle bodies & wicks
        a[i]=Math.max(0.01, trend+wave+noise);
      }
      a[79]=end; return a;
    }
    seriesCache['PORTFOLIO|1Y']=upSeries(pfValue());
    seriesCache['PORTFOLIO|1D']=upSeries(pfValue());
    seriesCache['AAPL|1D']=upSeries(INSTR['AAPL'].p);
    renderHome();
  `);
  await page.waitForTimeout(600);
  const phone = page.locator('.phone');
  for (const [name, code] of SHOTS){
    await page.evaluate(code);
    await page.waitForTimeout(1400);
    await phone.screenshot({path:`/home/claude/masterclass/marketing/phone_${name}.png`});
    console.log('shot', name);
  }
  await browser.close();
})();
