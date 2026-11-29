/* 伊藤沙莉 非公式ファンページ — 作品一覧と更新情報の描画 */

const WORKS = [
  { year: 2003, type: "drama", title: "14ヶ月〜妻が子供に還っていく〜", note: "デビュー作" },
  { year: 2005, type: "drama", title: "みんな昔は子供だった" },
  { year: 2005, type: "drama", title: "女王の教室" },
  { year: 2006, type: "drama", title: "ちびまる子ちゃん" },
  { year: 2006, type: "drama", title: "僕の歩く道" },
  { year: 2006, type: "drama", title: "たったひとつの恋" },
  { year: 2007, type: "drama", title: "演歌の女王" },
  { year: 2007, type: "drama", title: "わたしたちの教科書" },
  { year: 2007, type: "drama", title: "菊次郎とさき" },
  { year: 2007, type: "drama", title: "オトコの子育て" },
  { year: 2008, type: "drama", title: "霧の火" },
  { year: 2008, type: "drama", title: "スクラップ・ティーチャー〜教師再生〜" },
  { year: 2011, type: "drama", title: "大切なことはすべて君が教えてくれた" },
  { year: 2011, type: "drama", title: "BOSS 2ndシーズン" },
  { year: 2012, type: "drama", title: "スープカレー" },
  { year: 2012, type: "drama", title: "嘘の証明" },
  { year: 2013, type: "drama", title: "みんな!エスパーだよ!" },
  { year: 2013, type: "drama", title: "リーガル・ハイ" },
  { year: 2014, type: "drama", title: "GTO" },
  { year: 2015, type: "drama", title: "REPLAY & DESTROY" },
  { year: 2015, type: "drama", title: "トランジットガールズ", note: "連続ドラマ初主演" },
  { year: 2016, type: "drama", title: "その「おこだわり」、私にもくれよ!!" },
  { year: 2016, type: "drama", title: "怪盗 山猫" },
  { year: 2016, type: "drama", title: "THE LAST COP／ラストコップ" },
  { year: 2016, type: "movie", title: "全員、片想い", note: "映画初主演" },
  { year: 2017, type: "drama", title: "楽園" },
  { year: 2017, type: "drama", title: "北斗 -ある殺人者の回心-" },
  { year: 2017, type: "drama", title: "ひよっこ" },
  { year: 2017, type: "drama", title: "世にも奇妙な物語'17 秋の特別編" },
  { year: 2017, type: "drama", title: "民衆の敵 スピンオフ" },
  { year: 2018, type: "drama", title: "隣の家族は青く見える" },
  { year: 2018, type: "drama", title: "いつまでも白い羽根" },
  { year: 2018, type: "drama", title: "この世界の片隅に" },
  { year: 2018, type: "drama", title: "恋のツキ" },
  { year: 2018, type: "drama", title: "獣になれない私たち" },
  { year: 2018, type: "drama", title: "マザーズ2018" },
  { year: 2018, type: "other", title: "The Fake Show", note: "YouTube Originals" },
  { year: 2019, type: "other", title: "全裸監督", note: "Netflix" },
  { year: 2019, type: "drama", title: "Iターン" },
  { year: 2019, type: "drama", title: "これは経費で落ちません!" },
  { year: 2019, type: "drama", title: "オリガミの魔女と博士の四角い時間" },
  { year: 2019, type: "drama", title: "ひみつ×戦士 ファントミラージュ!" },
  { year: 2020, type: "drama", title: "ペンション・恋は桃色" },
  { year: 2020, type: "drama", title: "三浦部長、本日付けで女性になります。" },
  { year: 2020, type: "drama", title: "有村架純の撮休" },
  { year: 2020, type: "drama", title: "いいね!光源氏くん" },
  { year: 2021, type: "drama", title: "いいね!光源氏くん し〜ずん2" },
  { year: 2021, type: "drama", title: "大豆田とわ子と三人の元夫", note: "ナレーション" },
  { year: 2022, type: "drama", title: "ミステリと言う勿れ" },
  { year: 2022, type: "drama", title: "拾われた男 LOST MAN FOUND" },
  { year: 2022, type: "drama", title: "ももさんと7人のパパゲーノ", note: "主演" },
  { year: 2022, type: "other", title: "アクターズ・ショート・フィルム2「あんた」" },
  { year: 2023, type: "drama", title: "いちげき" },
  { year: 2023, type: "drama", title: "キッチン革命" },
  { year: 2023, type: "drama", title: "シッコウ!!〜犬と私と執行官〜", note: "GP帯連続ドラマ初主演" },
  { year: 2023, type: "drama", title: "ミステリと言う勿れ 特別編" },
  { year: 2023, type: "movie", title: "ミステリと言う勿れ" },
  { year: 2024, type: "drama", title: "虎に翼", note: "連続テレビ小説 主演" },
  { year: 2024, type: "other", title: "第75回NHK紅白歌合戦", note: "司会" },
  { year: 2024, type: "drama", title: "ペンション・恋は桃色 season2" },
  { year: 2024, type: "movie", title: "MIRRORLIAR FILMS Season5「変哲の竜」" },
  { year: 2025, type: "drama", title: "ペンション・恋は桃色 season3" },
  { year: 2025, type: "movie", title: "風のマジム", note: "主演" },
  { year: 2025, type: "movie", title: "爆弾" },
  { year: 2025, type: "other", title: "伊藤沙莉と旅するスプーン〜美食の街の謎を追え！inスペイン・ポルトガル〜", note: "BS-TBS" },
  { year: 2025, type: "other", title: "NHKスペシャル「絶海に眠る巨大洞窟〜南大東島・驚異の水中の世界〜」", note: "語り" },
  { year: 2025, type: "other", title: "歌人 美智子さま こころの旅路", note: "NHK 語り" },
  { year: 2025, type: "other", title: "FNSドキュメンタリー大賞「命のスキル〜ひとりの救急医の選択〜」", note: "ナレーション" },
  { year: 2025, type: "other", title: "ビストロボイス", note: "Eテレ 初回ゲスト" },
  { year: 2025, type: "other", title: "ドマーニ！愛のことづて", note: "ナレーション" },
  { year: 2026, type: "drama", title: "俺たちの箱根駅伝" },
  { year: 2026, type: "drama", title: "ペンション・恋は桃色 season4" },
  { year: 2026, type: "movie", title: "映画クレヨンしんちゃん 奇々怪々！オラの妖怪バケ〜ション", note: "声の出演" },
  { year: 2026, type: "stage", title: "シス・カンパニー公演「果てない〜甦る母篇〜」" },
  { year: 2026, type: "drama", title: "虎に翼 スピンオフ「山田轟法律事務所」" },
  { year: 2026, type: "drama", title: "地獄に堕ちるわよ", note: "Netflix" },
  { year: 2026, type: "movie", title: "えんとつ町のプペル〜約束の時計台〜", note: "声の出演" },
  { year: 2026, type: "stage", title: "「ラヴ・レターズ」SENDAI PARCO2 10th Anniversary Special" },
  { year: 2027, type: "movie", title: "劇場版「虎に翼」", note: "公開予定" }
];

const TYPE_LABEL = { drama: "ドラマ", movie: "映画", stage: "舞台", other: "その他" };

function renderWorks(filter) {
  const list = document.getElementById("works-list");
  if (!list) return;
  const items = WORKS
    .filter(w => filter === "all" || w.type === filter)
    .slice()
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, "ja"));

  const byYear = new Map();
  for (const w of items) {
    if (!byYear.has(w.year)) byYear.set(w.year, []);
    byYear.get(w.year).push(w);
  }

  list.innerHTML = "";
  for (const [year, works] of byYear) {
    const block = document.createElement("div");
    block.className = "yearblock";
    const h = document.createElement("h3");
    h.textContent = String(year);
    block.appendChild(h);
    for (const w of works) {
      const row = document.createElement("div");
      row.className = "work";
      row.innerHTML =
        `<span class="tag">${TYPE_LABEL[w.type] || w.type}</span>` +
        `<span class="title"></span>` +
        (w.note ? `<span class="memo">${w.note}</span>` : "");
      row.querySelector(".title").textContent = w.title;
      block.appendChild(row);
    }
    list.appendChild(block);
  }
  if (items.length === 0) {
    list.innerHTML = "<p>該当する作品がありません。</p>";
  }
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filters button");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      renderWorks(btn.dataset.filter);
    });
  });
}

function fallbackUpdates() {
  try {
    return JSON.parse(document.getElementById("updates-fallback").textContent);
  } catch {
    return { items: [] };
  }
}

async function renderUpdates() {
  const list = document.getElementById("updates-list");
  const stamp = document.getElementById("last-updated");
  if (!list) return;

  let data = null;
  try {
    const res = await fetch("data/updates.json", { cache: "no-store" });
    if (res.ok) data = await res.json();
  } catch {
    /* file:// で開いた場合など */
  }
  if (!data) data = fallbackUpdates();

  const items = (data.items || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  list.innerHTML = "";
  for (const it of items) {
    const li = document.createElement("li");
    const time = document.createElement("time");
    time.dateTime = it.date;
    time.textContent = formatDate(it.date);
    const body = document.createElement("div");
    const title = document.createElement("p");
    title.className = "u-title";
    if (it.url) {
      const a = document.createElement("a");
      a.href = it.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = it.title;
      title.appendChild(a);
    } else {
      title.textContent = it.title;
    }
    const src = document.createElement("p");
    src.className = "u-src";
    src.textContent = it.source ? `出典：${it.source}` : "";
    body.append(title, src);
    li.append(time, body);
    list.appendChild(li);
  }
  if (items.length === 0) {
    list.innerHTML = "<li><div></div><div><p class='u-title'>まだ更新はありません。</p></div></li>";
  }
  if (stamp) {
    const g = data.generated_at ? new Date(data.generated_at) : null;
    stamp.textContent = g ? formatDate(g.toISOString().slice(0, 10)) : "—";
  }
}

function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${y}.${Number(m)}.${Number(d)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  setupFilters();
  renderWorks("all");
  renderUpdates();
});

/* ---- テレビ出演 ---- */

function tvFallback() {
  try {
    return JSON.parse(document.getElementById("tv-fallback").textContent);
  } catch {
    return { items: [] };
  }
}

function renderTvItem(it) {
  const li = document.createElement("li");
  li.className = "tv-item";

  const when = document.createElement("div");
  when.className = "tv-when";
  const d = document.createElement("span");
  d.className = "tv-date";
  d.textContent = it.date ? formatDate(it.date) : (it.weekly || "—");
  when.appendChild(d);
  if (it.weekly) {
    const w = document.createElement("span");
    w.className = "tv-week";
    w.textContent = it.weekly;
    when.appendChild(w);
  }

  const body = document.createElement("div");
  body.className = "tv-body";

  const title = document.createElement("p");
  title.className = "tv-title";
  if (it.url) {
    const a = document.createElement("a");
    a.href = it.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = it.title;
    title.appendChild(a);
  } else {
    title.textContent = it.title;
  }

  const meta = document.createElement("p");
  meta.className = "tv-meta";
  const bits = [];
  if (it.station) bits.push(`<span class="tv-station">${it.station}</span>`);
  if (it.time) bits.push(it.time);
  meta.innerHTML = bits.join(" ／ ");

  body.append(title, meta);

  if (it.note) {
    const note = document.createElement("p");
    note.className = "tv-note";
    note.textContent = it.note;
    body.appendChild(note);
  }

  li.append(when, body);
  return li;
}

async function renderTv() {
  const list = document.getElementById("tv-list");
  const stamp = document.getElementById("tv-updated");
  if (!list) return;

  let data = null;
  try {
    const res = await fetch("data/tv.json", { cache: "no-store" });
    if (res.ok) data = await res.json();
  } catch {
    /* file:// など */
  }
  if (!data || !data.items || data.items.length === 0) data = tvFallback();

  const items = (data.items || []).slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  list.innerHTML = "";
  for (const it of items) list.appendChild(renderTvItem(it));

  if (stamp) {
    const g = data.generated_at ? new Date(data.generated_at) : null;
    stamp.textContent = g ? formatDate(g.toISOString().slice(0, 10)) : "—";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderTv();
});

/* ---- 配信情報 ---- */

function streamingFallback() {
  try {
    return JSON.parse(document.getElementById("streaming-fallback").textContent);
  } catch {
    return { services: [] };
  }
}

function renderServiceCard(svc) {
  const card = document.createElement("div");
  card.className = "card svc-card";

  const h = document.createElement("h3");
  h.textContent = svc.name;
  card.appendChild(h);

  if (svc.items && svc.items.length) {
    const p = document.createElement("p");
    p.className = "svc-lead";
    p.textContent = `配信中の出演作 ${svc.items.length}件`;
    card.appendChild(p);

    const ul = document.createElement("ul");
    ul.className = "svc-titles";
    for (const it of svc.items.slice(0, 8)) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = it.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = it.title;
      li.appendChild(a);
      ul.appendChild(li);
    }
    card.appendChild(ul);
    if (svc.items.length > 8) {
      const more = document.createElement("p");
      more.className = "svc-more";
      more.textContent = `ほか ${svc.items.length - 8}件`;
      card.appendChild(more);
    }
  } else {
    const p = document.createElement("p");
    p.textContent = svc.note || "検索ページへのリンクです。";
    card.appendChild(p);
  }

  const a = document.createElement("a");
  a.className = "btn ghost";
  a.href = svc.list_url;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = `${svc.name}で探す`;
  card.appendChild(a);
  return card;
}

async function renderStreaming() {
  const list = document.getElementById("streaming-list");
  const stamp = document.getElementById("streaming-updated");
  if (!list) return;

  let data = null;
  try {
    const res = await fetch("data/streaming.json", { cache: "no-store" });
    if (res.ok) data = await res.json();
  } catch {
    /* file:// など */
  }
  if (!data || !data.services || data.services.length === 0) data = streamingFallback();

  list.innerHTML = "";
  for (const svc of data.services) list.appendChild(renderServiceCard(svc));

  if (stamp) {
    const g = data.generated_at ? new Date(data.generated_at) : null;
    stamp.textContent = g ? formatDate(g.toISOString().slice(0, 10)) : "—";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderStreaming();
});

/* ---- ラジオ・ポッドキャスト ---- */

function podcastsFallback() {
  try {
    return JSON.parse(document.getElementById("podcasts-fallback").textContent);
  } catch {
    return { shows: [] };
  }
}

function renderPodcastCard(show) {
  const card = document.createElement("div");
  card.className = "card pod-card";

  const head = document.createElement("div");
  head.className = "pod-head";
  const h = document.createElement("h3");
  h.textContent = show.short || show.title;
  const st = document.createElement("span");
  st.className = "pod-status" + (show.status && show.status.indexOf("終了") >= 0 ? " is-ended" : "");
  st.textContent = show.status || "";
  head.append(h, st);
  card.appendChild(head);

  if (show.description) {
    const d = document.createElement("p");
    d.className = "pod-desc";
    d.textContent = show.description;
    card.appendChild(d);
  }

  if (show.episodes && show.episodes.length) {
    const ul = document.createElement("ul");
    ul.className = "eps";
    for (const ep of show.episodes.slice(0, 5)) {
      const li = document.createElement("li");
      const time = document.createElement("time");
      time.dateTime = ep.date || "";
      time.textContent = ep.date ? formatDate(ep.date) : "";
      const span = document.createElement("span");
      if (ep.url) {
        const a = document.createElement("a");
        a.href = ep.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = ep.title;
        span.appendChild(a);
      } else {
        span.textContent = ep.title;
      }
      li.append(time, span);
      ul.appendChild(li);
    }
    card.appendChild(ul);
  }

  if (show.links && show.links.length) {
    const links = document.createElement("div");
    links.className = "pod-links";
    for (const l of show.links) {
      const a = document.createElement("a");
      a.className = "btn ghost small";
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = l.label;
      links.appendChild(a);
    }
    card.appendChild(links);
  }
  return card;
}

async function renderPodcasts() {
  const list = document.getElementById("podcasts-list");
  const stamp = document.getElementById("podcasts-updated");
  if (!list) return;

  let data = null;
  try {
    const res = await fetch("data/podcasts.json", { cache: "no-store" });
    if (res.ok) data = await res.json();
  } catch {
    /* file:// など */
  }
  if (!data || !data.shows || data.shows.length === 0) data = podcastsFallback();

  list.innerHTML = "";
  for (const show of data.shows) list.appendChild(renderPodcastCard(show));

  if (stamp) {
    const g = data.generated_at ? new Date(data.generated_at) : null;
    stamp.textContent = g ? formatDate(g.toISOString().slice(0, 10)) : "—";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderPodcasts();
});
