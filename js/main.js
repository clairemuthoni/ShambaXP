{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;
  const still = () => paused || reduced.matches;
  let seed = 7;
  const rnd = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);
  const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  /* ---------- Particles ---------- */
  function burst(x, y, colors, n = 14, spread = 130) {
    if (still()) return;
    for (let i = 0; i < n; i++) {
      const b = document.createElement("i"), size = 7 + Math.random() * 12;
      b.className = "bit";
      b.style.cssText = `width:${size}px;height:${size * 1.25}px;background:${colors[i % colors.length]};border-radius:50% 50% 45% 45%`;
      document.body.append(b);
      const dx = (Math.random() - .5) * 2 * spread, up = spread * (.5 + Math.random());
      b.animate([
        { transform: `translate(${x}px,${y}px)` },
        { transform: `translate(${x + dx * .6}px,${y - up}px) rotate(200deg)`, easing: "ease-in", offset: .4 },
        { transform: `translate(${x + dx}px,${y + spread * 1.6}px) rotate(520deg)`, opacity: 0 }
      ], { duration: 900 + Math.random() * 600, easing: "ease-out" }).onfinish = () => b.remove();
    }
  }

  /* ---------- Points ----------
     Two parts add up to one total: rewards given once (award), and points for the crops in the basket. */
  const GROWTH = [0, 20, 50, 100]; // the little plant grows at these totals
  const earned = new Set();
  let rewards = 0, cropPoints = 0, xp = 0, level = 0, showered = false;
  function award(id, points = 10, el = null) {
    if (earned.has(id)) return false;
    earned.add(id);
    rewards += points;
    refresh(el);
    return true;
  }
  function setCropPoints(points, el = null) {
    cropPoints = points;
    refresh(el);
  }
  function refresh(el) {
    const change = rewards + cropPoints - xp;
    if (!change) return;
    xp += change;
    $("#xp").textContent = xp;
    $("#bar").style.transform = `scaleX(${clamp(xp / 100)})`;
    if (el && !still()) {
      const [x, y] = center(el), g = document.createElement("b");
      g.className = "gain";
      g.textContent = `${change > 0 ? "+" : "−"}${Math.abs(change)} points`;
      g.style.left = `${clamp(x - 70, 10, innerWidth - 170)}px`;
      g.style.top = `${clamp(y - 60, 90, innerHeight - 60)}px`;
      document.body.append(g);
      g.animate([
        { transform: "scale(0)" },
        { transform: "scale(1.15) translateY(-14px)", offset: .2 },
        { transform: "translateY(-30px)", opacity: 1, offset: .7 },
        { transform: "translateY(-80px)", opacity: 0 }
      ], { duration: 1500, easing: "ease-out" }).onfinish = () => g.remove();
    }
    const now = GROWTH.findLastIndex(g => xp >= g), grew = now > level;
    level = now;
    $(".hud-plant").dataset.level = now;
    if (grew) {
      const [x, y] = center($(".hud-plant"));
      burst(x, y, ["#57b85a", "#8ad06a", "#ffc933"], 16, 90);
      if (now === 3 && !showered) {
        showered = true;
        for (let i = 0; i < 8; i++) {
          setTimeout(() => burst(innerWidth * (i + .5) / 8, innerHeight * .35, ["#ffc933", "#ffe08a", "#57b85a", "#fff3d6"], 16, 220), i * 110);
        }
      }
    }
  }
  // The game uses these: ShambaXP.award("first-harvest", 10, element) and ShambaXP.setCropPoints(total, element)
  window.ShambaXP = { award, setCropPoints, burst, still, get xp() { return xp; } };

  /* ---------- Scene ---------- */
  const scene = $(".scene");
  let letter = 0;
  $$(".word span").forEach(s => {
    s.innerHTML = [...s.textContent].map(c => `<b style="--i:${letter++}">${c}</b>`).join("");
  });
  $$(".word b").forEach(b => b.addEventListener("pointerenter", () => {
    if (still()) return;
    b.animate([
      { transform: "none" },
      { transform: "scale(1.15,.75)", offset: .2 },
      { transform: "translateY(-22%) rotate(-5deg)", offset: .55 },
      { transform: "scale(1.1,.88)", offset: .85 },
      { transform: "none" }
    ], { duration: 620, easing: "ease-out" });
  }));

  const terraces = (id, d, color, n, gap) => {
    $(id).innerHTML = Array.from({ length: n }, (_, k) => `<path class="terrace" d="${d}" transform="translate(0 ${(k + 1) * gap})" stroke="var(${color})"/>`).join("");
  };
  terraces("#t1", "M-80 600C160 430 420 470 640 560S1180 640 1700 470", "--line1", 8, 27);
  terraces("#t2", "M-80 690C240 590 520 720 820 660S1380 520 1700 620", "--line2", 6, 30);

  const maize = (x, y, s) => `<g transform="translate(${x - 60 * s} ${y - 240 * s}) scale(${s})"><g class="sway" style="animation-delay:${-rnd(0, 8)}s;animation-duration:${rnd(3, 5)}s"><use href="#maize" width="120" height="240"/></g></g>`;
  $("#rows").innerHTML = Array.from({ length: 26 }, (_, k) => maize(k * 66 - 20 + rnd(-8, 8), 768 + rnd(-4, 6), rnd(.5, .62))).join("");
  $("#front").innerHTML = [20, 120, 225, 330, 440, 1160, 1270, 1375, 1480, 1580].map(x => maize(x, 872 + rnd(-8, 12), rnd(1, 1.28))).join("");
  $(".stars").innerHTML = Array.from({ length: 60 }, () => `<i style="left:${rnd(0, 100)}%;top:${rnd(0, 100)}%;scale:${rnd(.5, 1.3)};animation-delay:${-rnd(0, 4)}s"></i>`).join("");

  $("#sun").addEventListener("click", e => {
    scene.classList.toggle("night");
    award("sun", 10, e.currentTarget);
  });
  $("#hen").addEventListener("click", e => {
    const hen = e.currentTarget, [x, y] = center(hen);
    burst(x, y, ["#fff3d6", "#f2c27b"], 10, 90);
    if (!still()) {
      $("svg", hen).animate([
        { transform: "none" },
        { transform: "translateY(-110px) rotate(-18deg)", offset: .4 },
        { transform: "translateY(0) scale(1.2,.75)", offset: .85 },
        { transform: "none" }
      ], { duration: 700, easing: "ease-out" });
    }
    award("hen", 10, hen);
  });

  /* ---------- Crops ---------- */
  const tops = {
    feather: `<g fill="none" stroke="#57b85a" stroke-width="9" stroke-linecap="round"><path d="M100 116C96 70 70 44 46 34M100 116C100 70 98 40 96 12M100 116C106 70 130 48 156 36"/><path stroke-width="6" d="M78 62 58 64M66 48 50 54M98 62 82 46M97 44 112 28M122 62 142 66M136 48 154 54"/></g>`,
    broad: `<path d="M100 116C60 100 36 60 44 16 84 30 104 70 100 116Z" fill="#57b85a"/><path d="M100 116C140 100 166 64 158 22 118 34 98 72 100 116Z" fill="#3f9d4a"/><path d="M100 116C78 70 84 30 102 4 122 34 122 78 100 116Z" fill="#8ad06a"/><path d="M100 116C92 80 76 50 58 34M100 116C108 84 126 54 146 38M100 116V30" fill="none" stroke="#ff5f9e" stroke-width="5" stroke-linecap="round"/>`,
    palm: `<path d="M100 116V56" stroke="#8a5a34" stroke-width="10" stroke-linecap="round"/>${[-80, -45, -12, 22, 55, 88].map((a, k) => `<path d="M100 60C88 40 90 18 100 4 110 18 112 40 100 60Z" transform="rotate(${a} 100 60)" fill="${k % 2 ? "#3f9d4a" : "#57b85a"}"/>`).join("")}`,
    heart: `<path d="M100 116C70 96 60 80 52 60M100 116C104 90 104 70 100 44M100 116C130 100 140 84 150 66" fill="none" stroke="#3f9d4a" stroke-width="7" stroke-linecap="round"/>${[[50, 44, -24], [100, 26, 0], [152, 50, 24]].map(([x, y, r]) => `<path d="M0 26C-34 6-24-22 0-10 24-22 34 6 0 26Z" transform="translate(${x} ${y}) rotate(${r})" fill="#8ad06a"/>`).join("")}`
  };
  const nut = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0-30C20-30 20-6 12 0 22 8 20 32 0 32S-22 8-12 0C-20-6-20-30 0-30Z"/><path d="M-5-18v8M6-16v8M-6 12v9M6 12v9" stroke="#b9803f" stroke-width="4"/></g>`;
  const crops = {
    carrot: [tops.feather, `<path d="M62 116C76 100 124 100 138 116 138 190 116 250 100 292 84 250 62 190 62 116Z" fill="#ff8a1f"/><path d="M70 146h26M112 168h20M80 196h22M102 226h14" stroke="#c95a0c" stroke-width="5"/>`],
    beetroot: [tops.broad, `<path d="M100 108C148 108 164 140 158 172 152 210 112 222 102 292 92 222 48 210 42 172 36 140 52 108 100 108Z" fill="#e0347f"/><path d="M62 150c2-16 12-24 24-26" stroke="#ff9cc4" stroke-width="8"/>`],
    cassava: [tops.palm, `<path d="M96 108C60 140 40 190 30 250 56 244 92 190 106 120Z" fill="#dba766"/><path d="M104 108C140 140 160 190 172 244 144 240 108 190 94 120Z" fill="#dba766"/><path d="M84 108h32C126 170 122 240 102 294 80 240 76 170 84 108Z" fill="#f2c88f"/><path d="M90 160h18M96 210h16" stroke="#a86f35" stroke-width="5"/>`],
    "sweet potato": [tops.heart, `<path d="M98 108C120 120 168 160 150 214 138 252 112 262 96 294 88 262 46 246 48 196 50 154 84 128 98 108Z" fill="#b04fb5"/><path d="M68 186c2-16 10-26 20-34M112 220h20M86 238h14" stroke="#e39be6" stroke-width="6"/>`],
    groundnut: [tops.heart, `<path d="M100 110C96 160 70 160 60 176M100 110C104 170 130 150 142 178M100 110V220M100 150C80 210 70 210 62 236M100 150C120 200 130 210 138 240" stroke="#f2c88f" stroke-width="5"/><g fill="#f2c88f">${nut(54, 182, 14)}${nut(146, 186, -14)}${nut(64, 252, 22)}${nut(138, 254, -18)}${nut(100, 226, 4)}</g>`]
  };

  // The keyword's own letters shuffle, then settle into place from left to right
  function roll(li) {
    const el = $(".keyword", li), word = li.word ??= el.textContent;
    clearInterval(li.timer);
    if (still()) { el.textContent = word; return; }
    let t = 0;
    li.timer = setInterval(() => {
      const fixed = Math.floor(++t / 16 * word.length);
      if (fixed >= word.length) { clearInterval(li.timer); el.textContent = word; return; }
      const rest = [...word.slice(fixed)];
      for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
      }
      el.textContent = word.slice(0, fixed) + rest.join("");
    }, 50);
  }

  const cards = $$("#track li");
  cards.forEach((li, k) => {
    const name = li.dataset.crop, [leaves, root] = crops[name] || crops.carrot;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "crop";
    b.setAttribute("aria-label", `Pull up the ${name}`);
    b.innerHTML = `<svg viewBox="0 0 200 300" aria-hidden="true"><ellipse cx="100" cy="120" rx="62" ry="13" fill="#5e170d"/><g class="plant"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${root}</g>${leaves}</g></svg>`;
    li.prepend(b);
    b.addEventListener("click", () => {
      const r = b.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height * .4, ["#5e170d", "#7d2415", "#d0563a"], 16, 110);
      if (!still()) {
        $(".plant", b).animate([
          { transform: "none" },
          { transform: "translateY(8px) scale(1.08,.9)", offset: .1 },
          { transform: "translateY(-72px) rotate(5deg) scale(.96,1.06)", offset: .25 },
          { transform: "translateY(-62px) rotate(-5deg)", offset: .38 },
          { transform: "translateY(-64px) rotate(3deg)", offset: .5 },
          { transform: "translateY(-64px)", offset: .75 },
          { transform: "translateY(6px) scale(1.06,.94)", offset: .93 },
          { transform: "none" }
        ], { duration: 1900, easing: "ease-in-out" });
      }
      roll(li);
      award(`crop-${k}`, 10, b);
    });
  });

  const track = $("#track");
  function slide(dir) {
    const w = cards[0].offsetWidth, max = track.scrollWidth - track.clientWidth;
    const atEdge = dir > 0 ? track.scrollLeft >= max - 4 : track.scrollLeft <= 4;
    const left = atEdge ? (dir > 0 ? 0 : max) : track.scrollLeft + dir * w;
    track.scrollTo({ left, behavior: still() ? "auto" : "smooth" });
  }
  $(".prev").addEventListener("click", () => slide(-1));
  $(".next").addEventListener("click", () => slide(1));

  /* ---------- Highlight text ---------- */
  const read = $("#read");
  const wrapWords = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 1) { wrapWords(n); return; }
    const f = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(t => {
      if (!t.trim()) { f.append(t); return; }
      const s = document.createElement("span");
      s.className = "w";
      s.textContent = t;
      f.append(s);
    });
    n.replaceWith(f);
  });
  wrapWords(read);
  const words = $$(".w", read);
  const marks = $$("mark", read).map(el => {
    const w = $$(".w", el);
    return { el, from: words.indexOf(w[0]), n: w.length };
  });

  /* ---------- Worm ---------- */
  const worm = $("#worm"), tunnel = $(".tunnel", worm), body = $(".body", worm), band = $(".band", worm), eye = $(".eye", worm);
  const LEN = 150;
  function drawWorm(p, t) {
    const W = worm.clientWidth, head = LEN + 20 + p * (W - LEN - 50);
    const y = x => 55 + Math.sin(x / 70) * 20;
    const line = (a, b, wiggle) => {
      let d = "";
      for (let x = a; x <= b; x += 6) d += `${d ? "L" : "M"}${x.toFixed(1)} ${(y(x) + (wiggle ? Math.sin(x / 13 - t / 160) * 4 : 0)).toFixed(1)}`;
      return d;
    };
    tunnel.setAttribute("d", line(12, head + 6));
    body.setAttribute("d", line(head - LEN, head, true));
    band.setAttribute("d", line(head - 62, head - 40, true));
    eye.setAttribute("cx", head + 2);
    eye.setAttribute("cy", y(head) - 4);
  }

  /* ---------- Contact ---------- */
  $(".bubbles").innerHTML = Array.from({ length: 16 }, () => {
    const s = rnd(10, 38);
    return `<i style="left:${rnd(0, 100)}%;width:${s}px;height:${s}px;animation-duration:${rnd(9, 20)}s;animation-delay:${-rnd(0, 20)}s"></i>`;
  }).join("");
  $("#year").textContent = new Date().getFullYear();

  /* ---------- One loop for everything tied to scroll and pointer ---------- */
  const layers = $$("[data-depth]"), rootEl = $("#root"), about = $("#about");
  let px = 0, py = 0, tx = 0, ty = 0;
  addEventListener("pointermove", e => {
    tx = e.clientX / innerWidth - .5;
    ty = e.clientY / innerHeight - .5;
  }, { passive: true });

  function frame(t) {
    const vh = innerHeight, off = still();
    if (scrollY < scene.offsetHeight) {
      px += (tx - px) * .06;
      py += (ty - py) * .06;
      layers.forEach(l => {
        const d = +l.dataset.depth;
        l.style.transform = off ? "" : `translate(${(-px * d).toFixed(2)}px,${(-py * d * .3 + scrollY * (44 - d) * .006).toFixed(2)}px)`;
      });
    }
    const a = about.getBoundingClientRect();
    if (a.top < vh && a.bottom > -100) {
      const r = read.getBoundingClientRect();
      const p = reduced.matches ? 1 : clamp((vh * .78 - r.top) / (r.height + vh * .22));
      const lit = p * words.length;
      words.forEach((w, k) => w.classList.toggle("dim", k >= lit));
      marks.forEach(m => m.el.style.setProperty("--m", clamp((lit - m.from) / m.n)));
      rootEl.style.setProperty("--p", reduced.matches ? 1 : clamp((vh * .8 - a.top) / a.height));
      drawWorm(p, off ? 0 : t);
      if (p === 1 && r.top < vh) award("read", 10, worm);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- Section arrivals ---------- */
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    if (e.target !== track) { award("water", 10, $(".copy")); return; }
    award("stats", 10, track);
    cards.forEach((li, k) => setTimeout(() => {
      roll(li);
      if (still()) return;
      $(".plant", li).animate([
        { transform: "none" },
        { transform: "rotate(-7deg)" },
        { transform: "translateY(-16px) rotate(6deg)" },
        { transform: "none" }
      ], { duration: 600, easing: "ease-in-out" });
    }, k * 140));
  }), { threshold: .45 });
  seen.observe(track);
  seen.observe($(".copy"));

  /* ---------- Pause button ---------- */
  $("#motion").addEventListener("click", e => {
    paused = !paused;
    document.body.classList.toggle("still", paused);
    e.currentTarget.setAttribute("aria-pressed", paused);
  });
}
