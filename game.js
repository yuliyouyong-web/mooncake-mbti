/* 你是什么月饼 - 中秋人格测试 */
(function () {
  "use strict";

  var VERSION = "1.1.0";
  var DESIGN_W = 420;
  var DESIGN_H = 720;

  /* ---------- safe storage ---------- */
  var memoryStore = {};
  var storage = {
    get: function (k) {
      try { return localStorage.getItem(k); } catch (e) { return memoryStore[k] != null ? memoryStore[k] : null; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, v); } catch (e) { memoryStore[k] = v; }
    }
  };

  /* ---------- 16 mooncakes ---------- */
  /* type: normal | dark | item */
  var CAKES = [
    { name: "蛋黄莲蓉", type: "normal", color: "#e9a23b", desc: "每年中秋第一个被拿完，但没人会专门夸它。你身上有种一直在、所以被当成理所当然的稳。", tag: "一直都在", claim: "一直在，也挺好" },
    { name: "流心奶黄", type: "normal", color: "#f5c95c", desc: "从外面看完全普通，切开那一秒才流出来。你的好东西都藏在里头，得等你自己愿意打开。", tag: "切开才看得出", claim: "得切开才知道" },
    { name: "冰皮", type: "normal", color: "#eef3f6", desc: "外表最体面，摸上去是凉的。别人走近需要一点时间，待久了会发现它其实很软。", tag: "凉，但软", claim: "凉是真的，软也是真的" },
    { name: "豆沙", type: "normal", color: "#a85a3a", desc: "甜得刚好，不齁，谁吃都不出错。你是那种让周围人都放松下来的存在。", tag: "吃着舒服", claim: "甜得刚刚好就行" },
    { name: "五仁", type: "normal", color: "#d99a3c", desc: "料给得最足的一种，硬到有人说能拿来砸核桃。被黑了这么多年，但它是真扛得住事。", tag: "硬，能砸核桃", claim: "硬是硬了点，扛事" },
    { name: "鲜花", type: "normal", color: "#f2a7bb", desc: "闻着是香的，看着也好看，常被摆在最中间当门面。你习惯被欣赏，也习惯被低估。", tag: "香，也好看", claim: "摆着好看，吃着也香" },
    { name: "云腿", type: "normal", color: "#a86a4a", desc: "咸口的，出了云南几乎没人认识。你在对的圈子里很能打，只是差一个被看见的机会。", tag: "识货的人才懂", claim: "懂的来" },
    { name: "冰激凌月饼", type: "normal", color: "#e8eef2", desc: "必须冻着，一化就彻底完蛋。你的状态特别吃环境，好的时候无敌，差的时候谁都救不了。", tag: "看状态", claim: "给我一个好环境" },
    { name: "螺蛳粉", type: "dark", color: "#8a6a4a", desc: "一出现，旁边的人多少得反应一下。你已经习惯了别人先闻到、再认识你。", tag: "先闻到，再认识", claim: "闻着先习惯一下" },
    { name: "榴莲", type: "dark", color: "#e8c93c", desc: "喜欢的人会上头，不喜欢的闻到就绕路。你身上很少有中间评价，这其实省了不少事。", tag: "评价极端", claim: "爱恨都随意" },
    { name: "小龙虾", type: "dark", color: "#d8452e", desc: "贵，剥起来还麻烦，但吃过的人都说值。跟你相处要花点力气，回报也对得起这份力气。", tag: "值得费点劲", claim: "值得你花时间" },
    { name: "老干妈", type: "dark", color: "#c93a2a", desc: "听着离谱，吃一口发现居然能搭。你身上有种不讲道理的兼容性，放哪儿都能活。", tag: "放哪儿都行", claim: "到哪都能搭" },
    { name: "月饼盒", type: "item", color: "#b03a2e", desc: "装月饼的那个盒子，做得比月饼还讲究。很多人买它是冲着盒子，月饼吃完了盒子还留着装东西。你是那种外面那层比里面更被人记住的存在。", tag: "盒子比月饼贵", claim: "我外面那层挺值钱的" },
    { name: "月饼碎", type: "item", color: "#e0a24a", desc: "完整月饼掉下来的渣，看着不起眼，味道其实一点没少，就是没人专门捡它。你是那种一直在、但容易被忽略的存在。", tag: "碎了，味没少", claim: "碎是碎了，味还在" },
    { name: "月饼包装袋", type: "item", color: "#cfe0e8", desc: "每个月饼都有自己的小袋子，拆开就扔。它护着里面那个，自己用完就没了。你是那种习惯把别人护好、自己不太计较的存在。", tag: "独立小包装", claim: "我负责护着里面那个" },
    { name: "月饼模具", type: "item", color: "#8a5a3a", desc: "所有月饼的花纹都是它压出来的，它自己不是月饼。你是那种成就了很多人、自己站在后面的存在。", tag: "压花纹的那个", claim: "花纹都是我压的" }
  ];

  /* ---------- questions (9) ---------- */
  /* each option: t = text, s = {cakeIndex: points} */
  var QUESTIONS = [
    {
      q: "放假你一般怎么过？",
      opts: [
        { t: "宅着，哪都不想去", s: { 2: 2, 13: 1 } },
        { t: "约朋友出去", s: { 0: 1, 5: 2 } },
        { t: "一个人逛街看展", s: { 1: 2, 5: 1 } },
        { t: "看心情，临时决定", s: { 7: 2, 15: 1 } }
      ]
    },
    {
      q: "朋友会怎么形容你？",
      opts: [
        { t: "靠谱，事交给你放心", s: { 4: 2, 0: 1 } },
        { t: "好相处，待着舒服", s: { 3: 2, 5: 1 } },
        { t: "有意思，总能逗人笑", s: { 11: 2, 10: 1 } },
        { t: "有点难懂", s: { 8: 2, 12: 1 } }
      ]
    },
    {
      q: "状态不好的时候你？",
      opts: [
        { t: "自己待会儿就好了", s: { 2: 2, 14: 1 } },
        { t: "找人聊聊说出来", s: { 3: 2, 0: 1 } },
        { t: "硬撑着，别人看不出来", s: { 12: 1, 4: 1 } },
        { t: "完全摆烂，什么都不想干", s: { 7: 2, 13: 1 } }
      ]
    },
    {
      q: "吃东西你更偏向？",
      opts: [
        { t: "甜的，心情不好就想吃", s: { 3: 1, 5: 1 } },
        { t: "咸的，没味儿不行", s: { 6: 2, 10: 1 } },
        { t: "辣的，越吃越上头", s: { 11: 2, 8: 1 } },
        { t: "没吃过的都想试试", s: { 9: 2, 8: 1 } }
      ]
    },
    {
      q: "有人想了解你，你会？",
      opts: [
        { t: "直接说，没什么好藏的", s: { 0: 2, 13: 1 } },
        { t: "聊着聊着慢慢说", s: { 1: 2, 2: 1 } },
        { t: "看对方值不值得", s: { 10: 2, 12: 1 } },
        { t: "保持点距离比较好", s: { 14: 1, 2: 1 } }
      ]
    },
    {
      q: "别人对你的第一印象通常是？",
      opts: [
        { t: "挺好接近", s: { 5: 2, 3: 1 } },
        { t: "有点冷淡", s: { 2: 1, 14: 1 } },
        { t: "挺有意思", s: { 9: 2, 0: 1 } },
        { t: "看不透", s: { 8: 2, 15: 1 } }
      ]
    },
    {
      q: "中秋收到一盒月饼，你会先？",
      opts: [
        { t: "挑最喜欢的口味先吃", s: { 1: 2, 6: 1 } },
        { t: "先看盒子好不好看", s: { 12: 2, 5: 1 } },
        { t: "每个都切一小块尝尝", s: { 6: 2, 4: 1 } },
        { t: "先放着，想不起来吃", s: { 13: 2, 15: 1 } }
      ]
    },
    {
      q: "别人找你帮忙，你通常是？",
      opts: [
        { t: "答应下来，尽量做到", s: { 4: 2, 0: 1 } },
        { t: "先看看自己行不行", s: { 7: 2, 2: 1 } },
        { t: "会帮，但心里有点累", s: { 14: 2, 3: 1 } },
        { t: "看你跟我的关系", s: { 10: 2, 11: 1 } }
      ]
    },
    {
      q: "你希望别人记住你哪一点？",
      opts: [
        { t: "靠谱，有事能想到我", s: { 4: 2, 0: 1 } },
        { t: "跟我待着挺舒服", s: { 3: 2, 5: 1 } },
        { t: "有品位，会挑东西", s: { 12: 1, 5: 1 } },
        { t: "想不起来也无所谓", s: { 15: 2, 13: 1 } }
      ]
    }
  ];

  /* ---------- dom ---------- */
  function el(id) { return document.getElementById(id); }
  var canvas = el("game");
  var ctx = canvas.getContext("2d");

  /* ---------- layout ---------- */
  var scale = 1;
  var offsetX = 0;
  function resize() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    scale = Math.min(w / DESIGN_W, h / DESIGN_H);
    offsetX = (w / scale - DESIGN_W) / 2;
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * scale * offsetX, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  /* ---------- state ---------- */
  var state = "start"; /* start | quiz | result */
  var qi = 0;          /* question index */
  var scores = {};     /* cakeIndex -> points */
  var result = -1;
  var optionRects = [];
  var animT = 0;
  var paused = false;

  function resetScores() {
    scores = {};
    for (var i = 0; i < CAKES.length; i++) scores[i] = 0;
  }

  function computeResult() {
    /* Normal cakes appear in far more options, so raw totals skew normal.
       Weight the rare/abstract results so the final distribution lands
       closer to the intended normal / dark / item split. */
    var best = -1, bestScore = -1;
    for (var i = 0; i < CAKES.length; i++) {
      var w = CAKES[i].type === "dark" ? 1.15 : (CAKES[i].type === "item" ? 1.15 : 1.0);
      var sc = scores[i] * w;
      if (sc > bestScore) { bestScore = sc; best = i; }
    }
    return best;
  }

  /* ---------- background decoration ---------- */
  function drawSky() {
    var grad = ctx.createLinearGradient(0, 0, 0, DESIGN_H);
    grad.addColorStop(0, "#101a31");
    grad.addColorStop(0.52, "#243352");
    grad.addColorStop(1, "#3b355a");
    ctx.fillStyle = grad;
    ctx.fillRect(-offsetX, 0, DESIGN_W + offsetX * 2, DESIGN_H);

    /* soft warm haze near the horizon */
    var haze = ctx.createRadialGradient(DESIGN_W / 2, DESIGN_H * 0.76, 0, DESIGN_W / 2, DESIGN_H * 0.76, 330);
    haze.addColorStop(0, "rgba(205,133,67,.18)");
    haze.addColorStop(1, "rgba(205,133,67,0)");
    ctx.fillStyle = haze;
    ctx.fillRect(-offsetX, 0, DESIGN_W + offsetX * 2, DESIGN_H);
  }

  function drawHorizon(y, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha == null ? 0.22 : alpha;
    ctx.fillStyle = "#0b1428";
    ctx.beginPath();
    ctx.moveTo(-offsetX, DESIGN_H);
    ctx.lineTo(-offsetX, y + 34);
    ctx.quadraticCurveTo(50, y - 12, 118, y + 24);
    ctx.quadraticCurveTo(190, y + 52, 258, y + 16);
    ctx.quadraticCurveTo(332, y - 22, DESIGN_W + offsetX, y + 30);
    ctx.lineTo(DESIGN_W + offsetX, DESIGN_H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGlassPanel(x, y, w, h, r, alpha) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.2)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = "rgba(255,247,232," + (alpha == null ? 0.08 : alpha) + ")";
    roundRect(x, y, w, h, r); ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(255,226,168,.18)";
    ctx.lineWidth = 1;
    roundRect(x, y, w, h, r); ctx.stroke();
    ctx.restore();
  }

  function drawMoon(x, y, r, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.shadowColor = "rgba(255,225,150,.42)";
    ctx.shadowBlur = r * 0.7;
    var mg = ctx.createRadialGradient(x - r * 0.28, y - r * 0.32, r * 0.08, x, y, r);
    mg.addColorStop(0, "#fff7cf");
    mg.addColorStop(0.62, "#ffe9a8");
    mg.addColorStop(1, "#f4d782");
    ctx.fillStyle = mg;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "rgba(240,205,120,.55)";
    ctx.beginPath(); ctx.arc(x - r * 0.25, y - r * 0.15, r * 0.22, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.3, y + r * 0.25, r * 0.16, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.1, y - r * 0.4, r * 0.12, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawStars(n) {
    ctx.fillStyle = "rgba(255,255,255,.85)";
    for (var i = 0; i < n; i++) {
      var x = (i * 97) % (DESIGN_W - 40) + 20;
      var y = (i * 67) % 300 + 30;
      var tw = 0.4 + 0.6 * Math.abs(Math.sin(animT * 2 + i));
      ctx.globalAlpha = tw;
      ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawCloud(x, y, s, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    var cg = ctx.createLinearGradient(x, y - s, x, y + s);
    cg.addColorStop(0, "rgba(255,245,225,.9)");
    cg.addColorStop(1, "rgba(175,160,170,.35)");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.arc(x + s * 0.9, y - s * 0.3, s * 0.8, 0, Math.PI * 2);
    ctx.arc(x + s * 1.8, y, s, 0, Math.PI * 2);
    ctx.arc(x + s * 0.9, y + s * 0.4, s * 0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawTray(x, y, w) {
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,.25)";
    ctx.beginPath(); ctx.ellipse(x, y + 10, w * 0.5, 18, 0, 0, Math.PI * 2); ctx.fill();
    var tg = ctx.createLinearGradient(x, y - 10, x, y + 20);
    tg.addColorStop(0, "#b74932");
    tg.addColorStop(0.48, "#8f2f25");
    tg.addColorStop(1, "#5f211d");
    ctx.fillStyle = tg;
    ctx.beginPath(); ctx.ellipse(x, y, w * 0.5, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(242,196,91,.7)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y - 2, w * 0.44, 11, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  /* ---------- mooncake drawing (real, not anthropomorphic) ---------- */
  function scallopEdge(x, y, r, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = r * 0.06;
    var n = 12;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * r * 0.97, y + Math.sin(a) * r * 0.97, r * 0.14, a + Math.PI * 0.5, a + Math.PI * 1.5);
      ctx.stroke();
    }
  }

  function ringPattern(x, y, r, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = r * 0.045;
    ctx.beginPath(); ctx.arc(x, y, r * 0.6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r * 0.42, 0, Math.PI * 2); ctx.stroke();
  }

  function drawMooncake(g, x, y, r, idx) {
    var old = ctx;
    ctx = g;
    var c = CAKES[idx].color;

    /* grounded shadow gives the flat vector mooncakes some physical weight */
    g.save();
    g.fillStyle = "rgba(5,10,22,.26)";
    g.beginPath();
    g.ellipse(x + r * 0.08, y + r * 0.88, r * 0.78, r * 0.18, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();

    switch (idx) {
      case 0: /* 蛋黄莲蓉 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#c07a20");
        ringPattern(x, y, r, "#c07a20");
        g.fillStyle = "#d8481f"; g.beginPath(); g.arc(x, y, r * 0.18, 0, Math.PI * 2); g.fill();
        break;
      case 1: /* 流心奶黄 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#d0a030");
        g.fillStyle = "#f2b02e";
        g.beginPath();
        g.moveTo(x - r * 0.1, y - r * 0.3);
        g.quadraticCurveTo(x + r * 0.2, y + r * 0.3, x - r * 0.15, y + r * 0.7);
        g.lineTo(x - r * 0.5, y + r * 0.35);
        g.closePath(); g.fill();
        break;
      case 2: /* 冰皮 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#b9c9d4");
        ringPattern(x, y, r, "#b9c9d4");
        g.fillStyle = "rgba(255,255,255,.5)";
        g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 0, Math.PI * 2); g.fill();
        break;
      case 3: /* 豆沙 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#7a3c26");
        ringPattern(x, y, r, "#7a3c26");
        break;
      case 4: /* 五仁 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#a96e20");
        g.fillStyle = "#8a5a20";
        var nuts = [[-0.3, -0.3], [0.3, -0.35], [-0.35, 0.3], [0.32, 0.28], [0, 0.05]];
        for (var i = 0; i < nuts.length; i++) {
          g.beginPath(); g.arc(x + nuts[i][0] * r, y + nuts[i][1] * r, r * 0.09, 0, Math.PI * 2); g.fill();
        }
        break;
      case 5: /* 鲜花 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#d87a94");
        g.fillStyle = "#d8452e";
        for (var p = 0; p < 5; p++) {
          var a = p * Math.PI * 2 / 5 - Math.PI / 2;
          g.beginPath();
          g.ellipse(x + Math.cos(a) * r * 0.32, y + Math.sin(a) * r * 0.32, r * 0.14, r * 0.24, a, 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = "#f2d43c"; g.beginPath(); g.arc(x, y, r * 0.13, 0, Math.PI * 2); g.fill();
        break;
      case 6: /* 云腿 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#6e3f26");
        g.strokeStyle = "#6e3f26"; g.lineWidth = r * 0.05;
        for (var s = -2; s <= 2; s++) {
          g.beginPath(); g.moveTo(x - r * 0.5, y + s * r * 0.18); g.lineTo(x + r * 0.5, y + s * r * 0.18); g.stroke();
        }
        break;
      case 7: /* 冰激凌 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#b9cdd8");
        g.fillStyle = "#cfe4f0";
        for (var k = 0; k < 5; k++) {
          var aa = k * Math.PI * 2 / 5;
          g.beginPath(); g.arc(x + Math.cos(aa) * r * 0.5, y + Math.sin(aa) * r * 0.5, r * 0.08, 0, Math.PI * 2); g.fill();
        }
        break;
      case 8: /* 螺蛳粉 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#5e402a");
        /* bowl of noodles on top */
        g.fillStyle = "#e8e2d8";
        g.beginPath(); g.ellipse(x, y - r * 0.5, r * 0.55, r * 0.28, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#b03a2e"; g.lineWidth = r * 0.04;
        g.beginPath(); g.ellipse(x, y - r * 0.5, r * 0.55, r * 0.28, 0, 0, Math.PI * 2); g.stroke();
        g.strokeStyle = "#e9a23b"; g.lineWidth = r * 0.05;
        g.beginPath(); g.moveTo(x - r * 0.3, y - r * 0.5); g.quadraticCurveTo(x, y - r * 0.7, x + r * 0.3, y - r * 0.5); g.stroke();
        break;
      case 9: /* 榴莲 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        g.fillStyle = "#c9a428";
        for (var d = 0; d < 12; d++) {
          var da = d * Math.PI * 2 / 12;
          g.beginPath();
          g.moveTo(x + Math.cos(da) * r * 0.85, y + Math.sin(da) * r * 0.85);
          g.lineTo(x + Math.cos(da) * r * 1.08, y + Math.sin(da) * r * 1.08);
          g.lineTo(x + Math.cos(da + 0.2) * r * 0.85, y + Math.sin(da + 0.2) * r * 0.85);
          g.closePath(); g.fill();
        }
        break;
      case 10: /* 小龙虾 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#a02a1a");
        g.fillStyle = "#a02a1a";
        g.beginPath(); g.ellipse(x, y + r * 0.1, r * 0.2, r * 0.42, 0, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(x, y - r * 0.35, r * 0.18, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#a02a1a"; g.lineWidth = r * 0.05;
        g.beginPath(); g.moveTo(x - r * 0.05, y - r * 0.5); g.lineTo(x - r * 0.3, y - r * 0.7); g.stroke();
        g.beginPath(); g.moveTo(x + r * 0.05, y - r * 0.5); g.lineTo(x + r * 0.3, y - r * 0.7); g.stroke();
        break;
      case 11: /* 老干妈 */
        g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r, "#8a1f14");
        g.fillStyle = "#e86a1d";
        for (var m = 0; m < 7; m++) {
          var ma = m * Math.PI * 2 / 7;
          g.beginPath(); g.arc(x + Math.cos(ma) * r * 0.42, y + Math.sin(ma) * r * 0.42, r * 0.07, 0, Math.PI * 2); g.fill();
        }
        break;
      case 12: /* 月饼盒 */
        g.fillStyle = c;
        g.fillRect(x - r, y - r * 0.7, r * 2, r * 1.4);
        g.strokeStyle = "#7a1f14"; g.lineWidth = r * 0.06;
        g.strokeRect(x - r, y - r * 0.7, r * 2, r * 1.4);
        g.fillStyle = "#e9c23c";
        g.fillRect(x - r, y - r * 0.12, r * 2, r * 0.24);
        g.strokeStyle = "#7a1f14"; g.lineWidth = r * 0.03;
        g.strokeRect(x - r, y - r * 0.12, r * 2, r * 0.24);
        g.fillStyle = "#e9c23c"; g.beginPath(); g.arc(x, y, r * 0.18, 0, Math.PI * 2); g.fill();
        break;
      case 13: /* 月饼碎 */
        g.fillStyle = c;
        g.beginPath();
        g.moveTo(x, y);
        g.arc(x, y, r, 0.5, Math.PI * 2 + 0.3);
        g.lineTo(x, y);
        g.closePath(); g.fill();
        g.strokeStyle = "#b97a20"; g.lineWidth = r * 0.05;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(0.5) * r, y + Math.sin(0.5) * r); g.stroke();
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(0.3) * r, y + Math.sin(0.3) * r); g.stroke();
        g.fillStyle = c;
        for (var cr = 0; cr < 4; cr++) {
          g.beginPath(); g.arc(x + r * 1.1 + cr * r * 0.2, y + r * 0.6 + (cr % 2) * r * 0.25, r * 0.06, 0, Math.PI * 2); g.fill();
        }
        break;
      case 14: /* 包装袋 */
        g.fillStyle = "rgba(220,235,244,.55)";
        g.fillRect(x - r * 0.85, y - r, r * 1.7, r * 2);
        g.strokeStyle = "#a8bfcc"; g.lineWidth = r * 0.04;
        g.strokeRect(x - r * 0.85, y - r, r * 1.7, r * 2);
        g.strokeStyle = "#a8bfcc"; g.lineWidth = r * 0.05;
        g.beginPath(); g.moveTo(x - r * 0.85, y - r * 0.8); g.lineTo(x + r * 0.85, y - r * 0.8); g.stroke();
        g.beginPath(); g.moveTo(x - r * 0.85, y + r * 0.8); g.lineTo(x + r * 0.85, y + r * 0.8); g.stroke();
        g.fillStyle = "#e9a23b"; g.beginPath(); g.arc(x, y, r * 0.55, 0, Math.PI * 2); g.fill();
        scallopEdge(x, y, r * 0.55, "#c07a20");
        break;
      case 15: /* 月饼模具 */
        g.fillStyle = c;
        g.fillRect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
        g.strokeStyle = "#5e3a26"; g.lineWidth = r * 0.06;
        g.strokeRect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
        g.fillStyle = "#d99a3c"; g.beginPath(); g.arc(x, y, r * 0.45, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#b97a20"; g.lineWidth = r * 0.05;
        g.beginPath(); g.arc(x, y, r * 0.28, 0, Math.PI * 2); g.stroke();
        break;
    }

    /* soft baked highlight; kept off the non-food hidden objects */
    if (idx <= 11) {
      g.save();
      var shine = g.createRadialGradient(x - r * 0.38, y - r * 0.42, 0, x - r * 0.22, y - r * 0.28, r * 0.72);
      shine.addColorStop(0, "rgba(255,255,255,.30)");
      shine.addColorStop(0.45, "rgba(255,255,255,.08)");
      shine.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = shine;
      g.beginPath(); g.arc(x, y, r * 0.92, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    ctx = old;
  }

  /* ---------- text helpers ---------- */
  function text(str, x, y, size, color, weight, align, lh) {
    ctx.fillStyle = color;
    ctx.font = (weight || "400") + " " + size + "px -apple-system, 'PingFang SC', sans-serif";
    ctx.textAlign = align || "center";
    ctx.textBaseline = "middle";
    var lines = String(str).split("\n");
    var lineH = lh || size * 1.5;
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], x, y + i * lineH);
    }
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }

  function wrapText(str, x, y, maxW, size, color, lh) {
    ctx.fillStyle = color;
    ctx.font = "400 " + size + "px -apple-system, 'PingFang SC', sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    var words = String(str).split("");
    var line = "", lines = [];
    var PUNCT_T = "，。、！？；：）」』,.!?";
    for (var i = 0; i < words.length; i++) {
      var ch = words[i];
      var test = line + ch;
      if (ctx.measureText(test).width > maxW && line && PUNCT_T.indexOf(ch) < 0) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    for (var j = 0; j < lines.length; j++) {
      ctx.fillText(lines[j], x, y + j * lh);
    }
    ctx.textBaseline = "alphabetic";
    return lines.length;
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* ---------- screens ---------- */
  function drawStart() {
    drawSky();
    drawStars(28);
    drawHorizon(610, 0.24);
    drawMoon(DESIGN_W - 72, 88, 48, 1);
    drawCloud(34, 105, 17, 0.38);
    drawCloud(302, 178, 13, 0.24);

    /* editorial title lockup */
    text("MID-AUTUMN · 中秋小测", 34, 54, 10, "rgba(233,194,60,.72)", "700", "left");
    text("你是什么月饼", 34, 132, 38, "#fff0bd", "900", "left");
    text("九道题，看你会被切进哪一盘", 36, 174, 14, "rgba(255,240,220,.68)", "500", "left");

    /* mooncakes placed on a lacquer tray instead of floating */
    drawTray(DESIGN_W / 2, 330, 320);
    drawMooncake(ctx, 105, 290, 35, 0);
    drawMooncake(ctx, 208, 279, 43, 5);
    drawMooncake(ctx, 317, 294, 33, 12);

    drawGlassPanel(38, 385, DESIGN_W - 76, 104, 22, 0.07);
    text("有人切开流心，有人能砸核桃，", DESIGN_W / 2, 418, 14, "rgba(255,240,220,.82)", "600");
    text("也有人最后成了月饼盒。", DESIGN_W / 2, 449, 14, "rgba(255,240,220,.82)", "600");

    /* start button */
    var bw = 220, bh = 56, bx = (DESIGN_W - bw) / 2, by = 536;
    ctx.save();
    ctx.shadowColor = "rgba(233,162,59,.28)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;
    var bg = ctx.createLinearGradient(bx, by, bx, by + bh);
    bg.addColorStop(0, "#f4bc4b");
    bg.addColorStop(1, "#df8d2d");
    ctx.fillStyle = bg;
    roundRect(bx, by, bw, bh, 28); ctx.fill();
    ctx.restore();
    text("切开看看", DESIGN_W / 2, by + bh / 2, 18, "#3a2410", "800");
    optionRects = [{ x: bx, y: by, w: bw, h: bh, act: "start" }];

    text("v" + VERSION, DESIGN_W / 2, DESIGN_H - 30, 9, "rgba(255,240,220,.22)");
  }

  function drawQuiz() {
    drawSky();
    drawStars(20);
    drawHorizon(640, 0.18);
    drawMoon(DESIGN_W - 58, 82, 34, 0.82);

    /* progress */
    var pw = DESIGN_W - 96, ph = 5, px = 48, py = 39;
    ctx.fillStyle = "rgba(255,240,220,.14)";
    roundRect(px, py, pw, ph, 3); ctx.fill();
    var pg = ctx.createLinearGradient(px, py, px + pw, py);
    pg.addColorStop(0, "#d9822b");
    pg.addColorStop(1, "#f2c55b");
    ctx.fillStyle = pg;
    roundRect(px, py, pw * ((qi + 1) / QUESTIONS.length), ph, 3); ctx.fill();
    text((qi + 1) + " / " + QUESTIONS.length, 48, py + 26, 11, "rgba(255,240,220,.55)", "700", "left");

    /* question card */
    var qq = QUESTIONS[qi];
    drawGlassPanel(26, 92, DESIGN_W - 52, 96, 20, 0.075);
    text("这一题选直觉", 46, 116, 10, "rgba(233,194,60,.65)", "700", "left");
    text(qq.q, 46, 151, 21, "#fff0dc", "800", "left");

    /* options */
    optionRects = [];
    var startY = 216, oh = 64, gap = 14, ow = DESIGN_W - 52;
    var letters = ["A", "B", "C", "D"];
    for (var i = 0; i < qq.opts.length; i++) {
      var oy = startY + i * (oh + gap);
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,.11)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 5;
      ctx.fillStyle = "rgba(255,248,235,.105)";
      roundRect(26, oy, ow, oh, 16); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = "rgba(236,183,79,.38)"; ctx.lineWidth = 1.2;
      roundRect(26, oy, ow, oh, 16); ctx.stroke();

      ctx.fillStyle = "rgba(233,162,59,.16)";
      ctx.beginPath(); ctx.arc(54, oy + oh / 2, 16, 0, Math.PI * 2); ctx.fill();
      text(letters[i], 54, oy + oh / 2, 11, "#f0c35a", "800");
      text(qq.opts[i].t, 82, oy + oh / 2, 14, "#fff0dc", "600", "left");
      optionRects.push({ x: 26, y: oy, w: ow, h: oh, act: "opt", idx: i });
    }

    text("不用想太久，第一反应最准", DESIGN_W / 2, DESIGN_H - 42, 11, "rgba(255,240,220,.34)");
  }

  function drawResult() {
    drawSky();
    drawStars(24);
    drawHorizon(646, 0.2);
    drawMoon(DESIGN_W / 2, 82, 42, 0.92);
    drawCloud(38, 118, 15, 0.3);
    drawCloud(342, 142, 13, 0.24);

    var c = CAKES[result];

    /* halo and mooncake */
    ctx.save();
    ctx.strokeStyle = "rgba(233,194,60,.17)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(DESIGN_W / 2, 205, 79, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(DESIGN_W / 2, 205, 91, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    drawMooncake(ctx, DESIGN_W / 2, 205, 61, result);

    text("你的中秋签", DESIGN_W / 2, 292, 12, "rgba(233,194,60,.64)", "700");
    text(c.name, DESIGN_W / 2, 329, 30, "#fff0bd", "900");

    /* tag chip */
    ctx.font = "700 13px -apple-system, 'PingFang SC', sans-serif";
    var tagW = ctx.measureText(c.tag).width + 30;
    ctx.fillStyle = "rgba(233,162,59,.18)";
    roundRect(DESIGN_W / 2 - tagW / 2, 354, tagW, 29, 15); ctx.fill();
    ctx.strokeStyle = "rgba(233,194,60,.22)";
    ctx.lineWidth = 1;
    roundRect(DESIGN_W / 2 - tagW / 2, 354, tagW, 29, 15); ctx.stroke();
    text(c.tag, DESIGN_W / 2, 369, 13, "#edc75c", "700");

    /* reading card */
    drawGlassPanel(32, 402, DESIGN_W - 64, 148, 20, 0.075);
    wrapText(c.desc, 52, 420, DESIGN_W - 104, 13.5, "rgba(255,245,228,.88)", 23);
    ctx.strokeStyle = "rgba(233,194,60,.24)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(68, 508); ctx.lineTo(352, 508); ctx.stroke();
    text(c.claim, DESIGN_W / 2, 530, 14, "rgba(237,199,92,.95)", "700");

    /* buttons */
    optionRects = [];
    var bw = (DESIGN_W - 60 - 16) / 2, bh = 48, by = 586;
    ctx.save();
    ctx.shadowColor = "rgba(233,162,59,.22)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    var sg = ctx.createLinearGradient(30, by, 30, by + bh);
    sg.addColorStop(0, "#f3bb4b"); sg.addColorStop(1, "#de8c2c");
    ctx.fillStyle = sg;
    roundRect(30, by, bw, bh, 24); ctx.fill();
    ctx.restore();
    text("保存结果图", 30 + bw / 2, by + bh / 2, 15, "#3a2410", "800");
    optionRects.push({ x: 30, y: by, w: bw, h: bh, act: "save" });

    ctx.fillStyle = "rgba(255,240,220,.09)";
    roundRect(30 + bw + 16, by, bw, bh, 24); ctx.fill();
    ctx.strokeStyle = "rgba(233,162,59,.34)"; ctx.lineWidth = 1.2;
    roundRect(30 + bw + 16, by, bw, bh, 24); ctx.stroke();
    text("再测一次", 30 + bw + 16 + bw / 2, by + bh / 2, 15, "#fff0dc", "700");
    optionRects.push({ x: 30 + bw + 16, y: by, w: bw, h: bh, act: "retry" });

    text("月满人间 · 中秋快乐", DESIGN_W / 2, DESIGN_H - 32, 11, "rgba(255,240,220,.35)");
  }

  /* ---------- result image (shareable) ---------- */
  function buildResultImage() {
    var w = 640, h = 860;
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    var g = c.getContext("2d");

    var grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#101a31");
    grad.addColorStop(0.58, "#243352");
    grad.addColorStop(1, "#3b355a");
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    var glow = g.createRadialGradient(w / 2, 350, 0, w / 2, 350, 340);
    glow.addColorStop(0, "rgba(233,162,59,.13)");
    glow.addColorStop(1, "rgba(233,162,59,0)");
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);

    /* thin festival-card frame */
    g.strokeStyle = "rgba(233,194,60,.34)";
    g.lineWidth = 2;
    g.strokeRect(22, 22, w - 44, h - 44);
    g.strokeStyle = "rgba(233,194,60,.12)";
    g.strokeRect(30, 30, w - 60, h - 60);

    /* stars */
    g.fillStyle = "rgba(255,255,255,.7)";
    for (var i = 0; i < 40; i++) {
      g.beginPath(); g.arc((i * 137) % (w - 40) + 20, (i * 89) % 320 + 24, 1.4, 0, Math.PI * 2); g.fill();
    }

    /* moon */
    g.save();
    g.shadowColor = "rgba(255,225,150,.45)";
    g.shadowBlur = 30;
    var moonG = g.createRadialGradient(w / 2 - 14, 106, 2, w / 2, 120, 46);
    moonG.addColorStop(0, "#fff8d2");
    moonG.addColorStop(1, "#f5d984");
    g.fillStyle = moonG;
    g.beginPath(); g.arc(w / 2, 120, 46, 0, Math.PI * 2); g.fill();
    g.restore();
    g.fillStyle = "rgba(240,205,120,.5)";
    g.beginPath(); g.arc(w / 2 - 12, 108, 11, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(w / 2 + 15, 132, 8, 0, Math.PI * 2); g.fill();

    var cc = CAKES[result];

    /* title */
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = "rgba(255,240,220,.8)";
    g.font = "400 22px -apple-system, 'PingFang SC', sans-serif";
    g.fillText("你是什么月饼 · 中秋人格测试", w / 2, 210);

    /* mooncake halo */
    g.strokeStyle = "rgba(233,194,60,.18)";
    g.lineWidth = 2;
    g.beginPath(); g.arc(w / 2, 330, 118, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "rgba(233,194,60,.08)";
    g.beginPath(); g.arc(w / 2, 330, 132, 0, Math.PI * 2); g.stroke();
    drawMooncake(g, w / 2, 330, 90, result);

    /* name */
    g.fillStyle = "#ffe9a8";
    g.font = "900 56px -apple-system, 'PingFang SC', sans-serif";
    g.fillText(cc.name, w / 2, 470);

    /* tag chip */
    g.font = "700 22px -apple-system, 'PingFang SC', sans-serif";
    var tagW = g.measureText(cc.tag).width + 40;
    g.fillStyle = "rgba(233,162,59,.25)";
    g.beginPath();
    var tx = w / 2 - tagW / 2, ty = 508, th = 44, tr = 22;
    g.moveTo(tx + tr, ty);
    g.arcTo(tx + tagW, ty, tx + tagW, ty + th, tr);
    g.arcTo(tx + tagW, ty + th, tx, ty + th, tr);
    g.arcTo(tx, ty + th, tx, ty, tr);
    g.arcTo(tx, ty, tx + tagW, ty, tr);
    g.closePath(); g.fill();
    g.fillStyle = "#e9c23c";
    g.fillText(cc.tag, w / 2, ty + th / 2);

    /* reading card */
    var cardX = 58, cardY = 568, cardW = w - 116, cardH = 178, cardR = 24;
    g.fillStyle = "rgba(255,248,235,.065)";
    g.beginPath();
    g.moveTo(cardX + cardR, cardY);
    g.arcTo(cardX + cardW, cardY, cardX + cardW, cardY + cardH, cardR);
    g.arcTo(cardX + cardW, cardY + cardH, cardX, cardY + cardH, cardR);
    g.arcTo(cardX, cardY + cardH, cardX, cardY, cardR);
    g.arcTo(cardX, cardY, cardX + cardW, cardY, cardR);
    g.closePath(); g.fill();
    g.strokeStyle = "rgba(233,194,60,.18)";
    g.lineWidth = 1.5; g.stroke();

    /* desc */
    g.fillStyle = "rgba(255,240,220,.92)";
    g.font = "400 23px -apple-system, 'PingFang SC', sans-serif";
    var words = cc.desc.split("");
    var line = "", ly = 590, maxW = w - 140;
    g.textAlign = "center";
    var PUNCT_R = "，。、！？；：）」』,.!?";
    for (i = 0; i < words.length; i++) {
      var ch = words[i];
      var test = line + ch;
      if (g.measureText(test).width > maxW && line && PUNCT_R.indexOf(ch) < 0) {
        g.fillText(line, w / 2, ly); ly += 36; line = ch;
      } else { line = test; }
    }
    if (line) g.fillText(line, w / 2, ly);

    /* claim */
    g.fillStyle = "rgba(233,194,60,.95)";
    g.font = "700 26px -apple-system, 'PingFang SC', sans-serif";
    g.fillText("「 " + cc.claim + " 」", w / 2, ly + 66);

    /* footer */
    g.fillStyle = "rgba(255,240,220,.5)";
    g.font = "400 18px -apple-system, 'PingFang SC', sans-serif";
    g.fillText("测测你是什么月饼", w / 2, h - 72);
    g.fillText("中秋快乐", w / 2, h - 44);

    return c.toDataURL("image/png");
  }

  function saveResult() {
    var url;
    try { url = buildResultImage(); } catch (e) { toast("生成图片失败"); return; }
    var bridge = window.xhs && window.xhs.miniTool;
    if (bridge && typeof bridge.saveImageToPhotosAlbum === "function") {
      try { bridge.saveImageToPhotosAlbum({ filePath: url }); toast("已保存到相册"); return; } catch (e) {}
    }
    el("result-img").src = url;
    el("img-overlay").classList.remove("hidden");
  }

  /* ---------- toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var t = el("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.add("hidden"); }, 1600);
  }

  /* ---------- input ---------- */
  function handleTap(clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    var x = (clientX - rect.left) / scale - offsetX;
    var y = (clientY - rect.top) / scale;
    for (var i = 0; i < optionRects.length; i++) {
      var r = optionRects[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        if (r.act === "start") {
          state = "quiz"; qi = 0; resetScores();
        } else if (r.act === "opt") {
          var s = QUESTIONS[qi].opts[r.idx].s;
          for (var k in s) scores[k] += s[k];
          qi++;
          if (qi >= QUESTIONS.length) {
            result = computeResult();
            state = "result";
          }
        } else if (r.act === "save") {
          saveResult();
        } else if (r.act === "retry") {
          state = "start";
        }
        return;
      }
    }
  }

  canvas.addEventListener("pointerdown", function (e) {
    handleTap(e.clientX, e.clientY);
  });

  el("img-close").addEventListener("click", function () {
    el("img-overlay").classList.add("hidden");
  });

  document.addEventListener("gesturestart", function (e) { e.preventDefault(); });
  document.addEventListener("dblclick", function (e) { e.preventDefault(); });

  /* ---------- debug ---------- */
  window.__mbti = {
    get state() { return state; },
    get qi() { return qi; },
    get result() { return result; },
    get scores() { return scores; },
    start: function () { state = "quiz"; qi = 0; resetScores(); },
    answer: function (idx) {
      var s = QUESTIONS[qi].opts[idx].s;
      for (var k in s) scores[k] += s[k];
      qi++;
      if (qi >= QUESTIONS.length) { result = computeResult(); state = "result"; }
    },
    answerAll: function (idxs) {
      for (var i = 0; i < idxs.length; i++) this.answer(idxs[i]);
    },
    setResult: function (i) { result = i; state = "result"; },
    save: saveResult,
    image: buildResultImage,
    previewAll: function () {
      paused = true;
      ctx.clearRect(-offsetX, 0, DESIGN_W + offsetX * 2, DESIGN_H);
      drawSky();
      drawMoon(DESIGN_W - 70, 60, 32, 0.9);
      var cols = 4, cw = DESIGN_W / cols, ch = DESIGN_H / 4;
      for (var i = 0; i < CAKES.length; i++) {
        var col = i % cols, row = Math.floor(i / cols);
        var cx = col * cw + cw / 2, cy = row * ch + ch / 2 - 10;
        drawMooncake(ctx, cx, cy, 38, i);
        text(CAKES[i].name, cx, cy + 58, 10, "rgba(255,240,220,.8)", "600");
      }
    },
    tap: handleTap
  };

  /* ---------- loop ---------- */
  var lastTime = 0;
  function loop(t) {
    if (paused) { requestAnimationFrame(loop); return; }
    animT = (t || 0) / 1000;
    ctx.clearRect(-offsetX, 0, DESIGN_W + offsetX * 2, DESIGN_H);
    if (state === "start") drawStart();
    else if (state === "quiz") drawQuiz();
    else if (state === "result") drawResult();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
