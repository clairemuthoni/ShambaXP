/* ShambaXP: the places, the crops and their drawings. The rules are in game.js.
   To change the price, the points, or what is said about a crop, edit PRICE, FIT and CROPS below. */
{
  let seed = 11;
  const rnd = (a, b) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);
  const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const at = (x, y, s, art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;

  /* ---------- Things that grow or stand in a place (0,0 is where they touch the ground) ---------- */
  const flag = x => `<g transform="translate(${x} 176)"><g class="flag"><path d="M0 0V-92" stroke="#3b1020" stroke-width="6" stroke-linecap="round"/><path d="M2-92 48-76 2-58Z" fill="#ffc933" stroke="#3b1020" stroke-width="4" stroke-linejoin="round"/></g></g>`;
  const banana = (x, y, s) => at(x, y, s, `
    <path d="M-7 0C-4-30-4-50-3-74H4C5-50 6-30 9 0Z" fill="#a9b85a"/>
    ${[[-168, 1], [-132, .95], [-95, .85], [-52, .95], [-14, 1]].map(([r, k], i) => `<path d="M0 0C18-20 54-20 72 2 50 8 22 12 0 0Z" transform="translate(0 -74) rotate(${r}) scale(${k})" fill="${i % 2 ? "#57b85a" : "#8ad06a"}"/>`).join("")}
    <path d="M6-66c12 4 14 14 12 26M10-58c8 4 8 12 6 20" fill="none" stroke="#ffc933" stroke-width="7" stroke-linecap="round"/>`);
  const pineapple = (x, y, s) => at(x, y, s, `
    <path d="M0 0C-20-4-34-16-40-30-22-26-8-18 0-4 8-18 22-26 40-30 34-16 20-4 0 0Z" fill="#3f9d4a"/>
    <path d="M0-62C-16-66-20-80-18-88-8-84-4-78-2-74-4-86-2-96 0-102 2-96 4-86 2-74 4-78 8-84 18-88 20-80 16-66 0-62Z" fill="#57b85a"/>
    <ellipse cy="-36" rx="20" ry="29" fill="#f5a623"/>
    <path d="M-17-50 8-10M-8-61 18-24M17-50-8-10M8-61-18-24" stroke="#b96a10" stroke-width="3" stroke-linecap="round"/>`);
  const coffee = (x, y, s) => at(x, y, s, `<path d="M-34 0C-44-26-24-48-4-46 20-54 42-30 34 0Z" fill="#1f6b3c"/><g fill="#e5341f"><circle cx="-18" cy="-20" r="4.5"/><circle cx="-2" cy="-32" r="4.5"/><circle cx="14" cy="-18" r="4.5"/><circle cx="0" cy="-10" r="4.5"/></g>`);
  const acacia = (x, y, s) => at(x, y, s, `
    <path d="M0 0C0-32-6-48-28-68M-1-26C6-48 22-58 38-70" fill="none" stroke="#7a4a2a" stroke-width="8" stroke-linecap="round"/>
    <path d="M-74-66C-64-92-20-102 8-96 50-104 82-86 88-66 48-74-28-74-74-66Z" fill="#6f8f3a"/>
    <path d="M-52-82C-32-94-8-96 8-92 28-96 48-92 60-84 28-88-12-88-52-82Z" fill="#9cb85a"/>`);
  const hut = (x, y, s) => at(x, y, s, `<path d="M-31 0C-33-44 33-44 31 0Z" fill="#a8672f"/><path d="M-17-2C-17-24-11-30-1-32M17-2C17-24 11-30 1-32" fill="none" stroke="#7a4418" stroke-width="4"/><path d="M-9 0c0-20 18-20 18 0Z" fill="#3b1020"/>`);
  const house = (x, y, s) => at(x, y, s, `<path d="M-46 0V-46H46V0Z" fill="#ffe3b8"/><path d="M-60-42-34-76H34L60-42Z" fill="#b9c4c9"/><path d="M-30-72-46-46M-10-74-16-46M10-74 16-46M30-72 46-46" stroke="#8d9aa1" stroke-width="4"/><path d="M-10 0v-30h20V0Z" fill="#3b1020"/><path d="M-36-32h16v14h-16zM22-32h16v14H22z" fill="#3b1020"/>`);

  /* ---------- The three places ----------
     art: the small picture on the choosing screen. backdrop: the full scene behind the game. */
  const PLACES = [
    {
      id: "turkana", name: "Turkana", weather: "Hot, dry and sunny", flagAt: 214,
      art: `<circle class="heat" cx="308" cy="44" r="24" fill="#fff0a8"/>
        <path d="M0 152 62 92 118 128 206 74 290 132 360 104V201H0Z" fill="#d98b5f"/>
        <path d="M0 152C90 138 210 162 360 146V201H0Z" fill="#f0b765"/>
        <path d="M22 182l22-8 14 8 20-6M296 186l18-8 16 6M150 188l16-6 18 6" fill="none" stroke="#c98a3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        ${acacia(112, 172, 1)}${hut(269, 172, 1)}`,
      backdrop: `
        <path d="M-20 520 130 400 250 470 420 340 560 450 700 420 860 500 1010 390 1180 470 1330 360 1480 450 1620 400V900H-20Z" fill="#e2a070"/>
        <path d="M-20 560 160 480 340 540 520 470 640 530H1000L1160 480 1330 545 1500 470 1620 520V900H-20Z" fill="#cf8353"/>
        <path d="M380 548H1250L1300 600H320Z" fill="#35ac9f"/><path d="M460 566H640M760 580H980M1040 564H1160" stroke="#8fdccf" stroke-width="6" stroke-linecap="round"/>
        <path d="M760 552 806 512H846L896 552Z" fill="#8a5238"/>
        <path d="M-20 600C240 560 520 620 820 592S1360 580 1620 606V900H-20Z" fill="#f2c27a"/>
        <path d="M-20 664C260 616 560 680 860 648S1380 634 1620 668V900H-20Z" fill="#e8ad5c"/>
        <path d="M-20 728C300 694 640 742 960 716S1420 704 1620 730V900H-20Z" fill="var(--field)"/>
        ${acacia(250, 690, 2.1)}${acacia(1130, 640, 1.1)}${acacia(1440, 700, 1.8)}${acacia(560, 622, .6)}
        ${hut(700, 654, 1.15)}${hut(800, 664, 1.5)}${hut(900, 652, 1)}
        <path d="M60 800l44-16 30 16 40-12M420 780l36-14 30 14M620 850l44-18 34 16 40-14M980 790l40-16 34 16M1260 840l44-16 34 16 36-12" fill="none" stroke="#b97a34" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
    },
    {
      id: "kisii", name: "Kisii", weather: "Cool, green and rainy", flagAt: 196,
      art: `<path d="M0 150C50 64 130 56 196 112 246 70 312 74 360 108V201H0Z" fill="#3f9d5a"/>
        <path d="M14 152C62 88 124 80 184 130M34 160C74 112 120 106 168 146M214 128C252 96 306 98 352 126M222 148C258 118 304 120 350 144" fill="none" stroke="#7fcf8a" stroke-width="6" stroke-linecap="round"/>
        <path d="M0 160C110 146 240 170 360 156V201H0Z" fill="#2a7a3e"/>
        ${banana(64, 186, 1)}${banana(142, 190, .8)}${banana(282, 188, 1.08)}
        <g class="drops" stroke="#2f8fb0" stroke-width="5" stroke-linecap="round"><path d="M176 52l-5 14"/><path d="M200 52l-5 14"/><path d="M224 52l-5 14"/><path d="M248 52l-5 14"/></g>
        <path d="M166 46a18 18 0 0 1 8-34 28 28 0 0 1 50-6 22 22 0 0 1 34 18 12 12 0 0 1-4 22Z" fill="#fff6ee"/>`,
      backdrop: `
        <path d="M-20 470C120 350 300 350 430 440 560 320 780 310 920 420 1060 320 1280 330 1400 430 1480 380 1560 380 1620 400V900H-20Z" fill="#a5cfae"/>
        <path d="M-20 560C120 430 340 420 500 530 660 410 900 420 1040 530 1180 430 1420 430 1620 540V900H-20Z" fill="#6db37c"/>
        <path d="M-20 520C200 500 500 560 800 530S1400 520 1620 545V585C1300 560 1000 590 800 575S200 545-20 565Z" fill="#eef7ea" opacity=".55"/>
        <path d="M-20 660C160 520 420 520 620 640 820 530 1080 530 1260 640 1400 570 1520 570 1620 600V900H-20Z" fill="#3f9d5a"/>
        ${many(4, i => `<path d="M${-10 + i * 26} ${672 + i * 18}C${180 + i * 10} ${548 + i * 20} ${400 - i * 10} ${548 + i * 20} ${590 - i * 24} ${654 + i * 18}M${660 + i * 24} ${652 + i * 18}C${840 + i * 10} ${560 + i * 20} ${1060 - i * 10} ${560 + i * 20} ${1226 - i * 24} ${652 + i * 18}" fill="none" stroke="#78c985" stroke-width="10" stroke-linecap="round"/>`)}
        ${house(660, 618, .8)}${house(1330, 620, .95)}
        <path d="M-20 736C280 700 620 752 940 722S1420 712 1620 738V900H-20Z" fill="var(--field)"/>
        ${banana(90, 760, 2.5)}${banana(270, 742, 1.8)}${banana(420, 740, 1.3)}${banana(850, 732, 1.2)}${banana(970, 736, 1.5)}${banana(1200, 742, 1.4)}${banana(1480, 764, 2.5)}
        <g stroke="#4f9fb8" stroke-width="5" stroke-linecap="round">${many(30, () => { const x = rnd(0, 1600), y = rnd(20, 420); return `<path class="rain" d="M${x.toFixed()} ${y.toFixed()}l-9 30" style="animation-delay:${-rnd(0, 1.4).toFixed(2)}s"/>`; })}</g>`
    },
    {
      id: "thika", name: "Thika", weather: "Warm, with two rainy seasons", flagAt: 248,
      art: `<path d="M0 138C80 96 170 100 270 130V201H0Z" fill="#6bb04e"/>
        ${coffee(44, 140, .62)}${coffee(104, 128, .62)}${coffee(166, 128, .62)}${coffee(224, 136, .62)}
        <path d="M268 201V92C290 78 336 76 360 84V201Z" fill="#7d5a5e"/><path d="M268 130l14-8M346 120l14-6M268 162l12-4" stroke="#5d3f45" stroke-width="5" stroke-linecap="round"/>
        <path d="M288 82C302 78 324 77 338 79V201H288Z" fill="#7fd6e8"/><path class="fall" d="M300 84V200M314 84V200M327 84V200" stroke="#f2fdff" stroke-width="5" stroke-linecap="round" stroke-dasharray="18 22"/>
        <path d="M0 164C90 150 200 164 288 160V201H0Z" fill="#3d8a3f"/>
        ${pineapple(46, 190, .86)}${pineapple(118, 194, .96)}${pineapple(194, 192, .86)}`,
      backdrop: `
        <path d="M-20 500C160 420 300 440 460 400S760 360 960 420 1340 380 1620 440V900H-20Z" fill="#9dc3d6"/>
        <path d="M-20 570C220 490 480 510 720 530S1240 470 1620 520V900H-20Z" fill="#a9cf78"/>
        ${many(13, i => coffee(30 + i * 92, 592 - Math.sin(i / 12 * Math.PI) * 34, .72))}
        <path d="M-20 590C260 550 620 570 1140 590V900H-20Z" fill="#7dba55"/>
        ${many(11, i => coffee(60 + i * 100, 660 - Math.sin(i / 10 * Math.PI) * 22, 1.05))}
        <path d="M1090 780V520C1180 486 1260 500 1330 488S1520 470 1620 490V780Z" fill="#7d5a5e"/>
        <path d="M1110 560l46-22M1120 640l40-14M1530 540l50-18M1540 640l44-12" stroke="#5d3f45" stroke-width="10" stroke-linecap="round"/>
        <path d="M1180 504C1220 494 1260 498 1300 492V770H1180Z" fill="#7fd6e8"/><path d="M1356 488C1400 482 1450 478 1500 478V770H1356Z" fill="#7fd6e8"/>
        <path class="fall wide" d="M1206 506V760M1240 502V760M1274 500V760M1386 490V760M1428 486V760M1470 484V760" stroke="#f2fdff" stroke-width="11" stroke-linecap="round" stroke-dasharray="40 50"/>
        <path d="M1060 770C1160 730 1500 730 1620 764V820H1060Z" fill="#b9ecf4"/>
        <path d="M-20 716C260 690 620 730 1000 712S1420 760 1620 778V900H-20Z" fill="#b5532f"/>
        ${many(12, i => pineapple(40 + i * 90, 748 + Math.sin(i) * 4, .95))}
        <path d="M-20 752C300 734 700 768 1060 750S1480 790 1620 796V900H-20Z" fill="var(--field)"/>`
    }
  ];

  /* ---------- The crops ----------
     Same list and order in every place. why: how the crop does in each place, and the reason shown when it is picked.
     Each place has exactly three "ideal" crops. */
  const PRICE = 30; // shillings, the same for every crop
  const FIT = {
    ideal: { verdict: "Ideal", points: 30 },
    works: { verdict: "Can work", points: 20 },
    fails: { verdict: "Will fail", points: 10 }
  };
  const leaf = (x, y, r, k = 1, c = "#57b85a") => `<path d="M0 0C10-16 32-18 46-4 32 8 12 10 0 0Z" transform="translate(${x} ${y}) rotate(${r}) scale(${k})" fill="${c}"/>`;
  const CROPS = [
    { id: "tea", name: "Tea",
      why: {
        turkana: ["fails", "Tea needs steady rain and cool air. Turkana is too hot and dry, so the young leaves would scorch and the bushes would die."],
        kisii: ["ideal", "Kisii's cool highlands get rain through most of the year. That keeps tea bushes growing fresh leaves to pick again and again."],
        thika: ["fails", "Thika is warmer than tea likes, and its dry months are too long. Tea does better higher up, where it is cooler and wetter."]
      },
      art: `<path d="M50 98V46" stroke="#3f7d3a" stroke-width="6" stroke-linecap="round"/><path d="M50 54C40 36 42 18 50 4 58 18 60 36 50 54Z" fill="#a9dc72"/><path d="M50 62C26 58 12 40 10 20 34 24 48 42 50 62Z" fill="#57b85a"/><path d="M50 62C74 58 88 40 90 20 66 24 52 42 50 62Z" fill="#3f9d4a"/><path d="M50 90C30 90 18 80 12 66 32 64 46 74 50 90ZM50 90C70 90 82 80 88 66 68 64 54 74 50 90Z" fill="#2f8a3f"/>` },
    { id: "sorghum", name: "Sorghum",
      why: {
        turkana: ["ideal", "Sorghum has deep roots and can pause its growth when rain stops, then carry on when it returns. That suits Turkana's heat and drought."],
        kisii: ["works", "Sorghum will grow in Kisii, but it does not need this much rain. Damp weather can bring mould to the grain, so the harvest is smaller."],
        thika: ["works", "Sorghum grows well enough in Thika's warm weather. But there is enough rain here for crops that earn a farmer more."]
      },
      art: `<path d="M50 98V50" stroke="#6f9a3a" stroke-width="7" stroke-linecap="round"/>${leaf(50, 84, -28, 1, "#7fae45")}${leaf(50, 92, -152, 1, "#6f9a3a")}<path d="M50 2C70 12 72 42 62 60H38C28 42 30 12 50 2Z" fill="#8e2f1a"/><g fill="#d0562e">${[[50, 12], [42, 20], [58, 20], [50, 26], [38, 32], [62, 32], [46, 38], [56, 40], [40, 48], [60, 50], [50, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>` },
    { id: "pineapple", name: "Pineapple",
      why: {
        turkana: ["works", "Pineapple stores water in its leaves, so it can live with dry spells. In Turkana it still needs watering, and strong sun can burn the fruit."],
        kisii: ["works", "Pineapple can grow in Kisii, but cool, cloudy days make it slow. The fruit takes longer to ripen and is often less sweet."],
        thika: ["ideal", "Thika is known for its pineapples. Warm days, moderate rain and soil that drains well give big, sweet fruit."]
      },
      art: pineapple(50, 99, .96) },
    { id: "cowpeas", name: "Cowpeas",
      why: {
        turkana: ["ideal", "Cowpeas grow fast and need little water, so they can be ready before the soil dries out. They also add nitrogen, which feeds the soil."],
        kisii: ["fails", "Cowpeas like it hot and dry. In Kisii's cool, wet weather the roots and pods rot easily, and few beans are left to harvest."],
        thika: ["works", "Cowpeas can grow in Thika's warm months and they feed the soil. Too much rain brings pests and disease, so timing matters."]
      },
      art: `${leaf(48, 28, -150, .95)}${leaf(52, 28, -30, .95, "#3f9d4a")}${leaf(50, 30, -90, .7, "#8ad06a")}<path d="M42 30C28 50 24 70 30 92M54 30C58 50 58 70 52 94M62 30C78 46 84 64 80 86" fill="none" stroke="#7fae45" stroke-width="13" stroke-linecap="round"/><g fill="#fff0cf"><circle cx="31" cy="60" r="5"/><circle cx="28" cy="77" r="5"/><circle cx="57" cy="60" r="5"/><circle cx="55" cy="78" r="5"/><circle cx="78" cy="56" r="5"/><circle cx="81" cy="72" r="5"/></g><g fill="#3b1020"><circle cx="31" cy="60" r="2"/><circle cx="28" cy="77" r="2"/><circle cx="57" cy="60" r="2"/><circle cx="55" cy="78" r="2"/><circle cx="78" cy="56" r="2"/><circle cx="81" cy="72" r="2"/></g>` },
    { id: "bananas", name: "Bananas",
      why: {
        turkana: ["works", "Bananas are thirsty plants. In Turkana they can only grow where there is irrigation, such as near a river. Without it they dry out."],
        kisii: ["ideal", "Bananas need water all year, and Kisii's regular rain and rich soil provide it. That is why you see them on so many farms here."],
        thika: ["works", "Bananas grow in Thika, but the dry months slow them down. They need extra water or mulch to keep the soil damp."]
      },
      art: `<path d="M50 4V22" stroke="#7a5a2a" stroke-width="9" stroke-linecap="round"/><g fill="none" stroke-linecap="round" stroke-width="16"><path d="M44 24C20 34 12 60 22 84" stroke="#e9ad1f"/><path d="M56 24C80 34 88 60 78 84" stroke="#e9ad1f"/><path d="M47 26C36 44 34 68 42 92" stroke="#ffd34d"/><path d="M54 26C64 44 66 68 60 92" stroke="#ffc933"/></g><circle cx="50" cy="22" r="11" fill="#9a7430"/>` },
    { id: "coffee", name: "Coffee",
      why: {
        turkana: ["fails", "Coffee needs mild days and far more rain than Turkana gets. The heat would dry out the flowers before any cherries could form."],
        kisii: ["works", "Coffee does grow in Kisii's highlands. But with so much rain, leaf and berry diseases spread easily, so it needs more care."],
        thika: ["ideal", "Thika's two rainy seasons suit coffee well. The dry spell prepares the trees, then the rain makes them flower together."]
      },
      art: `<path d="M8 60C34 44 66 44 94 34" fill="none" stroke="#6b4a2a" stroke-width="6" stroke-linecap="round"/>${leaf(30, 50, -110, 1.05)}${leaf(60, 44, -70, 1.05, "#3f9d4a")}${leaf(84, 38, -100, .75)}<g fill="#d9291c"><circle cx="28" cy="66" r="12"/><circle cx="50" cy="62" r="12"/><circle cx="72" cy="57" r="12"/><circle cx="40" cy="84" r="12"/></g><circle cx="62" cy="80" r="12" fill="#f08a24"/><g fill="#ff8f7a"><circle cx="24" cy="62" r="3"/><circle cx="46" cy="58" r="3"/><circle cx="68" cy="53" r="3"/><circle cx="36" cy="80" r="3"/></g>` },
    { id: "millet", name: "Pearl millet",
      why: {
        turkana: ["ideal", "Pearl millet is one of the toughest grains there is. It grows in hot, sandy soil with very little rain, just like Turkana's."],
        kisii: ["fails", "Pearl millet is made for hot, dry places. In Kisii's cool, wet weather the grain goes mouldy. Finger millet is the one that suits Kisii."],
        thika: ["works", "Pearl millet can grow in Thika's warm weather, but it does not need this much rain. Birds and damp can reduce the harvest."]
      },
      art: `<path d="M30 98C30 80 28 66 26 56M52 98V50M74 98C74 80 76 68 78 60" fill="none" stroke="#7fae45" stroke-width="6" stroke-linecap="round"/>${leaf(52, 90, -20, .9, "#6f9a3a")}${leaf(50, 92, -160, .9, "#7fae45")}<g fill="none" stroke-linecap="round"><path d="M25 52V24M52 46V10M79 56V30" stroke="#b98a3a" stroke-width="19"/><path d="M25 52V24M52 46V10M79 56V30" stroke="#ecc878" stroke-width="13" stroke-dasharray="1 8"/></g>` },
    { id: "sugarcane", name: "Sugarcane",
      why: {
        turkana: ["fails", "Sugarcane drinks a huge amount of water for a year or more. Turkana's rain is far too little, so the canes would dry up."],
        kisii: ["ideal", "Sugarcane needs plenty of water over a long time. Kisii's heavy rain and deep soil let the canes grow tall and juicy."],
        thika: ["fails", "Thika does not get enough rain for sugarcane, and the dry months come before the canes are ready. They would stay thin and short."]
      },
      art: `${leaf(34, 22, -130, 1)}${leaf(50, 18, -90, .9, "#8ad06a")}${leaf(66, 22, -50, 1, "#3f9d4a")}${leaf(50, 20, -20, .9)}<path d="M30 98 36 22M50 98V18M70 98 64 22" stroke="#9a5a86" stroke-width="13" stroke-linecap="round"/><path d="M28 78l12 1M31 58l11 1M33 40l11 1M44 82h12M44 62h12M44 42h12M60 79l12-1M58 59l12-1M57 41l11-1" stroke="#ecd0a0" stroke-width="4" stroke-linecap="round"/>` },
    { id: "macadamia", name: "Macadamia",
      why: {
        turkana: ["fails", "Macadamia trees need mild weather and regular rain for years before they give nuts. Young trees would not survive Turkana's heat."],
        kisii: ["works", "Macadamia can grow in Kisii's highlands. But heavy rain can knock off the flowers and spread disease, so there are fewer nuts."],
        thika: ["ideal", "Thika's warm, mild highlands are just right for macadamia. The trees get enough rain to fill the nuts, without staying too wet."]
      },
      art: `${leaf(48, 34, -145, 1.05)}${leaf(52, 34, -35, 1.05, "#3f9d4a")}${leaf(50, 34, -90, .8, "#8ad06a")}<circle cx="30" cy="66" r="21" fill="#8a4f28"/><circle cx="24" cy="58" r="5" fill="#b87a48"/><circle cx="70" cy="68" r="23" fill="#6b3a1c"/><circle cx="70" cy="68" r="15" fill="#fff0cf"/><path d="M62 64c4-6 10-6 14-2" fill="none" stroke="#e0c592" stroke-width="3" stroke-linecap="round"/>` }
  ];

  /* ---------- The stories ----------
     Three short pages for each place, shown after "Begin now". Where the facts come from is listed in PLAN.md. */
  const cropAt = (id, x, y, s) => at(x, y, s, CROPS.find(c => c.id === id).art); // x,y is the top left corner
  const goat = (x, y, s, c = "#fff3d6") => at(x, y, s, `<path d="M-22-2V-24M-12-2V-22M12-2V-22M21-2V-24" stroke="#3b1020" stroke-width="5" stroke-linecap="round"/><path d="M-30-40C-20-50 14-50 24-42L34-60 50-54 48-44 38-42C34-26 26-18 14-18H-18C-30-18-34-30-30-40Z" fill="${c}"/><path d="M-29-40-38-48" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M36-58C34-70 28-74 22-74M41-58C42-70 38-76 32-78" fill="none" stroke="#7a5a2a" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="-52" r="2.2" fill="#3b1020"/>`);
  const sisal = (x, y, s) => at(x, y, s, [-75, -50, -25, 0, 25, 50, 75].map((r, i) => `<path d="M-5 0 0-52 5 0Z" transform="rotate(${r})" fill="${i % 2 ? "#6fae8a" : "#4d8f70"}"/>`).join(""));
  const tin = (x, y, s) => at(x, y, s, `<path d="M-24-58V0C-24 10 24 10 24 0V-58Z" fill="#ffc933"/><path d="M-24-58V-48C-24-38 24-38 24-48V-58ZM-24-8V0C-24 10 24 10 24 0V-8C24 2-24 2-24-8Z" fill="#b9c4c9"/><ellipse cy="-58" rx="24" ry="8" fill="#e3eaed"/>${at(0, -10, .34, pineapple(0, 0, 1))}`);
  const ground = (far, near) => `<path d="M0 108C90 70 190 92 360 74V201H0Z" fill="${far}"/><path d="M0 146C110 130 240 156 360 140V201H0Z" fill="${near}"/>`;
  const STORIES = {
    turkana: [
      { title: "Welcome to Turkana", text: "Turkana is in the north-west of Kenya, beside a huge lake that shares its name. The days are hot, the land is dry, and rain is precious." },
      { title: "The first herders", text: "About 5,000 years ago, some of the first livestock herders in East Africa lived around this lake. Many families in Turkana still live by their animals.",
        art: `${ground("#d98b5f", "#f0b765")}${acacia(70, 160, .95)}${hut(318, 158, .9)}${goat(150, 178, .8, "#8a4f28")}${goat(214, 190, .95)}${goat(280, 184, .7, "#3b1020")}` },
      { title: "Farms by the river", text: "Farmers here follow the water. Sorghum has long been grown beside the Turkwel and Kerio rivers, and today canals carry river water to more fields.",
        art: `${ground("#d98b5f", "#f0b765")}<path d="M232 90C196 116 270 132 214 160 190 174 180 186 176 201H300C300 176 318 156 300 136 286 120 270 108 262 90Z" fill="#35ac9f"/><path d="M240 120h20M236 150h30M214 182h44" stroke="#8fdccf" stroke-width="4" stroke-linecap="round"/>${cropAt("sorghum", 10, 108, .84)}${cropAt("sorghum", 62, 96, .84)}${cropAt("sorghum", 114, 110, .84)}` }
    ],
    kisii: [
      { title: "Welcome to Kisii", text: "Kisii is in the green highlands of south-west Kenya. Regular rain and rich volcanic soil make it one of the country's busiest farming areas." },
      { title: "The grain of the Gusii", text: "Long ago, the Gusii people's main food was finger millet. They grew it with sorghum, beans and sweet potatoes, until maize took over about 100 years ago.",
        art: `${ground("#3f9d5a", "#2a7a3e")}${hut(284, 160, 1.5)}${[34, 78, 122, 166, 210].map((x, i) => at(x, 196 - i % 2 * 8, 1, '<path d="M0 0V-58" stroke="#8ad06a" stroke-width="5" stroke-linecap="round"/><path d="M0-56C-16-62-20-78-14-88M0-56C-8-70-8-84-2-94M0-56C8-70 10-82 8-92M0-56C16-62 22-74 20-84" fill="none" stroke="#b5532f" stroke-width="7" stroke-linecap="round"/>')).join("")}` },
      { title: "Coffee, tea and bananas", text: "In the 1930s, Kisii was one of the first places in Kenya where African farmers could grow coffee. Today its hills are known for bananas and tea.",
        art: `${ground("#3f9d5a", "#2a7a3e")}${banana(64, 188, 1.15)}${coffee(176, 188, 1.1)}${banana(296, 190, 1.25)}` }
    ],
    thika: [
      { title: "Welcome to Thika", text: "Thika is in central Kenya, not far from Nairobi. It sits close to the Chania and Thika rivers, which tumble over waterfalls on their way down." },
      { title: "The big estates", text: "In the early 1900s, settlers took up large farms here and grew coffee and sisal. Sisal leaves are full of strong fibre, which is made into rope.",
        art: `${ground("#8fc268", "#b5532f")}${[40, 112, 184].map(x => coffee(x, 134, .7)).join("")}${house(296, 136, .8)}${[40, 118, 196, 274, 340].map((x, i) => sisal(x, 190 - i % 2 * 6, .95)).join("")}` },
      { title: "The pineapple town", text: "In the 1920s, people saw that this land suited pineapples. A cannery opened in the late 1940s, and Thika's fruit began to travel the world.",
        art: `${ground("#8fc268", "#b5532f")}${pineapple(52, 188, 1.15)}${pineapple(118, 192, 1.3)}${tin(214, 184, 1.15)}${tin(296, 178, 1.35)}` }
    ]
  };
  PLACES.forEach(p => { p.story = STORIES[p.id]; p.story[0].art = p.art; });

  /* ---------- The tools ----------
     price is in shillings. tip is said when the player buys one. */
  const heap = (c = "#6b3a1c", d = "#522a12") => `<path d="M4 94C10 72 28 60 50 60S90 72 96 94Z" fill="${c}"/><path d="M24 84l8-4M44 74l9 2M66 82l9-3M46 89l8-2" stroke="${d}" stroke-width="5" stroke-linecap="round"/>`;
  const eyes = (y, a = 41, b = 59) => `<circle cx="${a}" cy="${y}" r="3.2" fill="#3b1020"/><circle cx="${b}" cy="${y}" r="3.2" fill="#3b1020"/>`;
  const TOOLS = [
    { id: "water", name: "Water", price: 10, tip: "Water your crops early or late in the day, so the sun dries up less of it.",
      art: `<path d="M20 34 34 18H74C82 18 86 24 86 32V84C86 92 82 96 74 96H28C20 96 16 92 16 84V44Z" fill="#ffc933"/><path d="M44 18V8H70V18M30 22 20 12" fill="none" stroke="#b97f00" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M51 42C62 56 67 63 67 71A16 16 0 0 1 35 71C35 63 40 56 51 42Z" fill="#2f8fb0"/>` },
    { id: "cow", name: "Cow manure", price: 20, tip: "This is the most common manure on Kenyan farms. Let it rot before you use it.",
      art: `${heap()}<path d="M28 16C18 12 18 4 22 0M72 16C82 12 82 4 78 0" fill="none" stroke="#b9a58a" stroke-width="6" stroke-linecap="round"/><path d="M30 22 10 26 28 36ZM70 22 90 26 72 36Z" fill="#8a4f28"/><path d="M28 14H72L66 50C64 62 36 62 34 50Z" fill="#fff3d6"/><path d="M28 14H48L40 40 32 40Z" fill="#8a4f28"/><ellipse cx="50" cy="52" rx="17" ry="11" fill="#f0a0a0"/><circle cx="44" cy="52" r="2.6" fill="#3b1020"/><circle cx="56" cy="52" r="2.6" fill="#3b1020"/>${eyes(30, 39, 61)}` },
    { id: "goat", name: "Goat manure", price: 20, tip: "Goat droppings are small and dry, so they are easy to carry and spread.",
      art: `${heap("#5a3420", "#3f2212")}<path d="M42 16C40 4 32 0 24 2M58 16C60 4 68 0 76 2" fill="none" stroke="#7a5a2a" stroke-width="7" stroke-linecap="round"/><path d="M34 22 12 34 34 36ZM66 22 88 34 66 36Z" fill="#d9b98a"/><path d="M33 14H67L60 52C58 60 42 60 40 52Z" fill="#f2dfb8"/><path d="M45 58 50 74 55 58Z" fill="#fff6ee"/><path d="M46 50 50 53 54 50" fill="none" stroke="#3b1020" stroke-width="3" stroke-linecap="round"/>${eyes(30)}` },
    { id: "chicken", name: "Chicken manure", price: 20, tip: "Chicken manure is strong and rich in nitrogen, so a little goes a long way.",
      art: `${heap("#8a6a48", "#6b4f33")}<path d="M38 16C32 4 42 2 45 8 46-2 56-2 56 8 62 2 70 6 63 16Z" fill="#e5341f"/><path d="M30 66C26 30 34 12 50 12S74 30 70 66Z" fill="#fff6ee"/><path d="M42 36H58L50 48Z" fill="#f08c1e"/><path d="M46 48C42 58 50 62 50 54 50 62 58 58 54 48Z" fill="#e5341f"/>${eyes(28)}` },
    { id: "compost", name: "Compost", price: 20, tip: "Compost is made from rotted leaves, food scraps and manure. It helps the soil hold water.",
      art: `<path d="M4 94C8 60 26 40 50 40S92 60 96 94Z" fill="#4a2a1a"/>${leaf(22, 78, -20, .7)}${leaf(54, 62, 10, .7, "#8ad06a")}${leaf(56, 88, -14, .6, "#d98a1e")}<path d="M50 42V22" stroke="#3f9d4a" stroke-width="6" stroke-linecap="round"/>${leaf(50, 26, -40, .8)}${leaf(50, 26, -140, .8, "#8ad06a")}` },
    { id: "tithonia", name: "Tithonia leaves", price: 20, tip: "Tithonia is a wild sunflower. Farmers in western Kenya cut the leaves and dig them into the soil.",
      art: `<path d="M50 96V44" stroke="#3f7d3a" stroke-width="6" stroke-linecap="round"/>${leaf(50, 88, -24, 1.02)}${leaf(50, 88, -156, 1.02, "#3f9d4a")}${leaf(50, 70, -14, .8, "#3f9d4a")}${leaf(50, 70, -166, .8)}<g fill="#ffb91f">${many(10, i => `<ellipse cx="50" cy="12" rx="7" ry="13" transform="rotate(${i * 36} 50 30)"/>`)}</g><circle cx="50" cy="30" r="10" fill="#d0661a"/>` }
  ];

  /* ---------- The empty farm ----------
     Three beds of turned soil with nothing planted yet. Colours come from the place, in game.css. */
  // A point in a bed: f goes across the bed and t from the fence (0) to the front (1)
  const spot = (bed, f, t) => { const k = (bed + .04 + .92 * f) / 3; return [(170 + 660 * k) * (1 - t) + (8 + 984 * k) * t, 84 + 270 * t]; };
  const crack = (bed, f, t, s) => { const [x, y] = spot(bed, f, t); return `<path d="M0 0 22 12 16 30 40 44M22 12 46 4 60 14M16 30-6 40-14 58M40 44 66 40" transform="translate(${(x - 26 * s).toFixed()} ${(y - 28 * s).toFixed()}) scale(${s})"/>`; };
  const puddle = (bed, f, t, s) => { const [x, y] = spot(bed, f, t); return `<ellipse cx="${x.toFixed()}" cy="${y.toFixed()}" rx="${46 * s}" ry="${12 * s}"/>`; };
  const plot = (() => {
    const line = (f, from = 0, to = 1) => { const x = t => (170 + 660 * f) * (1 - t) + (8 + 984 * f) * t, y = t => 84 + 270 * t; return `M${x(from).toFixed()} ${y(from).toFixed()}L${x(to).toFixed()} ${y(to).toFixed()}`; };
    const bed = i => { const a = (i + .04) / 3, b = (i + .96) / 3; return `<g class="bed" data-bed="${i}"><path d="${line(a)}${line(b, 1, 0).replace("M", "L")}Z" class="earth"/><path d="${[.2, .4, .6, .8].map(k => line(a + (b - a) * k, .04, .96)).join("")}" stroke="var(--bed-dark)" stroke-width="9" stroke-linecap="round"/><path d="${[.1, .3, .5, .7, .9].map(k => line(a + (b - a) * k, .06, .94)).join("")}" stroke="var(--bed-light)" stroke-width="4" stroke-linecap="round" stroke-dasharray="34 22"/></g>`; };
    return `<path d="M150 72H850L1000 368H0Z" fill="var(--bed-dark)"/>
      <path d="M130 34H870M130 58H870" stroke="#a8703a" stroke-width="7" stroke-linecap="round"/>${many(9, i => `<path d="M${140 + i * 90} 76V${i % 2 ? 18 : 12}" stroke="#7a4a2a" stroke-width="12" stroke-linecap="round"/>`)}
      ${many(3, bed)}
      <g class="cracks" fill="none" stroke="#3b1c0c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${many(3, i => crack(i, .3, .2, .7) + crack(i, .72, .42, .9) + crack(i, .28, .62, 1.1) + crack(i, .7, .84, 1.2))}</g>
      <g class="puddles" fill="#7fb9c9">${many(3, i => puddle(i, .5, .16, .7) + puddle(i, .3, .58, 1) + puddle(i, .74, .78, 1.15))}</g>
      <g transform="translate(905 300) rotate(14)"><path d="M0 0V-190" stroke="#a8703a" stroke-width="11" stroke-linecap="round"/><path d="M-6-190H12L-48-160Z" fill="#8d9aa1"/></g>
      <g id="work"></g>
      <g id="plants"></g>
      <g id="here"></g>`;
  })();

  /* ---------- The year ----------
     Four seasons for each place. sky: how the scene looks (drought, sun, storm, rain, wind or mist).
     soil: dry, damp or wet. Each season has three choices: one good, one ok, one bad.
     uses: "water" or "manure" when the choice needs one. after: how the soil looks once it is done. */
  const YEARS = {
    turkana: [
      { months: "January and February", short: "Jan-Feb", name: "The burning sun", sky: "drought", soil: "dry",
        text: "The sun is fierce and no rain falls. The soil is drying out and cracking. What will you do?",
        choices: [
          { label: "Wait for the rain", fit: "bad", after: "dry", text: "No rain came. The cracks grew wider and the roots found nothing to drink." },
          { label: "Water early in the morning", uses: "water", fit: "good", after: "damp", text: "The air was still cool, so the water sank down to the roots before the sun could take it." },
          { label: "Water at midday", uses: "water", fit: "ok", after: "dry", text: "It helped a little, but the hot sun dried up much of the water before it reached the roots." }
        ] },
      { months: "March to May", short: "Mar-May", name: "The long rains", sky: "storm", soil: "wet",
        text: "Rain at last! But it comes in sudden storms, and the water rushes away over the hard ground.",
        choices: [
          { label: "Dig half-moon banks to catch the rain", fit: "good", after: "damp", text: "The curved banks held the water so it could soak in. Farmers in Turkana really do this." },
          { label: "Spread manure before the storm", uses: "manure", fit: "ok", after: "wet", text: "Some of it fed the soil, but the storm washed a lot of it away." },
          { label: "Let the water run past", fit: "bad", after: "dry", text: "The water was gone in a day, and it took some of your good soil with it." }
        ] },
      { months: "June to September", short: "Jun-Sep", name: "The dry winds", sky: "wind", soil: "dry",
        text: "The rain has stopped. Hot, dusty wind blows across the farm and pulls water out of the soil.",
        choices: [
          { label: "Give the crops extra water", uses: "water", fit: "ok", after: "dry", text: "The plants had a drink, but the wind soon dried out the bare soil again." },
          { label: "Clear the ground until it is bare", fit: "bad", after: "dry", text: "With nothing to hold it, the top layer of soil blew away in the wind." },
          { label: "Cover the soil with dry grass", fit: "good", after: "damp", text: "This is called mulching. The grass shaded the soil, so it stayed damp for longer." }
        ] },
      { months: "October to December", short: "Oct-Dec", name: "The short rains", sky: "rain", soil: "damp",
        text: "A few showers fall, but nobody knows how long they will last. The soil is damp for now.",
        choices: [
          { label: "Let the goats graze on the farm", fit: "bad", after: "damp", text: "The goats had a lovely lunch. Sadly, it was your crops!" },
          { label: "Rest and let it rain", fit: "ok", after: "damp", text: "The showers helped, but the hungry soil had little food to give your plants." },
          { label: "Dig manure into the damp soil", uses: "manure", fit: "good", after: "rich", text: "The damp soil took in the manure. It feeds the plants and helps the soil hold water." }
        ] }
    ],
    kisii: [
      { months: "January and February", short: "Jan-Feb", name: "The drier days", sky: "sun", soil: "dry",
        text: "The rain slows down and the days are bright. The top of the soil is starting to dry.",
        choices: [
          { label: "Cover the soil with old leaves", fit: "good", after: "damp", text: "The leaves kept the soil cool and damp. As they rot, they feed it too." },
          { label: "Burn the old leaves", fit: "bad", after: "dry", text: "The fire left the soil bare, and all that food for the soil went up in smoke." },
          { label: "Water the crops", uses: "water", fit: "ok", after: "damp", text: "That helped, but the bare soil dried again quickly. Covering it would have lasted longer." }
        ] },
      { months: "March to June", short: "Mar-Jun", name: "The long rains", sky: "storm", soil: "wet",
        text: "Heavy rain pours down Kisii's steep hills. It is trying to carry your soil away with it.",
        choices: [
          { label: "Dig channels straight down the hill", fit: "bad", after: "wet", text: "The water raced down the channels and carried your best soil to the river." },
          { label: "Spread manure in the rain", uses: "manure", fit: "ok", after: "wet", text: "The soil took in a little, but the heavy rain washed the rest down the hill." },
          { label: "Plant strips of grass across the slope", fit: "good", after: "damp", text: "The grass slowed the water down and held on to the soil." }
        ] },
      { months: "July and August", short: "Jul-Aug", name: "The cool, misty days", sky: "mist", soil: "damp",
        text: "It is cool and cloudy, and the leaves stay wet. Spots of disease are showing on some plants.",
        choices: [
          { label: "Give the crops more water", uses: "water", fit: "bad", after: "wet", text: "The plants were already wet. The extra water helped the disease to spread." },
          { label: "Pick off the sick leaves", fit: "good", after: "damp", text: "With the sick leaves gone and more air between the plants, the disease stopped spreading." },
          { label: "Wait for the sun to come back", fit: "ok", after: "damp", text: "The sun did come back and dried the leaves, but the disease had already spread a little." }
        ] },
      { months: "September to December", short: "Sep-Dec", name: "The short rains", sky: "rain", soil: "damp",
        text: "Soft rain is back. Your crops have been eating from this soil all year, and it is getting hungry.",
        choices: [
          { label: "Leave the soil as it is", fit: "ok", after: "damp", text: "The rain kept the plants growing, but slowly. The soil had little food left." },
          { label: "Dig manure into the soil", uses: "manure", fit: "good", after: "rich", text: "The manure put back the food your crops had used, and they grew strong again." },
          { label: "Squeeze more plants into every gap", fit: "bad", after: "dry", text: "Too many plants had to share the same food and light, so none of them got enough." }
        ] }
    ],
    thika: [
      { months: "January and February", short: "Jan-Feb", name: "The hot, dry days", sky: "sun", soil: "dry",
        text: "The short rains are over. The sun is strong and the red soil is turning to dust.",
        choices: [
          { label: "Water in the middle of the day", uses: "water", fit: "ok", after: "dry", text: "The plants got some, but the sun dried up much of the water first." },
          { label: "Water in the evening, then cover the soil", uses: "water", fit: "good", after: "damp", text: "The water had all night to sink in, and the cover kept it there the next day." },
          { label: "Wait for the long rains", fit: "bad", after: "dry", text: "The rain was still weeks away. The leaves curled up and the plants stopped growing." }
        ] },
      { months: "March to May", short: "Mar-May", name: "The long rains", sky: "storm", soil: "wet",
        text: "It rains on most days. Everything is growing fast, and that includes the weeds!",
        choices: [
          { label: "Pull out the weeds", fit: "good", after: "damp", text: "Now the water, light and food go to your crops and not to the weeds." },
          { label: "Leave the weeds alone", fit: "bad", after: "wet", text: "The weeds grew over your crops and took their light, water and food." },
          { label: "Add manure, but leave the weeds", uses: "manure", fit: "ok", after: "wet", text: "Your crops got some of the food, but the weeds enjoyed it just as much." }
        ] },
      { months: "June to September", short: "Jun-Sep", name: "The cool, grey days", sky: "mist", soil: "damp",
        text: "The sky is grey and it is cool. Little rain falls, but the soil dries out slowly.",
        choices: [
          { label: "Water a lot every day", uses: "water", fit: "ok", after: "wet", text: "The plants had enough, but the soil stayed too wet and you used more water than you needed." },
          { label: "Forget the farm until it rains", fit: "bad", after: "dry", text: "The soil dried out slowly, and nobody noticed until the plants were weak." },
          { label: "Feel the soil, and water only if it is dry", uses: "water", fit: "good", after: "damp", text: "Checking first gave the plants just what they needed, and no water was wasted." }
        ] },
      { months: "October to December", short: "Oct-Dec", name: "The short rains", sky: "rain", soil: "damp",
        text: "Warm rain is falling again and the plants are ready to grow. How will you help them?",
        choices: [
          { label: "Pile fresh manure against the stems", uses: "manure", fit: "bad", after: "damp", text: "Fresh manure is too strong. It burned the stems. It should rot first, and stay off the plant." },
          { label: "Dig in a little old manure around each plant", uses: "manure", fit: "good", after: "rich", text: "The rain carried the food down to the roots, and the plants put on new leaves." },
          { label: "Let the rain do the work", fit: "ok", after: "damp", text: "The rain helped, but the soil had little food left to give." }
        ] }
    ]
  };

  /* ---------- The planting lesson ----------
     STEPS are done on the whole farm. PLANTING is one step for each crop the player bought.
     what: what the player does. why: why it matters. watch: said while it happens on the farm. */
  const STEPS = {
    water: { title: "Water the farm", what: "Tap the water.", why: "Dry soil is hard. Water makes it soft, so it is easy to dig and the roots can spread.", watch: "Look! The water is soaking into your farm." },
    manure: { title: "Spread the manure", what: "Tap the manure.", why: "Manure is food for the soil. It helps your plants grow big and strong.", watch: "Look! The manure is filling your beds." },
    jembe: { title: "Dig the soil", what: "Tap the jembe.", why: "Digging mixes the manure into the soil and makes a place for each crop to grow.", watch: "Look! The jembe is getting the beds ready." },
    grass: { title: "Cover the soil", what: "Tap the dry grass.", why: "The grass shades the soil, so the sun cannot dry it out. It also stops weeds.", watch: "Look! The grass is covering your beds." }
  };
  // start: what goes into the ground. dig: "rows" or "holes"
  const PLANTING = {
    sorghum: { start: "Seeds", dig: "rows", how: "They go in shallow rows.", why: "The seeds are small. If they are too deep, they cannot push up to the light." },
    millet: { start: "Seeds", dig: "rows", how: "They go just under the soil.", why: "Millet seeds are tiny, so they are not strong enough to push up from deep down." },
    cowpeas: { start: "Seeds", dig: "holes", how: "Two seeds go in each hole.", why: "If one seed does not grow, the other one still can." },
    tea: { start: "Seedlings", dig: "holes", how: "Each one gets its own deep hole.", why: "Young tea has a long root, and it needs to hang straight down." },
    bananas: { start: "Suckers", dig: "holes", how: "They go in big holes, about 60 cm deep.", why: "A sucker is a young shoot from a grown banana plant. Its roots need lots of room." },
    coffee: { start: "Seedlings", dig: "holes", how: "They go in big holes, about 60 cm deep.", why: "A coffee tree lives for many years, so it needs a good start." },
    pineapple: { start: "Suckers", dig: "holes", how: "They stand upright in small holes.", why: "New leaves grow from the middle of the plant, so no soil must fall in there." },
    sugarcane: { start: "Cuttings", dig: "rows", how: "They lie flat in rows, about 15 to 20 cm deep.", why: "New shoots grow from the buds along each piece of cane." },
    macadamia: { start: "Seedlings", dig: "holes", how: "They go in wide holes, far apart.", why: "Macadamia grows into a big tree, so it needs plenty of space." }
  };
  // The tools used for planting that are never bought
  const JEMBE = `<path d="M24 92 66 18" stroke="#a8703a" stroke-width="9" stroke-linecap="round"/><path d="M54 20 74 10 90 52C78 52 68 46 62 36Z" fill="#8d9aa1"/><path d="M54 20 74 10 78 20 58 30Z" fill="#6f7c83"/>`;
  const GRASS = `<path d="M50 88C40 60 22 40 8 34M50 88C46 54 36 26 26 14M50 88C50 50 50 24 50 8M50 88C54 54 64 26 74 14M50 88C60 60 78 40 92 34" fill="none" stroke="#e0b04a" stroke-width="7" stroke-linecap="round"/><path d="M50 90C42 66 32 48 18 42M50 90C58 66 68 48 82 42" fill="none" stroke="#c48f2c" stroke-width="5" stroke-linecap="round"/><path d="M38 76H62" stroke="#8a5a1c" stroke-width="9" stroke-linecap="round"/>`;
  // Kuku, the hen who guides the player. Her picture is the top of the chicken manure drawing.
  const KUKU = `<svg viewBox="24 -4 52 66" aria-hidden="true">${TOOLS.find(t => t.id === "chicken").art}</svg>`;

  // What each step leaves on a bed, at the four places where the crop grows
  const SPOTS = [[.27, .3, .74], [.73, .3, .74], [.27, .93, 1.04], [.73, .93, 1.04]]; // across, down, size
  function work(kind, bed, dig) {
    const each = fn => SPOTS.map(([f, t, s]) => { const [x, y] = spot(bed, f, t); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">${fn}</g>`; }).join("");
    const rows = (color, w) => [[.3, .74], [.93, 1.04]].map(([t, s]) => { const [x1, y] = spot(bed, .09, t), [x2] = spot(bed, .91, t); return `<path d="M${x1.toFixed()} ${y.toFixed()}H${x2.toFixed()}" stroke="${color}" stroke-width="${w * s}" stroke-linecap="round"/>`; }).join("");
    // n pieces spread evenly over the whole bed; they get bigger towards the front
    const fill = (n, fn) => many(n, i => { const t = (i + .5) / n, [x, y] = spot(bed, .05 + .9 * ((i * .618 + bed * .3) % 1), .03 + .94 * t); return fn(x.toFixed(), y.toFixed(), .7 + .45 * t, i); });
    if (kind === "water") return fill(16, (x, y, s) => `<ellipse cx="${x}" cy="${y}" rx="${30 * s}" ry="${9 * s}" fill="#7fd6e8"/>`);
    if (kind === "manure") return fill(46, (x, y, s, i) => `<ellipse cx="${x}" cy="${y}" rx="${15 * s}" ry="${8 * s}" fill="${["#b98046", "#93602f", "#6f4521"][i % 3]}"/>`);
    if (kind === "grass") return fill(58, (x, y, s, i) => `<path d="M${x} ${y}l${((i % 2 ? 40 : 34) * s).toFixed()} ${[-9, 6, -3, 10][i % 4]}" stroke="${i % 3 ? "#e6bb57" : "#c9973a"}" stroke-width="${(6 * s).toFixed(1)}" stroke-linecap="round"/>`);
    if (kind === "jembe") return dig === "rows" ? rows("#2b120a", 20) : each(`<ellipse rx="40" ry="13" fill="#2b120a"/>`);
    return dig === "rows" ? rows("var(--bed-light)", 14) : each(`<ellipse rx="35" ry="11" fill="var(--bed-light)"/>`);
  }

  window.ShambaArt = { PLACES, CROPS, TOOLS, YEARS, STEPS, PLANTING, JEMBE, GRASS, KUKU, SPOTS, PRICE, FIT, flag, plot, spot, work };
}
