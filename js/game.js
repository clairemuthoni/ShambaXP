/* ShambaXP, the game. Built one frame at a time.
   Frame 1: press Start, then choose a shamba.
   Frame 2: the scene becomes that place, the government awards 300 shillings, buy crops,
            and learn why each one suits the place or does not.
   Frame 3: the "Begin now" popup tells the story of the place, then the empty farm and its tools,
            then a guided lesson on how to plant each crop.
   Frame 4: one year of seasons. The weather changes the farm, and the player decides what to do.
   The end: a congratulations popup, then back to the homepage. */
{
  const { PLACES, CROPS, TOOLS, YEARS, STEPS, PLANTING, JEMBE, GRASS, KUKU, SPOTS, PRICE, FIT, flag, plot, spot, work } = ShambaArt;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const AWARD = 300;
  const LIMIT = 3; // crops per player

  /* ---------- What the game remembers ---------- */
  const state = { place: null, awarded: false, money: 0, basket: [], basketPlace: null, told: [], bought: [], planting: null, year: null };
  // told: places whose story was shown. bought: ids of the tools bought, in order
  ShambaXP.game = state;
  const place = () => PLACES.find(p => p.id === state.place);
  const crop = id => CROPS.find(c => c.id === id);
  const list = names => names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
  // How a crop does in the chosen place: { fit, verdict, points, reason }
  const judge = c => { const [fit, reason] = c.why[state.place]; return { fit, reason, ...FIT[fit] }; };

  /* ---------- Build the screens ---------- */
  const root = document.documentElement, scene = $(".scene"), game = $("#game"), start = $("#start");
  scene.insertAdjacentHTML("beforeend", `<svg class="backdrop" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg><div class="dusk" aria-hidden="true"></div><div class="weather" aria-hidden="true">${Array.from({ length: 42 }, (_, i) => `<i style="--a:${(i * 37 % 100) + 1}%;--d:${-(i * 0.43 % 1.7).toFixed(2)}s"></i>`).join("")}</div>`);
  const coin = `<svg class="coin" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#e09a12"/><circle cx="20" cy="18" r="17" fill="#ffc933"/><circle cx="20" cy="18" r="11" fill="none" stroke="#e09a12" stroke-width="3"/></svg>`;

  game.innerHTML = `
    <section class="frame" data-frame="choose" hidden>
      <header class="ask">
        <h2 id="choose-title" tabindex="-1">Choose your shamba</h2>
        <div class="ask-row">
          <p id="choose-note" aria-live="polite"></p>
          <button class="go" id="go-place" type="button" hidden></button>
          <button class="back" data-to="start" type="button">Back</button>
        </div>
      </header>
      <div class="places" role="group" aria-labelledby="choose-title">
        ${PLACES.map((p, i) => `
        <button class="place ${p.id}" type="button" data-place="${p.id}" aria-pressed="false" style="--n:${i}">
          <svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${p.art}${flag(p.flagAt)}</svg>
          <span class="soil"><b>${p.name}</b><span>${p.weather}</span></span>
        </button>`).join("")}
      </div>
    </section>

    <section class="frame" data-frame="award" hidden>
      <header class="ask">
        <h2 id="award-title" tabindex="-1"></h2>
        <div class="ask-row"><p id="award-note"></p><button class="back" data-to="choose" type="button">Back</button></div>
      </header>
      <div class="letter">
        <div class="coins" aria-hidden="true">${coin}${coin}${coin}</div>
        <p>You have been awarded <b>${AWARD} shillings</b> by the government to start off.</p>
        <button class="go" id="collect" type="button">Collect ${AWARD} shillings</button>
      </div>
    </section>

    <section class="frame" data-frame="market" hidden>
      <header class="ask">
        <h2 id="market-title" tabindex="-1">Which crops would you like to purchase?</h2>
      </header>
      <div class="why" id="why" aria-live="polite"></div>
      <div class="ask-row">
          <p class="purse">${coin}<span><b class="money">0</b> shillings</span></p>
          <p class="purse count"><span><b id="count">0</b> of ${LIMIT} crops</span></p>
          <button class="go" id="go-farm" type="button" hidden>Go to my farm</button>
          <button class="back" data-to="choose" type="button">Back</button>
      </div>
      <div class="market" role="group" aria-labelledby="market-title">
        ${CROPS.map((c, i) => `
        <button class="sack" type="button" data-crop="${c.id}" aria-pressed="false" style="--n:${i}">
          <svg viewBox="0 0 100 100" aria-hidden="true">${c.art}</svg>
          <span class="bag"><b>${c.name}</b><span class="price"></span></span>
        </button>`).join("")}
      </div>
    </section>

    <section class="frame" data-frame="farm" hidden>
      <header class="ask">
        <h2 id="farm-title" tabindex="-1"></h2>
        <div class="ask-row">
          <button class="back" id="reread" type="button">Read the story</button>
          <button class="back" data-to="market" type="button">Back</button>
        </div>
      </header>
      <svg class="plot" viewBox="0 0 1000 372" role="img" aria-label="Your farm, with three beds of soil">${plot}</svg>
      <aside class="tools" id="tools" aria-labelledby="tools-title">
        <header><h3 id="tools-title">Tools</h3><p class="purse">${coin}<span><b class="money">0</b> shillings</span></p></header>
        <h4 id="needs"></h4>
        <ul class="mine" id="mine" aria-label="Your crops"></ul>
        <div class="goods">
          ${TOOLS.map(t => `
          <button class="good" type="button" data-tool="${t.id}">
            <svg viewBox="0 0 100 100" aria-hidden="true">${t.art}</svg>
            <b>${t.name}</b>
            <span class="buy"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h3l3 11h10l3-8H7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="19.5" r="2" fill="currentColor"/><circle cx="16.5" cy="19.5" r="2" fill="currentColor"/></svg><span class="sr">Buy for </span>${t.price}<span class="sr"> shillings</span></span>
            <span class="have" hidden></span>
          </button>`).join("")}
        </div>
        <div class="tip"><p id="tip" aria-live="polite"></p><button id="undo" type="button" hidden>Undo</button><button class="go point" id="plant" type="button" hidden>Start planting</button></div>
      </aside>
      <aside class="tools season" id="planting" aria-labelledby="planting-title" hidden>
        <header><ol class="months" id="steps"></ol><p class="purse">${coin}<span><b class="money">0</b><span class="sr"> shillings</span></span></p></header>
        <h3 id="planting-title" tabindex="-1"></h3>
        <div class="guide"><span class="kuku">${KUKU}</span><div id="say" aria-live="polite"></div></div>
        <div class="tray" id="tray"></div>
        <div class="planting-end"><button class="back" id="skip-lesson" type="button">Plant it all for me</button><button class="go" id="start-year" type="button" hidden>Start the year</button></div>
      </aside>
      <aside class="tools season" id="season" aria-labelledby="season-title" hidden>
        <header><ol class="months" id="months"></ol><p class="purse">${coin}<span><b class="money">0</b><span class="sr"> shillings</span></span></p></header>
        <h3 id="season-title" tabindex="-1"></h3>
        <div id="season-body"></div>
        <ul class="mine states" id="states" aria-label="How your crops are doing"></ul>
      </aside>
    </section>`;
  document.body.insertAdjacentHTML("beforeend", `<dialog class="story" aria-labelledby="story-title"></dialog>`);

  /* ---------- Moving between screens ---------- */
  function go(name) {
    const inPlace = ["award", "market", "farm"].includes(name);
    scene.classList.toggle("playing", name !== "start");
    game.hidden = name === "start";
    $$(".frame", game).forEach(f => { f.hidden = f.dataset.frame !== name; });
    if (inPlace) {
      root.dataset.area = state.place;
      $(".backdrop").innerHTML = place().backdrop;
    } else delete root.dataset.area;
    if (name === "choose") showPlaces();
    if (name === "award") {
      $("#award-title").textContent = `Welcome to ${place().name}`;
      $("#award-note").textContent = `${place().weather}.`;
    }
    if (name === "market") {
      // A different place starts with an empty basket, because the crops are judged again
      if (state.basketPlace !== state.place) {
        state.money += state.basket.length * PRICE;
        state.basket = [];
        state.basketPlace = state.place;
        ShambaXP.setCropPoints(0);
      }
      explain();
      showMarket();
    }
    if (name === "farm") showFarm();
    scrollTo({ top: 0 });
    // The Start sign needs a moment to reappear before it can take focus
    if (name === "start") setTimeout(() => start.focus({ preventScroll: true }), 60);
    else $(`#${name}-title`).focus({ preventScroll: true });
    if (name === "farm" && !state.told.includes(state.place)) tell(0);
  }
  start.addEventListener("click", () => go("choose"));
  $$(".back[data-to]", game).forEach(b => b.addEventListener("click", () => go(b.dataset.to)));

  /* ---------- Frame 1: choose a shamba ---------- */
  const placeButtons = $$(".place", game);
  function showPlaces() {
    const p = place(), next = $("#go-place");
    placeButtons.forEach(b => b.setAttribute("aria-pressed", b.dataset.place === state.place));
    game.classList.toggle("chosen", !!p);
    $("#choose-note").textContent = p ? `${p.name} is your shamba.` : "Each place has its own weather.";
    next.hidden = !p;
    if (p) next.textContent = `Go to ${p.name}`;
  }
  placeButtons.forEach(b => b.addEventListener("click", () => {
    state.place = b.dataset.place;
    showPlaces();
    ShambaXP.award("choose-shamba", 10, b);
  }));
  $("#go-place").addEventListener("click", () => go(state.awarded ? "market" : "award"));

  /* ---------- Frame 2a: the award, given once ---------- */
  $("#collect").addEventListener("click", e => {
    const r = e.currentTarget.getBoundingClientRect();
    if (!state.awarded) {
      state.awarded = true;
      state.money = AWARD;
      ShambaXP.burst(r.left + r.width / 2, r.top, ["#ffc933", "#ffe08a", "#e09a12"], 26, 190);
    }
    go("market");
  });

  /* ---------- Frame 2b: buy crops ---------- */
  const sacks = $$(".sack", game), money = $$(".money", game);
  let shown = 0, counting = 0;
  function countMoney() {
    cancelAnimationFrame(counting);
    const from = shown, to = state.money, t0 = performance.now();
    const step = () => {
      const p = ShambaXP.still() ? 1 : Math.min(1, (performance.now() - t0) / 600);
      shown = Math.round(from + (to - from) * p);
      money.forEach(m => { m.textContent = shown; });
      if (p < 1) counting = requestAnimationFrame(step);
    };
    step();
  }
  // The card between the heading and the packets
  const slots = `<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="#b97f00" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round">${[3, 37, 71].map(x => `<rect x="${x}" y="28" width="26" height="44" rx="7"/>`).join("")}</svg>`;
  // what happened to crop c: "bought", "returned", or "full" when there was no room for it
  function explain(c, what) {
    const card = $("#why"), j = c && judge(c), bought = what === "bought";
    card.className = `why ${bought ? j.fit : c ? "" : "intro"}`;
    const art = c ? `<svg viewBox="0 0 100 100" aria-hidden="true">${c.art}</svg>` : slots;
    const title = !c ? `You can pick a maximum of ${LIMIT}.`
      : what === "full" ? `You already have ${LIMIT} crops`
      : what === "returned" ? `You returned ${c.name}` : `${c.name} in ${place().name}`;
    const text = !c ? ""
      : what === "full" ? `To make room for ${c.name}, return ${list(state.basket.map(id => crop(id).name)).replace(" and ", " or ")}. Tap a crop you bought to return it.`
      : what === "returned" ? `You got your ${PRICE} shillings back, and its ${j.points} points were taken off.` : j.reason;
    card.innerHTML = `${art}<h3>${title}${bought ? `<span class="verdict">${j.verdict}, +${j.points} points</span>` : ""}</h3>${text && `<p>${text}</p>`}`;
  }
  const shake = el => { if (!ShambaXP.still()) el.animate([{ transform: "none" }, { transform: "translateX(-9px)" }, { transform: "translateX(8px)" }, { transform: "translateX(-5px)" }, { transform: "none" }], { duration: 320 }); };
  const basketPoints = () => state.basket.reduce((sum, id) => sum + judge(crop(id)).points, 0);
  function showMarket() {
    sacks.forEach(b => {
      const c = crop(b.dataset.crop), bought = state.basket.includes(c.id), j = judge(c);
      b.setAttribute("aria-pressed", bought);
      b.classList.remove("ideal", "works", "fails");
      if (bought) b.classList.add(j.fit);
      $(".price", b).textContent = bought ? j.verdict : `${PRICE} shillings`;
    });
    $("#count").textContent = state.basket.length;
    const full = state.basket.length >= LIMIT;
    $(".market").classList.toggle("full", full);
    $("#go-farm").hidden = !full;
    countMoney();
  }
  sacks.forEach(b => b.addEventListener("click", () => {
    const c = crop(b.dataset.crop);
    const returning = state.basket.includes(c.id);
    if (!returning && state.basket.length >= LIMIT) {
      explain(c, "full");
      shake(b);
      return;
    }
    if (returning) {
      state.basket = state.basket.filter(id => id !== c.id);
      state.money += PRICE;
    } else {
      state.basket.push(c.id);
      state.money -= PRICE;
      const r = b.getBoundingClientRect();
      if (judge(c).fit !== "fails") ShambaXP.burst(r.left + r.width / 2, r.top + r.height * .35, ["#ffc933", "#57b85a", "#8ad06a"], 12, 90);
    }
    explain(c, returning ? "returned" : "bought");
    showMarket();
    ShambaXP.setCropPoints(basketPoints(), b);
  }));
  $("#go-farm").addEventListener("click", () => go("farm"));

  /* ---------- Frame 3a: the popup. Page 0 is "Begin now", then the story of the place ---------- */
  const story = $(".story");
  function tell(page) {
    const p = place(), s = p.story[page - 1], last = page === p.story.length;
    story.innerHTML = s ? `
      <svg class="story-art" viewBox="0 0 360 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s.art}</svg>
      <div class="story-text">
        <h2 id="story-title" tabindex="-1">${s.title}</h2>
        <p>${s.text}</p>
        <div class="story-row">
          ${page > 1 ? `<button class="back" data-page="${page - 1}" type="button">Back</button>` : `<button class="back" data-page="end" type="button">Skip</button>`}
          <span class="pages">${page} of ${p.story.length}</span>
          <button class="go" data-page="${last ? "end" : page + 1}" type="button">${last ? "Go to my farm" : "Next"}</button>
        </div>
      </div>` : `
      <div class="story-text begin">
        <div class="seeds" aria-hidden="true">${state.basket.map(id => `<svg viewBox="0 0 100 100">${crop(id).art}</svg>`).join("")}</div>
        <h2 id="story-title" tabindex="-1">Your farm in ${p.name} is waiting</h2>
        <p>First, hear the story of this land.</p>
        <button class="go" data-page="1" type="button">Begin now</button>
      </div>`;
    if (!story.open) story.showModal();
    $("#story-title").focus();
  }
  story.addEventListener("click", e => {
    const b = e.target.closest("[data-page]");
    if (!b) return;
    if (b.dataset.page === "end") story.close();
    else if (b.dataset.page === "home") goHome();
    else tell(+b.dataset.page);
  });
  // Also runs when the player presses Escape
  story.addEventListener("close", () => {
    if (state.place && !state.told.includes(state.place)) state.told.push(state.place);
    $("#farm-title").focus({ preventScroll: true });
  });
  $("#reread").addEventListener("click", () => tell(1));

  /* ---------- Frame 3b: the empty farm and its tools ---------- */
  const tool = id => TOOLS.find(t => t.id === id), goods = $$(".good", game);
  function showFarm() {
    leaveYear();
    $("#farm-title").textContent = `Your farm in ${place().name}`;
    $("#mine").innerHTML = state.basket.map(id => `<li><svg viewBox="0 0 100 100" aria-hidden="true">${crop(id).art}</svg>${crop(id).name}</li>`).join("");
    showTools("Your farm is empty. Before you plant, you need water and manure.");
  }
  function showTools(message) {
    goods.forEach(b => {
      const n = state.bought.filter(id => id === b.dataset.tool).length, have = $(".have", b);
      have.hidden = !n;
      have.innerHTML = `<span class="sr">You have </span>${n}`;
      b.classList.toggle("poor", state.money < tool(b.dataset.tool).price);
    });
    // The arrow leads the player: first water, then manure, then Start planting
    const has = { water: state.bought.includes("water"), manure: state.bought.some(id => id !== "water") };
    const want = !has.water && state.money >= tool("water").price ? "water" : !has.manure && state.money >= tool("cow").price ? "manure" : "";
    goods.forEach(b => {
      const mine = want && (b.dataset.tool === "water") === (want === "water");
      b.classList.toggle("ring", !!mine);
      b.classList.toggle("point", want === "water" ? mine : want === "manure" && b.dataset.tool === "cow");
    });
    $("#needs").textContent = want === "water" ? "1. Buy water. Follow the arrow!" : want === "manure" ? "2. Buy manure. Any kind is good!" : "3. You are ready. Start planting!";
    $("#plant").hidden = !!want;
    $(".tip", game).classList.toggle("ready", !want);
    $("#undo").hidden = !state.bought.length;
    $("#tip").textContent = message;
    countMoney();
  }
  goods.forEach(b => b.addEventListener("click", () => {
    const t = tool(b.dataset.tool);
    if (state.money < t.price) {
      showTools(`${t.name} costs ${t.price} shillings, and you have ${state.money}. Undo something to get money back.`);
      shake(b);
      return;
    }
    state.money -= t.price;
    state.bought.push(t.id);
    const r = b.getBoundingClientRect();
    ShambaXP.burst(r.left + r.width / 2, r.top + r.height * .35, t.id === "water" ? ["#2f8fb0", "#7fd6e8"] : ["#6b3a1c", "#8a6a48", "#57b85a"], 10, 70);
    showTools(t.tip);
  }));
  $("#undo").addEventListener("click", () => {
    const t = tool(state.bought.pop());
    state.money += t.price;
    showTools(`You returned ${t.name.toLowerCase()} and got ${t.price} shillings back.`);
    if (!state.bought.length) goods[0].focus();
  });

  /* ---------- Frame 3c: the planting lesson ----------
     One numbered step at a time. An arrow shows the tool to tap and arrows show the beds it will work on.
     The tool then travels over the farm and does its job where everyone can see it. */
  const lessonSteps = () => [
    ...["water", "manure", "jembe"].map(use => ({ use, beds: [0, 1, 2], ...STEPS[use] })),
    ...state.basket.map((id, bed) => {
      const c = PLANTING[id], name = crop(id).name.toLowerCase(), start = c.start.toLowerCase();
      return { use: "crop", id, beds: [bed], title: `Plant the ${name}`, what: `Tap the ${start}. ${c.how}`, why: c.why, watch: `Look! The ${start} are going into bed ${bed + 1}.` };
    }),
    { use: "grass", beds: [0, 1, 2], ...STEPS.grass }
  ];
  function drawPlants() {
    $("#plants").innerHTML = SPOTS.map(([f, t, s], k) => state.basket.map((id, bed) => {
      const [x, y] = spot(bed, f, t);
      return `<g transform="translate(${(x - 50 * s).toFixed(1)} ${(y - 98 * s).toFixed(1)}) scale(${s})"><g class="seedling" data-id="${id}" style="--side:${k % 2 ? 1 : -1};--grow:0">${crop(id).art}</g></g>`;
    }).join("")).join("");
    $("#plants").getBoundingClientRect(); // lets the seedlings start at nothing and grow
  }
  function clearBeds() {
    $("#work").innerHTML = "";
    $$(".bed", game).forEach(b => b.classList.remove("watered"));
  }
  function startPlanting() {
    state.planting = { now: 0, busy: false, steps: lessonSteps() };
    clearBeds();
    drawPlants();
    showPanel("planting");
    $("#skip-lesson").hidden = false;
    $("#start-year").hidden = true;
    ask();
    $("#planting-title").focus({ preventScroll: true });
  }
  const toolName = (use, s) => use === "crop" ? PLANTING[s.id || state.basket[0]].start.toLowerCase() : { water: "water", manure: "manure", jembe: "jembe", grass: "dry grass" }[use];
  function say(what, why) {
    $("#say").innerHTML = `<p class="what">${what}</p>${why ? `<p><b>Why?</b> ${why}</p>` : ""}`;
  }
  function ask(before = "") {
    const p = state.planting, s = p.steps[p.now], id = s.id || state.basket[0];
    const manure = state.bought.find(b => b !== "water") || "cow";
    $("#steps").innerHTML = p.steps.map((_, i) => `<li class="${i < p.now ? "done" : i === p.now ? "now" : ""}"${i === p.now ? ' aria-current="step"' : ""}>${i + 1}</li>`).join("");
    $("#planting-title").textContent = `Step ${p.now + 1}: ${s.title}`;
    say(`${before} ${s.what}`.trim(), s.why);
    const tray = [["water", "Water", tool("water").art], ["manure", "Manure", tool(manure).art], ["jembe", "Jembe", JEMBE], ["crop", PLANTING[id].start, crop(id).art], ["grass", "Dry grass", GRASS]];
    const held = document.activeElement?.dataset?.use; // keep the keyboard where it was
    $("#tray").innerHTML = tray.map(([use, name, art]) => `<button type="button" data-use="${use}" class="${use === s.use ? "wanted point" : ""}"><svg viewBox="0 0 100 100" aria-hidden="true">${art}</svg><b>${name}</b></button>`).join("");
    if (held) $(`[data-use="${held}"]`).focus({ preventScroll: true });
    $("#here").innerHTML = s.beds.map(bed => { const [x, y] = spot(bed, .5, 0); return `<g transform="translate(${x.toFixed()} ${(y - 8).toFixed()})"><path d="M0 0-24-28H-10V-58H10V-28H24Z" fill="#ffc933" stroke="#3b1020" stroke-width="5" stroke-linejoin="round"/></g>`; }).join("");
    $("#here").classList.add("on");
    countMoney();
  }
  // Water and manure come from what the player bought, then from the purse, then from a kind neighbour
  function spend(uses) {
    const k = cost(uses);
    if (k.own) { state.bought.splice(state.bought.indexOf(k.own), 1); return ""; }
    if (k.ok) { state.money -= k.price; return `You bought ${uses} for ${k.price} shillings.`; }
    return `Your neighbour shared some ${uses} with you.`;
  }
  // What a step leaves behind on one bed
  function workBed(s, bed) {
    $("#work").insertAdjacentHTML("beforeend", `<g class="mark mark-${s.use}" data-on="${bed}">${work(s.use, bed, PLANTING[state.basket[bed]].dig)}</g>`);
    if (s.use === "water") $(`.bed[data-bed="${bed}"]`).classList.add("watered");
    if (s.use === "jembe") $$(`.mark[data-on="${bed}"]:not(.mark-jembe)`, game).forEach(m => m.classList.add("mixed"));
    if (s.use === "crop") $$(`.seedling[data-id="${s.id}"]`, game).forEach(g => g.style.setProperty("--grow", .3));
  }
  function planted() {
    $("#here").classList.remove("on");
    $$("#steps li").forEach(li => { li.className = "done"; li.removeAttribute("aria-current"); });
    $("#planting-title").textContent = "Your farm is planted!";
    say("Well done, farmer!", "");
    $("#say").insertAdjacentHTML("beforeend", `<p>Now a whole year of weather is coming to ${place().name}. Press Start the year, and look after your crops.</p>`);
    $("#tray").innerHTML = "";
    $("#skip-lesson").hidden = true;
    $("#start-year").hidden = false;
    countMoney();
    ShambaXP.award("first-planting", 10, $("#planting-title"));
    $("#start-year").focus({ preventScroll: true });
  }
  // A point on a bed, in screen pixels
  function onScreen(bed, f, t) {
    const [x, y] = spot(bed, f, t), m = $(".plot").getScreenCTM();
    return [x * m.a + m.e, y * m.d + m.f];
  }
  // Drops, lumps or straw fall from the tool and land all over the bed
  const FALLS = { water: ["#4fb3d9", "#7fd6e8"], manure: ["#93602f", "#6f4521", "#b98046"], jembe: ["#7a4020", "#4a2412"], crop: ["#57b85a", "#8ad06a", "#ffc933"], grass: ["#e6bb57", "#c9973a"] };
  function shower(use, bed, x, y) {
    const colors = FALLS[use];
    for (let i = 0; i < 22; i++) {
      const bit = document.createElement("i"), [tx, ty] = onScreen(bed, .06 + .88 * Math.random(), .08 + .9 * Math.random());
      bit.className = `falling fall-${use}`;
      bit.style.background = colors[i % colors.length];
      document.body.append(bit);
      bit.animate([
        { transform: `translate(${x + (Math.random() - .5) * 40}px,${y}px)`, opacity: 1 },
        { transform: `translate(${tx}px,${ty}px)`, opacity: 1, offset: .9 },
        { transform: `translate(${tx}px,${ty}px) scale(2,.4)`, opacity: 0 }
      ], { duration: 420 + Math.random() * 260, delay: i * 18, easing: "ease-in", fill: "backwards" }).finished.catch(() => {}).then(() => bit.remove());
    }
  }
  const WOBBLE = { water: ["rotate(-70deg)", "rotate(-58deg)", "rotate(-72deg)"], jembe: ["rotate(-35deg)", "rotate(35deg) translateY(16px)", "rotate(-35deg)", "rotate(35deg) translateY(16px)"] };
  async function travel(button, s, p) {
    const icon = $("svg", button), from = icon.getBoundingClientRect(), fly = icon.cloneNode(true);
    fly.setAttribute("class", "flying");
    fly.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`;
    document.body.append(fly);
    let at = "translate(0px,0px) scale(1)";
    for (const bed of s.beds) {
      const [x, y] = onScreen(bed, .5, .12), over = `translate(${x - from.left - from.width / 2}px,${y - from.top - from.height / 2}px) scale(1.7)`;
      await fly.animate([{ transform: at }, { transform: over }], { duration: at.includes("0px,0px") ? 520 : 330, easing: "ease-in-out", fill: "forwards" }).finished;
      if (state.planting !== p) break;
      shower(s.use, bed, x, y);
      setTimeout(() => { if (state.planting === p) workBed(s, bed); }, 380);
      const moves = WOBBLE[s.use] || ["rotate(-14deg)", "rotate(14deg)", "rotate(-14deg)"];
      await fly.animate([{ transform: over }, ...moves.map(m => ({ transform: `${over} ${m}` })), { transform: over }], { duration: 760, easing: "ease-in-out" }).finished;
      at = over;
      if (state.planting !== p) break;
    }
    fly.remove();
  }
  async function use(button) {
    const p = state.planting, s = p.steps[p.now], got = button.dataset.use;
    if (p.busy) return;
    if (got !== s.use) {
      shake(button);
      say(`That is the ${toolName(got, s)}. Follow the arrow and tap the ${toolName(s.use, s)}.`);
      return;
    }
    p.busy = true;
    const note = got === "water" || got === "manure" ? spend(got) : "";
    countMoney();
    if (ShambaXP.still()) s.beds.forEach(bed => workBed(s, bed));
    else {
      $$(".point", $("#tray")).forEach(b => b.classList.remove("point"));
      $("#here").classList.remove("on");
      say(s.watch);
      await travel(button, s, p);
      if (state.planting !== p) return; // the player left the farm meanwhile
      await new Promise(done => setTimeout(done, 450)); // a moment to look at the farm
      if (state.planting !== p) return;
    }
    p.busy = false;
    if (++p.now < p.steps.length) ask(note);
    else planted();
  }
  $("#tray").addEventListener("click", e => { const b = e.target.closest("button"); if (b) use(b); });
  $("#skip-lesson").addEventListener("click", () => {
    const p = state.planting;
    if (p.busy) return;
    for (; p.now < p.steps.length; p.now++) {
      const s = p.steps[p.now];
      if (s.use === "water" || s.use === "manure") spend(s.use);
      s.beds.forEach(bed => workBed(s, bed));
    }
    planted();
  });
  $("#start-year").addEventListener("click", () => startYear());

  /* ---------- Frame 4: one year of seasons ----------
     Each crop has health from 0 (died) up. A good choice adds 1 and a bad one takes 1 away.
     A crop that does not suit the place stays weak, and dies in the third season at the latest. */
  const HEALTH = { ideal: { start: 3, max: 4 }, works: { start: 2, max: 3 }, fails: { start: 1, max: 1 } };
  const CHOICE = {
    good: { tone: "ideal", verdict: "Great choice", points: 10, change: 1 },
    ok: { tone: "works", verdict: "Fair choice", points: 5, change: 0 },
    bad: { tone: "fails", verdict: "Poor choice", points: 0, change: -1 }
  };
  const SLOW = ["tea", "coffee", "macadamia"]; // these take years to give a first harvest
  const health = id => { const h = state.year.health[id]; return h > 2 ? "Strong" : ["Died", "Weak", "Steady"][h]; };
  const seasons = () => YEARS[state.place];
  const names = ids => { const s = list(ids.map(id => crop(id).name.toLowerCase())); return s.charAt(0).toUpperCase() + s.slice(1); };

  function setWeather(sky, soil) {
    if (sky) scene.dataset.sky = sky; else delete scene.dataset.sky;
    if (soil) scene.dataset.soil = soil; else delete scene.dataset.soil;
  }
  function leaveYear() {
    state.year = state.planting = null;
    setWeather();
    $("#plants").innerHTML = "";
    $("#here").classList.remove("on");
    clearBeds();
    showPanel("tools");
  }
  // Only one card shows beside the farm: "tools", "planting" or "season"
  function showPanel(name) {
    ["tools", "planting", "season"].forEach(id => { $(`#${id}`).hidden = id !== name; });
    $("[data-frame=farm] .back[data-to]").hidden = name !== "tools";
  }
  function startYear(again) {
    // saved: what the player owned when the year began, for "Try the year again"
    state.year = { now: 0, points: 0, great: 0, health: {}, saved: { money: state.money, bought: [...state.bought] } };
    state.basket.forEach(id => { state.year.health[id] = HEALTH[judge(crop(id)).fit].start; });
    if (again) drawPlants();
    clearBeds();
    showPanel("season");
    ShambaXP.setCropPoints(basketPoints());
    openSeason();
  }
  function showCrops() {
    const grow = [.45, .65, .85, 1][Math.min(state.year.now, 3)];
    $$(".seedling", game).forEach(g => { g.dataset.state = health(g.dataset.id); g.style.setProperty("--grow", grow); });
    $("#states").innerHTML = state.basket.map(id => `<li data-state="${health(id)}"><svg viewBox="0 0 100 100" aria-hidden="true">${crop(id).art}</svg><span>${crop(id).name}<b>${health(id)}</b></span></li>`).join("");
    $("#months").innerHTML = seasons().map((s, i) => `<li class="${i < state.year.now ? "done" : i === state.year.now ? "now" : ""}"${i === state.year.now ? ' aria-current="step"' : ""}>${s.short}</li>`).join("");
    countMoney();
  }
  // What a choice costs: something the player already bought, or its price in shillings
  function cost(uses) {
    if (!uses) return { ok: true, text: "Free" };
    const own = state.bought.filter(id => (id === "water") === (uses === "water"));
    const price = tool(uses === "water" ? "water" : "cow").price;
    if (own.length) return { ok: true, own: own[0], text: `Uses 1 ${uses}, you have ${own.length}` };
    return { ok: state.money >= price, price, text: state.money >= price ? `Buy ${uses} for ${price} shillings` : `Not enough shillings for ${uses}` };
  }
  function openSeason() {
    const s = seasons()[state.year.now];
    setWeather(s.sky, s.soil);
    $("#season-title").textContent = s.name;
    $("#season-body").innerHTML = `
      <p><b>${s.months}.</b> ${s.text}</p>
      <div class="choices">${s.choices.map((c, i) => { const k = cost(c.uses); return `<button type="button" data-choice="${i}"${k.ok ? "" : ' class="poor"'}><b>${c.label}</b><span>${k.text}</span></button>`; }).join("")}</div>`;
    showCrops();
    $("#season-title").focus({ preventScroll: true });
  }
  function choose(i, button) {
    const y = state.year, s = seasons()[y.now], c = s.choices[i], k = cost(c.uses), r = CHOICE[c.fit];
    if (!k.ok) { shake(button); return; }
    if (k.own) state.bought.splice(state.bought.indexOf(k.own), 1);
    else if (k.price) state.money -= k.price;
    const before = { ...y.health };
    state.basket.forEach(id => {
      const fit = judge(crop(id)).fit, h = y.health[id];
      if (h) y.health[id] = fit === "fails" && y.now >= 2 ? 0 : Math.max(0, Math.min(HEALTH[fit].max, h + r.change));
    });
    y.points += r.points;
    if (c.fit === "good") y.great++;
    const died = state.basket.filter(id => before[id] && !y.health[id]);
    const unfit = died.filter(id => judge(crop(id)).fit === "fails"), others = died.filter(id => !unfit.includes(id));
    setWeather(s.sky, c.after);
    $("#season-title").textContent = c.label;
    $("#season-body").innerHTML = `
      <p><span class="verdict ${r.tone}">${r.verdict}, ${r.points ? `+${r.points}` : "no"} points</span></p>
      <p>${c.text}</p>
      ${unfit.length ? `<p><b>${names(unfit)} died.</b> ${place().name} does not suit ${unfit.length > 1 ? "them" : "it"}.</p>` : ""}
      ${others.length ? `<p><b>${names(others)} died.</b> There were too many poor choices this year.</p>` : ""}
      <button class="go" data-next type="button">${y.now < 3 ? "Next season" : "See how your year went"}</button>`;
    showCrops();
    ShambaXP.setCropPoints(basketPoints() + y.points, $("#season-title"));
    if (c.fit === "good") {
      const b = $(".plot").getBoundingClientRect();
      ShambaXP.burst(b.left + b.width / 2, b.top + b.height * .5, ["#57b85a", "#8ad06a", "#ffc933"], 20, 150);
    }
    $("#season-title").focus({ preventScroll: true });
  }
  function endYear() {
    const alive = state.basket.filter(id => state.year.health[id]), died = state.basket.filter(id => !state.year.health[id]);
    const slow = alive.filter(id => SLOW.includes(id)), n = state.year.great;
    setWeather("after", alive.length ? "rich" : "dry");
    $("#season-title").textContent = `Your year in ${place().name}`;
    $("#season-body").innerHTML = `
      <p>You made <b>${n} great ${n === 1 ? "choice" : "choices"}</b> out of 4. ${!died.length ? "All your crops are still growing!" : alive.length ? `${names(alive)} made it through the year, but ${names(died).toLowerCase()} did not.` : "None of your crops made it through the year."}</p>
      ${slow.length ? `<p>${names(slow)} will need a few more years before the first harvest.</p>` : ""}
      <div class="ending"><button class="go" id="home" type="button">Back to home</button><button class="back" id="again" type="button">Try the year again</button></div>`;
    showCrops();
    congratulate();
  }

  /* ---------- The end ---------- */
  function congratulate() {
    const bits = Array.from({ length: 34 }, (_, i) => `<i style="left:${(i * 61.8) % 100}%;--c:${["#ffc933", "#57b85a", "#e0347f", "#2f8fb0", "#ff8a1f"][i % 5]};animation-delay:${-(i * .37 % 3).toFixed(2)}s"></i>`).join("");
    story.innerHTML = `
      <div class="party" aria-hidden="true">${bits}</div>
      <div class="story-text begin">
        <div class="seeds" aria-hidden="true">${state.basket.map(id => `<svg viewBox="0 0 100 100">${crop(id).art}</svg>`).join("")}</div>
        <h2 id="story-title" tabindex="-1">Congratulations!</h2>
        <p>You completed a whole year in ${place().name} with <b>${ShambaXP.xp} points</b>.</p>
        <div class="party-row"><button class="go" data-page="home" type="button">Back to home</button><button class="back" data-page="end" type="button">See my farm</button></div>
      </div>`;
    if (!story.open) story.showModal();
    $("#story-title").focus();
  }
  // The next player, or the next try, starts from the beginning
  function goHome() {
    if (story.open) story.close();
    leaveYear();
    Object.assign(state, { place: null, awarded: false, money: 0, basket: [], basketPlace: null, told: [], bought: [] });
    ShambaXP.setCropPoints(0);
    go("start");
  }
  $("#plant").addEventListener("click", startPlanting);
  $("#season-body").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.choice) choose(+b.dataset.choice, b);
    else if ("next" in b.dataset) { if (++state.year.now < 4) openSeason(); else endYear(); }
    else if (b.id === "again") {
      state.money = state.year.saved.money;
      state.bought = [...state.year.saved.bought];
      startYear(true);
    } else if (b.id === "home") goHome();
  });
}
