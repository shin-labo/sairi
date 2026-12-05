/* 伊藤沙莉 非公式ファンページ — 作品一覧・今日の出演・更新情報の描画 */

/* 生年。年齢は「西暦 − 1994」で表示する（本人1994年5月4日生まれ） */
const BIRTH_YEAR = 1994;

/* 出演作品。出典は所属事務所プロフィールの芸歴を基本に、
   公式サイトが確認できた作品は src に個別リンクを持つ。 */
const WORKS = [
  { year: 2003, type: "drama", title: "14ヶ月〜妻が子供に還っていく〜", note: "デビュー作（NTV）" },

  { year: 2005, type: "drama", title: "みんな昔は子供だった", note: "CX" },
  { year: 2005, type: "drama", title: "女王の教室", note: "田中桃役（NTV）" },
  { year: 2005, type: "drama", title: "箱入り娘のクリスマス", note: "TBS" },

  { year: 2006, type: "drama", title: "ちびまる子ちゃん〜仲良しの集い〜", note: "白河さん役（CX）" },
  { year: 2006, type: "drama", title: "僕の歩く道", note: "CX" },
  { year: 2006, type: "drama", title: "たったひとつの恋", note: "NTV" },
  { year: 2006, type: "drama", title: "硫黄島〜戦場の郵便配達", note: "CX" },
  { year: 2006, type: "drama", title: "コシノ家の女たち", note: "NTV" },
  { year: 2006, type: "drama", title: "新宿区歌舞伎町駆け込み寺", note: "CX" },
  { year: 2006, type: "movie", title: "イヌゴエ 幸せの肉球" },

  { year: 2007, type: "drama", title: "演歌の女王", note: "NTV" },
  { year: 2007, type: "drama", title: "わたしたちの教科書", note: "山西麻衣役（CX）" },
  { year: 2007, type: "drama", title: "菊次郎とさき", note: "第7話（EX）" },
  { year: 2007, type: "drama", title: "オトコの子育て", note: "佐藤美香役（EX）" },
  { year: 2007, type: "movie", title: "兎のダンス", note: "主演" },

  { year: 2008, type: "drama", title: "霧の火 -樺太・真岡郵便局に散った9人の乙女達-", note: "NTV" },
  { year: 2008, type: "drama", title: "スクラップ・ティーチャー〜教師再生〜", note: "NTV" },
  { year: 2008, type: "movie", title: "東南角部屋二階の女" },

  { year: 2009, type: "drama", title: "上地雄輔 ひまわり物語", note: "CX" },

  { year: 2011, type: "drama", title: "大切なことはすべて君が教えてくれた", note: "CX" },
  { year: 2011, type: "drama", title: "BOSS 2ndシーズン", note: "第1話（CX）" },
  { year: 2011, type: "drama", title: "世にも奇妙な物語 2011年秋の特別編「いじめられっこ」", note: "CX" },
  { year: 2011, type: "movie", title: "Lost Harmony" },

  { year: 2012, type: "drama", title: "スープカレー", note: "TBS" },
  { year: 2012, type: "drama", title: "嘘の証明", note: "TX" },
  { year: 2012, type: "movie", title: "悪の教典" },
  { year: 2012, type: "movie", title: "鈴木先生" },

  { year: 2013, type: "drama", title: "みんな!エスパーだよ!", note: "TX" },
  { year: 2013, type: "drama", title: "リーガル・ハイ" },
  { year: 2013, type: "movie", title: "恋につきもの" },

  { year: 2014, type: "drama", title: "GTO", note: "CX" },
  { year: 2014, type: "drama", title: "お父さんは高校生", note: "NHK" },

  { year: 2015, type: "drama", title: "REPLAY & DESTROY", note: "MBS" },
  { year: 2015, type: "drama", title: "トランジットガールズ", note: "連続ドラマ初主演（CX）" },
  { year: 2015, type: "movie", title: "超能力研究部の3人" },
  { year: 2015, type: "movie", title: "幕が上がる" },
  { year: 2015, type: "movie", title: "家族ごっこ" },
  { year: 2015, type: "stage", title: "幕が上がる", note: "zeppブルーシアター六本木" },
  { year: 2015, type: "stage", title: "転校生", note: "zeppブルーシアター六本木" },

  { year: 2016, type: "drama", title: "その「おこだわり」、私にもくれよ!!", note: "TX" },
  { year: 2016, type: "drama", title: "怪盗 山猫", note: "NTV" },
  { year: 2016, type: "drama", title: "THE LAST COP／ラストコップ", note: "NTV" },
  { year: 2016, type: "drama", title: "となりのシムラ", note: "NHK" },
  { year: 2016, type: "movie", title: "全員、片想い「MY NICKNAME is BUTATCHI」", note: "映画初主演" },
  { year: 2016, type: "movie", title: "KABUKI DROP" },

  { year: 2017, type: "drama", title: "楽園", note: "WOWOW" },
  { year: 2017, type: "drama", title: "北斗 -ある殺人者の回心-", note: "WOWOW" },
  { year: 2017, type: "drama", title: "ひよっこ", note: "連続テレビ小説（NHK）" },
  { year: 2017, type: "drama", title: "世にも奇妙な物語'17 秋の特別編", note: "CX" },
  { year: 2017, type: "drama", title: "片想いの敵", note: "「民衆の敵」スピンオフ（CX）" },
  { year: 2017, type: "drama", title: "もしもドラマ がんこちゃんは大学生", note: "NHK" },
  { year: 2017, type: "movie", title: "一週間フレンズ" },
  { year: 2017, type: "movie", title: "ブルーハーツが聴こえる" },
  { year: 2017, type: "movie", title: "THE LAST COP／ラストコップ" },
  { year: 2017, type: "movie", title: "獣道" },

  { year: 2018, type: "drama", title: "隣の家族は青く見える", note: "CX" },
  { year: 2018, type: "drama", title: "いつまでも白い羽根", note: "東海テレビ" },
  { year: 2018, type: "drama", title: "この世界の片隅に", note: "TBS" },
  { year: 2018, type: "drama", title: "恋のツキ", note: "TX" },
  { year: 2018, type: "drama", title: "獣になれない私たち", note: "NTV" },
  { year: 2018, type: "drama", title: "マザーズ2018", note: "中京テレビ" },
  { year: 2018, type: "drama", title: "スペシャルコント「志村けん in 探偵佐平60歳」", note: "NHK" },
  { year: 2018, type: "other", title: "The Fake Show", note: "YouTube Originals" },
  { year: 2018, type: "movie", title: "blank 13" },
  { year: 2018, type: "movie", title: "パンとバスと2度目のハツコイ" },
  { year: 2018, type: "movie", title: "榎田貿易堂" },
  { year: 2018, type: "movie", title: "寝ても覚めても" },

  { year: 2019, type: "other", title: "全裸監督", note: "Netflix" },
  { year: 2019, type: "drama", title: "Iターン", note: "TX" },
  { year: 2019, type: "drama", title: "これは経費で落ちません!", note: "NHK" },
  { year: 2019, type: "drama", title: "オリガミの魔女と博士の四角い時間", note: "Eテレ" },
  { year: 2019, type: "drama", title: "ひみつ×戦士 ファントミラージュ!" },
  { year: 2019, type: "drama", title: "ちょいドラ★2019「ダークマターな女」", note: "NHK" },
  { year: 2019, type: "drama", title: "ひよっこ2", note: "NHK" },
  { year: 2019, type: "other", title: "ETV特集「考古学の殉教者 ROKUJI」", note: "Eテレ" },
  { year: 2019, type: "movie", title: "21世紀の女の子「projection」" },
  { year: 2019, type: "movie", title: "ペット2", note: "日本語吹替版" },
  { year: 2019, type: "movie", title: "ブルーアワーにぶっ飛ばす" },
  { year: 2019, type: "movie", title: "生理ちゃん" },

  { year: 2020, type: "drama", title: "ペンション・恋は桃色", note: "CX" },
  { year: 2020, type: "drama", title: "三浦部長、本日付けで女性になります。", note: "NHK" },
  { year: 2020, type: "drama", title: "有村架純の撮休", note: "第2話（WOWOW）" },
  { year: 2020, type: "drama", title: "いいね!光源氏くん", note: "NHK" },
  { year: 2020, type: "other", title: "映像研には手を出すな!", note: "TVアニメ・声の出演（NHK）" },
  { year: 2020, type: "other", title: "100分de名著「ピノッキオの冒険」", note: "Eテレ・朗読" },
  { year: 2020, type: "other", title: "カラフルな魔女の物語〜角野栄子 85歳の鎌倉暮らし", note: "Eテレ・語り" },
  { year: 2020, type: "movie", title: "ステップ" },
  { year: 2020, type: "movie", title: "劇場" },
  { year: 2020, type: "movie", title: "TOKYO TELEWORK FILMS#1「TELEWORK SESSION」" },
  { year: 2020, type: "movie", title: "蒲田前奏曲 呑川ラプソディ" },
  { year: 2020, type: "movie", title: "小さなバイキング ビッケ", note: "主人公ビッケの声" },
  { year: 2020, type: "movie", title: "タイトル、拒絶" },
  { year: 2020, type: "movie", title: "十二単衣を着た悪魔" },
  { year: 2020, type: "movie", title: "ホテルローヤル" },

  { year: 2021, type: "drama", title: "いいね!光源氏くん し〜ずん2", note: "NHK" },
  { year: 2021, type: "drama", title: "大豆田とわ子と三人の元夫", note: "ナレーション（CX）" },
  { year: 2021, type: "drama", title: "THE LIMIT", note: "Hulu" },
  { year: 2021, type: "drama", title: "全裸監督シーズン2", note: "Netflix" },
  { year: 2021, type: "drama", title: "言葉にできない、そんな夜。", note: "Eテレ" },
  { year: 2021, type: "movie", title: "えんとつ町のプペル", note: "アントニオの声" },
  { year: 2021, type: "movie", title: "TOKYO TELEWORK FILMS#3「HOME FIGHT」" },
  { year: 2021, type: "movie", title: "ボクたちはみんな大人になれなかった" },
  { year: 2021, type: "stage", title: "首切り王子と愚かな女", note: "PARCO劇場" },

  { year: 2022, type: "drama", title: "ミステリと言う勿れ", note: "CX" },
  { year: 2022, type: "drama", title: "拾われた男 LOST MAN FOUND", note: "NHK" },
  { year: 2022, type: "drama", title: "ももさんと7人のパパゲーノ", note: "主演（NHK）" },
  { year: 2022, type: "drama", title: "あなたに聴かせたい歌があるんだ", note: "Hulu" },
  { year: 2022, type: "movie", title: "アクターズ・ショート・フィルム2「あんた」", note: "監督：千葉雄大（WOWOW）" },
  { year: 2022, type: "movie", title: "シチリアを征服したクマ王国の物語", note: "日本語吹替版" },
  { year: 2022, type: "movie", title: "ちょっと思い出しただけ" },
  { year: 2022, type: "movie", title: "映画ざんねんないきもの事典", note: "ナビゲーター・グララの声" },
  { year: 2022, type: "movie", title: "ジュラシック・ワールド 新たなる支配者", note: "日本語吹替版・ケイラ役" },
  { year: 2022, type: "movie", title: "MIRRORLIAR FILMS Season4「女優iの憂鬱／COMPLY+-ANCE」" },
  { year: 2022, type: "movie", title: "すずめの戸締まり" },
  { year: 2022, type: "movie", title: "月の満ち欠け" },
  { year: 2022, type: "stage", title: "世界は笑う", note: "Bunkamuraシアターコクーン他" },

  { year: 2023, type: "drama", title: "いちげき", note: "正月時代劇（NHK）" },
  { year: 2023, type: "drama", title: "キッチン革命", note: "主演（EX）" },
  { year: 2023, type: "drama", title: "シッコウ!!〜犬と私と執行官〜", note: "GP帯連続ドラマ初主演（EX）" },
  { year: 2023, type: "drama", title: "ミステリと言う勿れ 特別編", note: "NHK" },
  { year: 2023, type: "other", title: "NHKスペシャル「いのち眠る海〜最新調査で明かす太平洋戦争〜」", note: "語り" },
  { year: 2023, type: "other", title: "アナザースカイ イタリア", note: "NTV" },
  { year: 2023, type: "movie", title: "ミステリと言う勿れ" },
  { year: 2023, type: "movie", title: "宇宙人のあいつ" },
  { year: 2023, type: "movie", title: "探偵マリコの生涯で一番悲惨な日" },
  { year: 2023, type: "stage", title: "パラサイト", note: "THEATER MILANO-Za他" },

  { year: 2024, type: "drama", title: "虎に翼", note: "連続テレビ小説 主演（NHK）" },
  { year: 2024, type: "other", title: "第75回NHK紅白歌合戦", note: "司会" },
  { year: 2024, type: "drama", title: "ペンション・恋は桃色 season2", note: "CX" },
  { year: 2024, type: "movie", title: "MIRRORLIAR FILMS Season5「変哲の竜」" },

  { year: 2025, type: "drama", title: "ペンション・恋は桃色 season3", note: "CX" },
  { year: 2025, type: "movie", title: "風のマジム", note: "主演" },
  { year: 2025, type: "movie", title: "爆弾" },
  { year: 2025, type: "other", title: "伊藤沙莉と旅するスプーン〜美食の街の謎を追え！inスペイン・ポルトガル〜", note: "BS-TBS" },
  { year: 2025, type: "other", title: "NHKスペシャル「絶海に眠る巨大洞窟〜南大東島・驚異の水中の世界〜」", note: "語り" },
  { year: 2025, type: "other", title: "歌人 美智子さま こころの旅路", note: "NHK 語り" },
  { year: 2025, type: "other", title: "FNSドキュメンタリー大賞「命のスキル〜ひとりの救急医の選択〜」", note: "ナレーション" },
  { year: 2025, type: "other", title: "ビストロボイス", note: "Eテレ 初回ゲスト" },
  { year: 2025, type: "other", title: "ドマーニ！愛のことづて", note: "ナレーション" },

  { year: 2026, type: "drama", title: "俺たちの箱根駅伝", note: "NTV", src: "https://www.ntv.co.jp/orehako/" },
  { year: 2026, type: "drama", title: "ペンション・恋は桃色 season4", note: "CX", src: "https://www.fujitv.co.jp/pension-koihamomoiro4/" },
  { year: 2026, type: "movie", title: "映画クレヨンしんちゃん 奇々怪々！オラの妖怪バケ〜ション", note: "声の出演", src: "https://shinchan-movie.com/2026/" },
  { year: 2026, type: "stage", title: "シス・カンパニー公演「果てない〜甦る母篇〜」", src: "https://www.siscompany.com/produce/lineup/hatenai/" },
  { year: 2026, type: "drama", title: "虎に翼 スピンオフ「山田轟法律事務所」", note: "NHK", src: "https://www.nhk.jp/g/blog/3me4kyrg416a/" },
  { year: 2026, type: "drama", title: "地獄に堕ちるわよ", note: "Netflix" },
  { year: 2026, type: "movie", title: "えんとつ町のプペル〜約束の時計台〜", note: "声の出演" },
  { year: 2026, type: "stage", title: "「ラヴ・レターズ」SENDAI PARCO2 10th Anniversary Special", note: "仙台・電力ホール" },

  { year: 2027, type: "movie", title: "劇場版「虎に翼」", note: "公開予定", src: "https://toranitsubasa.toho-movie.jp/" }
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
    h.textContent = `${year}（${year - BIRTH_YEAR}歳）`;
    block.appendChild(h);
    for (const w of works) {
      const row = document.createElement("div");
      row.className = "work";
      row.innerHTML =
        `<span class="tag">${TYPE_LABEL[w.type] || w.type}</span>` +
        `<span class="title"></span>` +
        (w.note ? `<span class="memo">${w.note}</span>` : "");
      row.querySelector(".title").textContent = w.title;
      if (w.src) {
        const a = document.createElement("a");
        a.className = "src";
        a.href = w.src;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = "公式";
        row.insertBefore(a, row.querySelector(".memo") || null);
      }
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

/* 更新情報は最新10件を表示し、残りは details で折りたたむ */
const UPDATES_VISIBLE = 10;

function buildUpdateRow(it) {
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
  return li;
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

  const raw = Array.isArray(data) ? data : (data.items || []);
  const items = raw.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));

  list.innerHTML = "";
  for (const it of items.slice(0, UPDATES_VISIBLE)) list.appendChild(buildUpdateRow(it));
  if (items.length === 0) {
    list.innerHTML = "<li><div></div><div><p class='u-title'>まだ更新はありません。</p></div></li>";
  }

  const more = document.getElementById("updates-more");
  const restList = document.getElementById("updates-rest");
  const rest = items.slice(UPDATES_VISIBLE);
  if (more && restList) {
    restList.innerHTML = "";
    if (rest.length) {
      for (const it of rest) restList.appendChild(buildUpdateRow(it));
      const label = document.getElementById("updates-more-label");
      if (label) label.textContent = `もっと見る（残り${rest.length}件）`;
      more.hidden = false;
    } else {
      more.open = false;
      more.hidden = true;
    }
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

/* 曜日は日曜始まり（Date#getUTCDay と同じ並び） */
const WEEKDAY_JA = ["日", "月", "火", "水", "木", "金", "土"];

function pad2(n) {
  return String(n).padStart(2, "0");
}

/* ブラウザのタイムゾーンに依存せず、JST（UTC+9）の「今日」を返す */
function jstToday() {
  const t = new Date(Date.now() + 9 * 60 * 60 * 1000);
  const y = t.getUTCFullYear();
  const m = t.getUTCMonth() + 1;
  const d = t.getUTCDate();
  return {
    iso: `${y}-${pad2(m)}-${pad2(d)}`,
    y, m, d,
    dow: t.getUTCDay(),
    label: `${y}.${m}.${d} ${WEEKDAY_JA[t.getUTCDay()]}`,
  };
}

function addDays(base, days) {
  const t = new Date(Date.UTC(base.y, base.m - 1, base.d) + days * 86400000);
  const y = t.getUTCFullYear();
  const m = t.getUTCMonth() + 1;
  const d = t.getUTCDate();
  return { iso: `${y}-${pad2(m)}-${pad2(d)}`, y, m, d, dow: t.getUTCDay() };
}

function dateFromIso(iso) {
  const [y, m, d] = String(iso).split("-").map(Number);
  if (!y || !m || !d) return null;
  return { iso: String(iso), y, m, d, dow: isoDow(iso) };
}

function isoDow(iso) {
  const [y, m, d] = String(iso).split("-").map(Number);
  if (!y || !m || !d) return -1;
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/* 「毎週土曜」→ 6、該当なしは -1 */
function weeklyDow(weekly) {
  const m = String(weekly || "").match(/毎週\s*([月火水木金土日])曜/);
  return m ? WEEKDAY_JA.indexOf(m[1]) : -1;
}

/* 「25:15」も含めて時刻を分に直す（並べ替え用） */
function timeMinutes(time) {
  const m = String(time || "").match(/^(\d{1,2}):(\d{2})$/);
  return m ? Number(m[1]) * 60 + Number(m[2]) : 24 * 60 + 1;
}

function shortWhen(d) {
  return `${d.m}.${d.d}（${WEEKDAY_JA[d.dow]}）`;
}

function tvKey(it) {
  return `${it.date || ""}|${it.title || ""}`;
}

/* 表示用の重複判定キー。「連続テレビ小説「虎に翼」総集編 第1・2回」と
   「虎に翼 総集編 第1・2回」のような表記ゆれを同じものとして扱う。 */
function tvDedupeTitle(title) {
  return String(title || "")
    .replace(/[\s\u3000]/g, "")
    .replace(/[「」『』【】（）()［］\[\]:：・,、.!！?？~〜\-–—]/g, "");
}

/* 毎週放送の番組（tv.json / tv_extra.json）が同じ曜日・同じ局であるなら、
   Xで拾った「第5話」のような単発の告知は出さない（同じ時刻に2行並ぶのを防ぐ）。 */
function isCoveredByWeekly(x, base) {
  const dow = weeklyDow(base.weekly);
  if (dow < 0) return false;
  if (isoDow(x.date) !== dow) return false;
  if (base.station && x.station && base.station !== x.station) return false;
  if (base.time && x.time && base.time !== x.time) return false;
  const bt = tvDedupeTitle(base.title);
  const xt = tvDedupeTitle(x.title);
  if (!bt || !xt) return false;
  return xt.includes(bt) || bt.includes(xt);
}

function isSameBroadcast(a, b) {
  if (String(a.date || "").slice(0, 10) !== String(b.date || "").slice(0, 10)) return false;
  const ta = tvDedupeTitle(a.title);
  const tb = tvDedupeTitle(b.title);
  if (!ta || !tb) return false;
  if (ta === tb) return true;
  // 長い方に短い方が丸ごと入っていれば同じ放送とみなす（3文字以下は誤判定しやすいので見ない）
  const [shortT, longT] = ta.length <= tb.length ? [ta, tb] : [tb, ta];
  return shortT.length >= 4 && longT.includes(shortT);
}

/* data/tv.json（自動取得）と data/tv_extra.json（手動で確認した告知）を合成する。
   tv.json は毎朝の tv.py が上書きするため、手動分は別ファイルに置いて表示時に足す。 */
let tvDataPromise = null;
function loadTvData() {
  if (tvDataPromise) return tvDataPromise;
  tvDataPromise = (async () => {
    let base = null;
    let extra = null;
    try {
      const res = await fetch("data/tv.json", { cache: "no-store" });
      if (res.ok) base = await res.json();
    } catch {
      /* file:// など */
    }
    try {
      const res = await fetch("data/tv_extra.json", { cache: "no-store" });
      if (res.ok) extra = await res.json();
    } catch {
      /* 無くても動く */
    }
    if (!base || !base.items || base.items.length === 0) base = tvFallback();

    const items = (Array.isArray(base) ? base : (base.items || [])).slice();
    const seen = new Set(items.map(tvKey));
    for (const it of (extra ? (Array.isArray(extra) ? extra : (extra.items || [])) : [])) {
      const k = tvKey(it);
      if (seen.has(k)) continue;
      seen.add(k);
      items.push(it);
    }
    return { data: base, items };
  })();
  return tvDataPromise;
}

/* data/x_broadcast.json（Xの告知から毎朝の grok_x.py が拾った放送予定）。
   tv_extra.json と同じく表示時に合成するが、こちらは「X告知」バッジを付ける。
   深夜0時台は date=前日 / time=24:xx で入っている（テレビ欄と同じ表記）。 */
let xBroadcastPromise = null;
function loadXBroadcastData() {
  if (xBroadcastPromise) return xBroadcastPromise;
  xBroadcastPromise = (async () => {
    try {
      const res = await fetch("data/x_broadcast.json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const items = Array.isArray(data) ? data : (data.items || []);
        return items
          .filter((b) => b && b.title && b.date)
          .map((b) => ({
            date: String(b.date).slice(0, 10),
            time: b.time || "",
            station: b.station || "",
            title: b.title,
            note: b.note || "",
            url: b.url || "",
            src: b.url || "",
            srcLabel: "X投稿",
            badge: "X告知",
          }));
      }
    } catch {
      /* file:// など、無くても動く */
    }
    return [];
  })();
  return xBroadcastPromise;
}

/* data/stage.json（舞台＝演劇の予定）。手で確認して足すデータで、自動取得はない。
   tv.json と違い毎朝の更新で上書きされない。 */
let stageDataPromise = null;
function loadStageData() {
  if (stageDataPromise) return stageDataPromise;
  stageDataPromise = (async () => {
    try {
      const res = await fetch("data/stage.json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const items = Array.isArray(data) ? data : (data.items || []);
        return items.filter((s) => s && s.title && s.from);
      }
    } catch {
      /* file:// などで読めないときは舞台なしで進む */
    }
    return [];
  })();
  return stageDataPromise;
}

/* 公演の状態: running（会期中）/ future（これから）/ past（終了） */
function stageState(s, today) {
  const from = String(s.from || s.to || "");
  const to = String(s.to || s.from || "");
  if (!from) return "past";
  if (today.iso < from) return "future";
  if (today.iso > to) return "past";
  return "running";
}

/* 会期中で、しかも今日の回があるときだけ「今日の出演情報」に出す（休演日は出さない） */
function todayStageItems(stages, today) {
  const out = [];
  for (const s of stages) {
    if (stageState(s, today) !== "running") continue;
    const sched = s.schedule || {};
    const times = Array.isArray(sched[today.iso]) ? sched[today.iso] : null;
    if (!times && Object.keys(sched).length) continue;
    const timeList = (times && times.length ? times : [s.time]).filter(Boolean);
    const legInfo = s.leg ? `${s.leg} ${formatDate(s.from)}〜${formatDate(s.to)}` : "";
    out.push({
      kind: "stage",
      title: s.title,
      venue: s.venue,
      url: s.url,
      src: s.url,
      srcLabel: "公式",
      badge: "上演中",
      time: timeList.join("・"),
      _sortTime: timeList[0] || "",
      note: [legInfo, s.note].filter(Boolean).join("　"),
    });
  }
  return out;
}

/* 終わっていない公演の「次の1回」。会期中は今日より後の回、これからなら初日以降の回。 */
function nextStageItems(stages, today) {
  const out = [];
  for (const s of stages) {
    const st = stageState(s, today);
    if (st === "past") continue;
    const from = String(s.from);
    const to = String(s.to || s.from);
    const sched = s.schedule || {};
    const lower = st === "future" ? from : addDays(today, 1).iso;
    const dates = Object.keys(sched).filter((d) => d >= lower && d <= to).sort();
    const date = dates[0] || (st === "future" ? from : "");
    if (!date) continue;
    const times = Array.isArray(sched[date]) ? sched[date] : [];
    const time = times[0] || s.time || "";
    out.push({
      kind: "stage",
      title: s.title,
      venue: s.venue,
      url: s.url,
      time,
      _sortTime: time,
      _at: dateFromIso(date),
    });
  }
  return out;
}

/* 出演情報の並び順（時刻順・日時順）。舞台の「13:00・17:00」は最初の時刻で並べる。
   深夜の 24:xx / 26:xx 表記も数値で比べる（"24:10" は 1450分）。 */
function tvByTime(a, b) {
  return timeMinutes(a._sortTime || a.time) - timeMinutes(b._sortTime || b.time);
}
function tvByWhen(a, b) {
  const am = timeMinutes(a._sortTime || a.time);
  const bm = timeMinutes(b._sortTime || b.time);
  return (a._at.iso + String(am).padStart(5, "0"))
    .localeCompare(b._at.iso + String(bm).padStart(5, "0"));
}

/* 局名（テレビ）／「舞台」バッジ＋会場名（舞台）と時刻を1つの行にまとめる */
function appendTvMeta(el, it) {
  if (it.kind === "stage") {
    const kind = document.createElement("span");
    kind.className = "tv-station";
    kind.textContent = "舞台";
    el.appendChild(kind);
    if (it.venue) {
      const v = document.createElement("span");
      v.className = "tv-venue";
      v.textContent = it.venue;
      el.appendChild(v);
    }
    if (it.time) el.appendChild(tvTimeSpan(it.time));
    return;
  }
  if (it.station) {
    const st = document.createElement("span");
    st.className = "tv-station";
    st.textContent = it.station;
    el.appendChild(st);
    if (it.time) el.appendChild(tvTimeSpan(it.time));
    return;
  }
  if (it.time) el.appendChild(tvTimeSpan(it.time, true));
}

/* 「／ 13:00・17:00」が行末でバラけないように1つにまとめる */
function tvTimeSpan(time, bare) {
  const t = document.createElement("span");
  t.className = "tv-time";
  t.textContent = bare ? time : `／ ${time}`;
  return t;
}

function renderTvItem(it, opts) {
  const o = opts || {};
  const li = document.createElement("li");
  li.className = "tv-item";

  const when = document.createElement("div");
  when.className = "tv-when";
  const d = document.createElement("span");
  d.className = "tv-date";
  d.textContent = o.when || (it.date ? formatDate(it.date) : (it.weekly || "—"));
  when.appendChild(d);
  if (it.weekly) {
    const w = document.createElement("span");
    w.className = "tv-week";
    w.textContent = it.weekly;
    when.appendChild(w);
  }
  const badge = o.badge || it.badge;
  if (badge) {
    const b = document.createElement("span");
    b.className = "tv-badge";
    b.textContent = badge;
    when.appendChild(b);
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
  appendTvMeta(meta, it);

  body.append(title);
  if (meta.childNodes.length) body.appendChild(meta);

  if (it.note) {
    const note = document.createElement("p");
    note.className = "tv-note";
    note.textContent = it.note;
    body.appendChild(note);
  }

  if (it.src) {
    const a = document.createElement("a");
    a.className = "tv-src";
    a.href = it.src;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = it.srcLabel || o.srcLabel || "出典";
    body.appendChild(a);
  }

  li.append(when, body);
  return li;
}

async function renderTv() {
  const list = document.getElementById("tv-list");
  const stamp = document.getElementById("tv-updated");
  if (!list) return;

  const { data, items } = await loadTvData();
  const sorted = items
    .slice()
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
  list.innerHTML = "";
  for (const it of sorted) list.appendChild(renderTvItem(it));

  if (stamp) {
    const g = data.generated_at ? new Date(data.generated_at) : null;
    stamp.textContent = g ? formatDate(g.toISOString().slice(0, 10)) : "—";
  }
}

/* ---- 今日の出演情報 ---- */

/* 今日（JST）に該当する放送と、直近の次回予定を
   tv.json + tv_extra.json + x_broadcast.json の合成リストから組み立てる */
function buildTodaySchedule(items) {  const today = jstToday();
  const now = [];
  const next = [];

  for (const it of items) {
    if (!it || !it.title) continue;
    const date = String(it.date || "");
    const dow = weeklyDow(it.weekly);
    const running = !date || date <= today.iso;

    if (dow >= 0 && running) {
      const ahead = (dow - today.dow + 7) % 7;
      if (ahead === 0) {
        now.push(it);
      } else {
        next.push(Object.assign({}, it, { _at: addDays(today, ahead) }));
      }
      continue;
    }
    if (date && date > today.iso) {
      next.push(Object.assign({}, it, { _at: addDays(today, daysBetween(today.iso, date)) }));
      continue;
    }
    if (date && date === today.iso) now.push(it);
  }

  now.sort(tvByTime);
  next.sort(tvByWhen);
  return { today, now, next };
}

function daysBetween(fromIso, toIso) {
  const a = Date.UTC(...fromIso.split("-").map((v, i) => (i === 1 ? Number(v) - 1 : Number(v))));
  const b = Date.UTC(...toIso.split("-").map((v, i) => (i === 1 ? Number(v) - 1 : Number(v))));
  return Math.round((b - a) / 86400000);
}

async function renderToday() {
  const list = document.getElementById("today-list");
  const dateEl = document.getElementById("today-date");
  const nextBox = document.getElementById("today-next");
  const radioEl = document.getElementById("today-radio");
  if (!list) return;

  const { items } = await loadTvData();
  /* Xの告知から拾った放送予定を足す。tv.json / tv_extra.json と同じ放送は出さない。 */
  const xItems = await loadXBroadcastData();
  const combined = items.slice();
  for (const it of xItems) {
    if (combined.some((base) => isSameBroadcast(base, it) || isCoveredByWeekly(it, base))) continue;
    combined.push(it);
  }
  const { today, now, next } = buildTodaySchedule(combined);

  /* テレビの今日の放送に、会期中の舞台を混ぜる */
  const stages = await loadStageData();
  const nowAll = now.concat(todayStageItems(stages, today)).sort(tvByTime);
  /* 次回は同じ公演を各地で何度も並べない（会場ごとの次回は、その会場が次になったとき出す） */
  const seenStage = new Set();
  const nextAll = next
    .concat(nextStageItems(stages, today))
    .sort(tvByWhen)
    .filter((it) => {
      if (it.kind !== "stage") return true;
      if (seenStage.has(it.title)) return false;
      seenStage.add(it.title);
      return true;
    })
    .slice(0, 3);

  if (dateEl) dateEl.textContent = today.label;

  list.innerHTML = "";
  if (nowAll.length) {
    for (const it of nowAll) {
      list.appendChild(renderTvItem(it, { when: shortWhen(today), srcLabel: "告知" }));
    }
  } else {
    const li = document.createElement("li");
    li.className = "today-empty";
    li.textContent = "本日の出演予定はありません。";
    list.appendChild(li);
  }

  if (nextBox) {
    nextBox.innerHTML = "";
    if (nextAll.length) {
      const wrap = document.createElement("div");
      wrap.className = "next-block";
      const head = document.createElement("p");
      head.className = "next-head";
      head.textContent = nowAll.length ? "次回" : "次回の出演予定";
      wrap.appendChild(head);

      const ul = document.createElement("ul");
      ul.className = "next-list";
      for (const it of nextAll) {
        const li = document.createElement("li");
        const when = document.createElement("span");
        when.className = "next-when";
        when.textContent = shortWhen(it._at);
        const body = document.createElement("span");
        body.className = "next-body";
        const meta = document.createElement("span");
        meta.className = it.kind === "stage" ? "next-meta is-stage" : "next-meta";
        appendTvMeta(meta, it);
        body.appendChild(meta);
        if (it.url) {
          const a = document.createElement("a");
          a.href = it.url;
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = it.title;
          body.appendChild(a);
        } else {
          body.appendChild(document.createTextNode(it.title));
        }
        li.append(when, body);
        ul.appendChild(li);
      }
      wrap.appendChild(ul);
      nextBox.appendChild(wrap);
    }
  }

  if (radioEl) {
    const ep = await findTodayPodcast();
    if (ep) {
      radioEl.hidden = false;
      radioEl.innerHTML = "";
      radioEl.appendChild(document.createTextNode(`ラジオ：${ep.show} `));
      if (ep.url) {
        const a = document.createElement("a");
        a.href = ep.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = ep.title;
        radioEl.appendChild(a);
      } else {
        radioEl.appendChild(document.createTextNode(ep.title));
      }
      radioEl.appendChild(document.createTextNode(" が今日配信されました。"));
    }
  }
}

/* ラジオの新着が今日なら1行だけ添える（無ければ何もしない） */
async function findTodayPodcast() {
  const today = jstToday();
  let data = null;
  try {
    const res = await fetch("data/podcasts.json", { cache: "no-store" });
    if (res.ok) data = await res.json();
  } catch {
    return null;
  }
  if (!data) return null;
  const shows = Array.isArray(data) ? data : (data.shows || []);
  for (const show of shows) {
    for (const ep of (show.episodes || [])) {
      if (String(ep.date || "").slice(0, 10) === today.iso) {
        return { show: show.short || show.title, title: ep.title, url: ep.url || "" };
      }
    }
  }
  return null;
}

document.addEventListener("DOMContentLoaded", () => {
  renderTv();
  renderToday();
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

/* ---- CM ---- */

/* 放映期間・商品・出典。所属事務所プロフィールと各社公式サイト、
   オリコン（ニホンモニター調べ）の放映記録をもとにした手動管理。 */
const CMS = [
  {
    period: "2026年7月29日〜", live: true,
    brand: "ダイハツ", product: "ムーヴ キャンバス ストライプス",
    note: "「いいお世話」篇。2026年11月時点で全国放映中",
    src: "https://www.daihatsu.co.jp/cm/move_canbus/index_12.htm"
  },
  {
    period: "2026年7月29日〜", live: true,
    brand: "ダイハツ", product: "ムーヴ キャンバス セオリー",
    note: "「があります」篇。2022年から「ムーヴ キャンバス」シリーズに出演",
    src: "https://www.daihatsu.co.jp/cm/index.htm"
  },
  {
    period: "2026年11月3日〜", live: true,
    brand: "マクドナルド", product: "三角チョコパイ",
    note: "「みんなで収穫祭」篇。マクドナルドには2020年から",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2026年3月17日〜",
    brand: "マクドナルド", product: "夜マック",
    note: "「夜のマックは…倍バーガー」篇。夜マックは2022年から",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2026年6月8日〜",
    brand: "サントリー", product: "ザ・プレミアム・モルツ",
    note: "「プレモル子ちゃん・天体観測」篇",
    src: "https://www.suntory.co.jp/beer/thepremiummalts/index.html"
  },
  {
    period: "2026年7月22日〜",
    brand: "サントリー", product: "WOW! PARK",
    note: "「芸術鑑賞」篇／「ビール工場見学」篇",
    src: "https://www.wowpark.suntory.co.jp/"
  },
  {
    period: "2026年4月14日〜",
    brand: "サントリー", product: "飲むサプリ「ロコモアWATER」「セサミン1000」",
    note: "「飲むサプリ誕生」篇",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2020年〜",
    brand: "サントリー", product: "伊右衛門プラス おいしい糖質対策／健康茶",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2026年〜",
    brand: "サントリー", product: "クラフトボス 世界のTEA",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2026年9月30日〜",
    brand: "ポケモン", product: "Pokémon Trading Card Game Pocket（ポケポケ）",
    note: "「ハイクラスパック MEGA／伊藤沙莉」篇",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2026年9月19日〜",
    brand: "リクルート", product: "スーモカウンター",
    note: "「建てるの味方 登場」篇",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2026年9月7日〜",
    brand: "花王", product: "ビオレ おうちdeエステ ディープクレイ洗顔",
    note: "「ディープクレイ洗顔 誕生」篇",
    src: "https://www.kao.co.jp/biore/lineup/aesthe/"
  },
  {
    period: "2026年〜",
    brand: "花王", product: "ビオレ メイク直しシート",
    src: "https://www.kao.co.jp/biore/lineup/p_retouchsheet/"
  },
  {
    period: "2022年〜",
    brand: "花王", product: "めぐりズム",
    note: "2026年3月27日〜WEB広告「寝つきをよくする」篇",
    src: "https://www.kao.co.jp/megrhythm/"
  },
  {
    period: "2026年4月15日〜",
    brand: "エスビー食品", product: "予約でいっぱいの店のパスタソース",
    note: "「名店の味」篇",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2026年〜",
    brand: "エスエス製薬", product: "アレジオン20",
    src: "https://www.ssp.co.jp/"
  },
  {
    period: "2025年8月21日〜",
    brand: "全国信用金庫協会", product: "信用金庫",
    note: "「“なりきる伊藤さん”」篇／「“給与受け取り”」篇",
    src: "https://www.shinkin.org/"
  },

  /* 過去の出演 */
  {
    period: "2023年〜2025年",
    brand: "カメラのキタムラ",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2021年〜2025年",
    brand: "サントリー", product: "BOSS カフェベース・ティーベース／割るだけBOSS CAFE",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2021年〜2025年",
    brand: "スタジオマリオ",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2022年〜2024年",
    brand: "日本損害保険協会", product: "自賠責保険",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2022年〜2023年",
    brand: "URBAN RESEARCH", product: "UR TECH",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2020年〜2022年",
    brand: "メルカリ",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2020年〜2021年",
    brand: "東京ガス",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2020年〜2021年",
    brand: "TVer",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2022年",
    brand: "サントリー", product: "CRAFT-196℃", note: "ナレーション",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2022年",
    brand: "スマートニュース",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2021年",
    brand: "ピップ", product: "ピップエレキバン",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2019年",
    brand: "大東建託", product: "いい部屋ネット",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2018年",
    brand: "住友生命", product: "1UP×Vitality",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2017年",
    brand: "日清食品", product: "ラ王",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  },
  {
    period: "2003年",
    brand: "小学館", product: "ホームパル",
    src: "https://www.oricon.co.jp/prof/390555/cm/"
  }
];

function buildTimelineRow(opts) {
  const li = document.createElement("li");

  const when = document.createElement("div");
  when.className = "when";
  when.appendChild(document.createTextNode(opts.when));
  if (opts.badge) {
    const b = document.createElement("span");
    b.className = "badge";
    b.textContent = opts.badge;
    when.appendChild(b);
  }

  const body = document.createElement("div");
  body.className = "body";
  const name = document.createElement("p");
  name.className = "name";
  name.textContent = opts.name;
  body.appendChild(name);
  if (opts.meta) {
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = opts.meta;
    body.appendChild(meta);
  }

  li.append(when, body);

  if (opts.src) {
    const a = document.createElement("a");
    a.className = "src";
    a.href = opts.src;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "出典";
    li.appendChild(a);
  }
  return li;
}

function renderCm() {
  const list = document.getElementById("cm-list");
  if (!list) return;
  list.innerHTML = "";
  for (const c of CMS) {
    list.appendChild(buildTimelineRow({
      when: c.period,
      badge: c.live ? "放映中" : "",
      name: c.product ? `${c.brand}「${c.product}」` : c.brand,
      meta: c.note || "",
      src: c.src
    }));
  }
}

/* ---- 雑誌 ---- */

const MAGAZINES = [
  {
    date: "2026年12月21日", badge: "刊行予定",
    title: "完全版「虎に翼」心に響く名言ブック〜連続テレビ小説から劇場版へ紡ぐ言葉の軌跡〜",
    publisher: "ぴあ（ムック）",
    note: "主演インタビュー、劇場版の最新情報を収録",
    src: "https://prtimes.jp/main/html/rd/p/000004524.000011710.html"
  },
  {
    date: "2026年11月4日",
    title: "anan", issue: "2518号",
    publisher: "マガジンハウス",
    note: "舞台「果てない〜甦る母篇〜」インタビュー",
    src: "https://ananweb.jp/categories/entertainment/114795"
  },
  {
    date: "2026年9月24日",
    title: "月刊TVfan", issue: "2026年11月号",
    publisher: "メディアボーイ",
    note: "「俺たちの箱根駅伝」グラビア（大泉洋・山下智久と）",
    src: "https://tvfan.jp/?p=1062745"
  },
  {
    date: "2026年11月号",
    title: "おとなのデジタルTVナビ", issue: "2026年11月号",
    publisher: "東京ニュース通信社",
    note: "掲載",
    src: "https://alpha-agency.com/artist/ito/"
  }
];

function renderMagazines() {
  const list = document.getElementById("magazine-list");
  if (!list) return;
  list.innerHTML = "";
  for (const m of MAGAZINES) {
    const name = m.issue ? `${m.title} ${m.issue}` : m.title;
    const metaBits = [];
    if (m.publisher) metaBits.push(m.publisher);
    if (m.note) metaBits.push(m.note);
    list.appendChild(buildTimelineRow({
      when: m.date,
      badge: m.badge || "",
      name,
      meta: metaBits.join("／"),
      src: m.src
    }));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderCm();
  renderMagazines();
});
