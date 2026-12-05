#!/usr/bin/env python3
"""
伊藤沙莉 非公式ファンページ — X（Grok）からの最新情報収集

1回の xAI API 呼び出しで、X 上の投稿を次の2種類に分けて受け取る。

  news        サイトの「更新情報」に載せる、すでに起きた出来事・発表
              → data/updates.json に追記（未来の日付は入れない）
  broadcasts  X で告知された、これから（または今日）の放送・配信・再放送の予定
              → data/x_broadcast.json に追記（サイトの「今日の出演情報」に合成）

深夜0時台〜4時台の放送は「前日の日付＋24:xx」に正規化する（テレビ欄の表記に合わせる）。
例: 12/6 0:10 → date=2026-12-05, time=24:10

環境変数:
  XAI_API_KEY        xAI の API キー（未設定なら何もせず正常終了）
  GROK_MODEL         使用モデル（既定 grok-4.7）
  GROK_DAYS          ニュースの対象日数（既定 2）
  GROK_BROADCAST_DAYS 放送告知を探す日数（既定 10）

標準ライブラリのみ。
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "updates.json"
BROADCASTS = ROOT / "data" / "x_broadcast.json"
SEEN = ROOT / "data" / "seen.json"

JST = timezone(timedelta(hours=9))
API = "https://api.x.ai/v1/responses"
MODEL = os.environ.get("GROK_MODEL", "grok-4.7")
DAYS = int(os.environ.get("GROK_DAYS", "2"))
BROADCAST_DAYS = int(os.environ.get("GROK_BROADCAST_DAYS", "10"))
MAX_PER_RUN = 4
MAX_BROADCASTS_PER_RUN = 10
BROADCAST_KEEP_DAYS = 30
UA = "ito-sairi-fan-page/1.0 (personal fan site updater)"

PROMPT = """X（旧Twitter）で「伊藤沙莉」（女優）の出演情報を調べ、次の2種類に分けてJSONオブジェクトで返してください。
伊藤沙莉の名前が入っていない投稿でも、出演番組・作品の公式アカウントや報道による放送告知は対象に含めること（番組名の例: 虎に翼、俺たちの箱根駅伝、ペンション・恋は桃色、山田轟法律事務所、果てない〜甦る母篇〜、十二単衣を着た悪魔）。検索語は「伊藤沙莉」だけでなく、これらの番組名や「再放送」「総集編」「今夜」「放送」なども使うこと。

1) news — サイトの「更新情報」に載せる、直近{days}日に起きた出来事・発表（放送された、公開された、受賞した、雑誌が出た等）。
   - 今日または過去に起きたこと・発表されたことだけ。未来の予定は入れない。
   - これからの放送・配信の告知（今夜放送・再放送・総集編など）は news に入れず、broadcasts 側に分ける。
   - date は出来事があった日（今日以前）。
   - 形式: {{"date":"YYYY-MM-DD","title":"40文字以内の見出し（日本語）","summary":"1文の補足（任意）","url":"該当ポストのURL","handle":"投稿者の@ユーザー名"}}

2) broadcasts — 直近{bdays}日にXで告知された、今日またはこれからの放送・配信・再放送の予定。
   - 番組公式・作品公式・所属事務所・報道アカウントの告知を対象にする。
   - 放送日が未来でもよい（むしろ未来の予定を拾うのが目的）。
   - 総集編・再放送・特別編・配信解禁も「放送・配信の予定」として拾う（例: 「虎に翼 総集編 第1・2回 12/6 0:10 NHK総合」）。
   - 形式: {{"date":"YYYY-MM-DD","time":"HH:MM","station":"局名","title":"番組名（40文字以内）","note":"補足（任意）","url":"告知ポストのURL","handle":"投稿者の@ユーザー名"}}

日時の決まり（broadcasts）:
- date は「2026-12-05」の形式（年を省略しない）。すべて日本時間（JST）として解釈する。
- 「今夜」「明日朝」「12/6 0:10」「土曜深夜」などの言い方から、放送日と開始時刻を分かる範囲で決める。
- 深夜0時台〜4時台の放送は「前日の日付＋24:xx」に直す（テレビ欄の表記に合わせる）。
  例: 12月6日 0:10 → date=2026-12-05, time=24:10 ／ 12月6日 2:30 → date=2026-12-05, time=26:30
- 局名は分かる範囲で短い表記にする（「NHK総合」「NHKBS」「NTV」「CX」「EX」「TBS」「テレビ東京」など）。配信だけならサービス名（例「U-NEXT」）。
- 分からない項目は空文字 "" にする（date と title は必須）。
- url はその告知ポストのURL。同じ放送を何度も告知している場合は1件にまとめ、最も新しいポストのURLを返す。

含めないもの（news・broadcasts 共通）:
- 噂、憶測、ネガティブな話題、私生活・プライベートの詮索、誹謗中傷
- 感想だけの投稿、ファンの雑談、転売・グッズ売買
- 同じ内容の重複（1件にまとめる）

出力は次の形のJSONオブジェクトのみ。前置き・説明・コードブロック記号は書かない。
{{"news":[...],"broadcasts":[...]}}
該当がなければ空配列にする。検索は必要に応じて複数回行ってよいが、取得する投稿は合計20件までに絞ること。"""


def load_json(path: Path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return default


def save_json(path: Path, obj) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def key_of(text: str) -> str:
    return hashlib.sha1(text.strip().lower().encode("utf-8")).hexdigest()[:16]


def call_grok(api_key: str) -> dict:
    now = datetime.now(JST)
    start = now - timedelta(days=max(DAYS, BROADCAST_DAYS))
    x_tool = {
        "type": "x_search",
        "from_date": start.strftime("%Y-%m-%d"),
        "to_date": now.strftime("%Y-%m-%d"),
    }
    handles = [h.strip().lstrip("@") for h in os.environ.get("GROK_HANDLES", "").split(",") if h.strip()]
    if handles:
        x_tool["allowed_x_handles"] = handles[:20]

    body = {
        "model": MODEL,
        "input": [
            {
                "role": "system",
                "content": "あなたは芸能情報の事実確認が得意なリサーチャーです。推測を書かず、根拠のある情報だけを返します。",
            },
            {"role": "user", "content": PROMPT.format(days=DAYS, bdays=BROADCAST_DAYS)},
        ],
        "tools": [x_tool],
        "max_turns": 3,
        "temperature": 0.1,
    }
    req = urllib.request.Request(
        API,
        data=json.dumps(body).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
            "User-Agent": UA,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=180) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    usage = payload.get("usage") or {}
    if usage:
        print("usage:", json.dumps(usage, ensure_ascii=False))
    return parse_result(extract_text(payload), now.date())


def extract_text(payload: dict) -> str:
    """Responses API・chat completions のどちらの形でも本文を取り出す。"""
    if isinstance(payload.get("output_text"), str):
        return payload["output_text"]
    chunks = []
    for item in payload.get("output", []) or []:
        for part in item.get("content", []) or []:
            if part.get("type") in ("output_text", "text") and part.get("text"):
                chunks.append(part["text"])
    if chunks:
        return "\n".join(chunks)
    try:
        return payload["choices"][0]["message"]["content"]
    except (KeyError, IndexError, TypeError):
        return ""


def strip_fence(content: str) -> str:
    text = content.strip()
    return re.sub(r"^```(?:json)?\s*|\s*```$", "", text, flags=re.MULTILINE).strip()


def parse_result(content: str, today: "date | None" = None) -> dict:
    """{"news": [...], "broadcasts": [...]} を返す。配列だけ返ってきたら news として扱う。"""
    today = today or datetime.now(JST).date()
    text = strip_fence(content)
    start, end = text.find("{"), text.rfind("}")
    if start != -1 and end != -1:
        try:
            obj = json.loads(text[start : end + 1])
        except json.JSONDecodeError:
            obj = None
        if isinstance(obj, dict) and ("news" in obj or "broadcasts" in obj):
            return {
                "news": parse_items(obj.get("news")),
                "broadcasts": parse_broadcasts(obj.get("broadcasts"), today),
            }
    # 旧形式（配列のみ）への保険
    return {"news": parse_items(content), "broadcasts": []}


def parse_items(content) -> list[dict]:
    """news（更新情報）側。従来どおり。リストを直接渡してもよい。"""
    if isinstance(content, list):
        items = content
    else:
        text = strip_fence(str(content))
        start, end = text.find("["), text.rfind("]")
        if start == -1 or end == -1:
            return []
        try:
            items = json.loads(text[start : end + 1])
        except json.JSONDecodeError:
            return []
    out = []
    for it in items if isinstance(items, list) else []:
        if not isinstance(it, dict):
            continue
        title = str(it.get("title", "")).strip()
        if not title:
            continue
        out.append(
            {
                "date": str(it.get("date", "")).strip()[:10],
                "title": title[:80],
                "summary": str(it.get("summary", "")).strip()[:160],
                "url": str(it.get("url", "")).strip(),
                "handle": str(it.get("handle", "")).strip().lstrip("@"),
            }
        )
    return out


# 局名の表記ゆれをサイト側の短い表記に寄せる（分かる範囲だけ）
STATION_ALIASES = {
    "日本テレビ": "NTV",
    "日テレ": "NTV",
    "フジテレビ": "CX",
    "テレビ朝日": "EX",
    "テレビ東京": "TX",
    "TBSテレビ": "TBS",
    "NHK": "NHK総合",
    "NHK総合テレビ": "NHK総合",
    "NHK Eテレ": "Eテレ",
    "NHK教育": "Eテレ",
    "NHK BS": "NHKBS",
    "NHKBS4K": "NHKBS",
    "NHK BSプレミアム": "NHKBS",
    "NHK BS4K": "NHKBS",
}


def parse_date_loose(date_str: str, today: "date"):
    """YYYY-MM-DD / YYYY/MM/DD / 12/6 / 12月6日 などを date に。年が無ければ今年（またぎは翌年）。"""
    s = str(date_str or "").strip()
    m = re.match(r"^(\d{4})\s*[-/年.]\s*(\d{1,2})\s*[-/月.]\s*(\d{1,2})", s)
    has_year = bool(m)
    if not m:
        m = re.match(r"^(\d{1,2})\s*[-/月.]\s*(\d{1,2})", s)
    if not m:
        return None
    try:
        if has_year:
            return date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
        d = date(today.year, int(m.group(1)), int(m.group(2)))
    except ValueError:
        return None
    # 年を省いた日付が半年前より過去なら翌年（12月→1月のまたぎ）
    if (today - d).days > 180:
        try:
            d = date(d.year + 1, d.month, d.day)
        except ValueError:
            return None
    return d


def normalize_when(date_str: str, time_str: str, today: "date") -> tuple[str, str]:
    """深夜0〜4時台を「前日の日付＋24:xx」に直す。日付が読めなければ ("", "")。"""
    d = parse_date_loose(date_str, today)
    if d is None:
        return "", ""
    m = re.match(r"^(\d{1,2}):(\d{2})$", str(time_str or "").strip())
    if not m:
        return d.strftime("%Y-%m-%d"), ""
    hour, minute = int(m.group(1)), int(m.group(2))
    if minute > 59:
        return "", ""
    if hour >= 24:
        # すでに「25:15」のような表記。日付は前日のものとして受け取る
        return d.strftime("%Y-%m-%d"), f"{hour:02d}:{minute:02d}"
    if hour <= 4:
        # 0:10 は「その日の未明」＝前日の深夜。テレビ欄に合わせて前日＋24:xxへ
        d = d - timedelta(days=1)
        hour += 24
    return d.strftime("%Y-%m-%d"), f"{hour:02d}:{minute:02d}"


def parse_broadcasts(raw, today: "date") -> list[dict]:
    """broadcasts 側。日時をJST前提で正規化し、date+title が揃うものだけ返す。"""
    out = []
    for it in raw if isinstance(raw, list) else []:
        if not isinstance(it, dict):
            continue
        title = str(it.get("title", "")).strip()
        if not title:
            print("broadcast dropped (title なし):", json.dumps(it, ensure_ascii=False)[:200], file=sys.stderr)
            continue
        date_s, time_s = normalize_when(
            str(it.get("date", "")).strip(),
            str(it.get("time", "")).strip(),
            today,
        )
        if not date_s:
            print("broadcast dropped (date 不明):", json.dumps(it, ensure_ascii=False)[:200], file=sys.stderr)
            continue
        station = str(it.get("station", "")).strip()[:24]
        station = STATION_ALIASES.get(station, station)
        url = str(it.get("url", "")).strip()
        out.append(
            {
                "date": date_s,
                "time": time_s,
                "station": station,
                "title": title[:80],
                "note": str(it.get("note", "")).strip()[:160],
                "url": url,
                "handle": str(it.get("handle", "")).strip().lstrip("@"),
            }
        )
    return out


def broadcast_keys(it: dict) -> set[str]:
    """重複判定キー。URL が同じなら同じ告知、URL が違っても date+title が同じなら同じ放送。"""
    keys = set()
    url = re.sub(r"[?#].*$", "", str(it.get("url", ""))).rstrip("/").lower()
    if url:
        keys.add(f"url:{url}")
    keys.add(f"dt:{it.get('date', '')}|{it.get('title', '')}")
    return keys


def broadcast_date(it: dict):
    try:
        return datetime.strptime(str(it.get("date", ""))[:10], "%Y-%m-%d").date()
    except ValueError:
        return None


def merge_broadcasts(new_items: list[dict], today) -> tuple[list[dict], int]:
    """既存の data/x_broadcast.json と突き合わせて追記分を返す。

    同じ URL の告知はもちろん、別アカウントの別ポストでも date+title が同じなら1件にまとめる。
    """
    data = load_json(BROADCASTS, None)
    if isinstance(data, dict):
        existing = data.get("items", []) or []
    elif isinstance(data, list):
        existing = data
    else:
        existing = []

    seen = set()
    for it in existing:
        if isinstance(it, dict):
            seen |= broadcast_keys(it)

    added = []
    for it in new_items:
        d = broadcast_date(it)
        if d is None:
            continue
        if (today - d).days > BROADCAST_KEEP_DAYS:
            continue
        ks = broadcast_keys(it)
        if ks & seen:
            continue
        seen |= ks
        added.append(it)
        if len(added) >= MAX_BROADCASTS_PER_RUN:
            break

    merged = added + [it for it in existing if isinstance(it, dict)]
    # 30日より古い項目は落とす / 重複もここで一掃
    kept, seen2 = [], set()
    for it in merged:
        d = broadcast_date(it)
        if d is None or (today - d).days > BROADCAST_KEEP_DAYS:
            continue
        ks = broadcast_keys(it)
        if ks & seen2:
            continue
        seen2 |= ks
        kept.append(it)
    kept.sort(key=lambda x: (x.get("date", ""), x.get("time", "")))
    return kept, len(added)


def apply_news(items: list[dict], today) -> int:
    """news を data/updates.json に追記する（従来のルールを維持）。"""
    updates = load_json(DATA, [])
    if isinstance(updates, dict):
        updates = updates.get("items", [])
    seen_raw = load_json(SEEN, {})
    if isinstance(seen_raw, dict):
        seen = {k for k in seen_raw.get("keys", [])}
        seen |= {k for k in seen_raw if k != "keys"}
    else:
        seen = set(seen_raw or [])

    added = 0
    announcement = re.compile(r"放送|再放送|オンエア|今夜|明日|初回|最終回")
    for it in items:
        if added >= MAX_PER_RUN:
            break
        k = key_of(it["url"] or it["title"])
        if k in seen:
            continue
        if announcement.search(it["title"]):
            # 放送告知は x_broadcast.json 側で扱うので、更新情報には入れない
            continue
        try:
            d = datetime.strptime(it["date"], "%Y-%m-%d").date()
        except ValueError:
            d = today
        if d > today:
            # 未来の放送予定は更新情報に載せない（念のための保険）
            continue
        if (today - d).days > DAYS + 3:
            continue
        source = f"X @{it['handle']}" if it.get("handle") else "X"
        entry = {
            "date": d.strftime("%Y-%m-%d"),
            "title": it["title"],
            "source": source,
            "url": it["url"] or "https://x.com/search?q=%E4%BC%8A%E8%97%A4%E6%B2%99%E8%8E%89",
        }
        if it.get("summary"):
            entry["note"] = it["summary"]
        updates.append(entry)
        seen.add(k)
        added += 1

    if not added:
        return 0

    # 既存データに残っている未来の予定も落とす
    updates = [u for u in updates if (u.get("date") or "")[:10] <= today.isoformat()]
    updates.sort(key=lambda x: x.get("date", ""), reverse=True)
    save_json(DATA, {"generated_at": datetime.now(JST).isoformat(timespec="seconds"), "items": updates[:120]})
    save_json(SEEN, {"keys": sorted(seen)})
    return added


def main() -> int:
    api_key = os.environ.get("XAI_API_KEY", "").strip()
    if not api_key:
        print("XAI_API_KEY が未設定のため、X収集はスキップしました。")
        return 0

    try:
        result = call_grok(api_key)
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", "replace")[:300]
        print(f"xAI API エラー {e.code}: {detail}", file=sys.stderr)
        return 0
    except Exception as e:  # noqa: BLE001 - 失敗してもサイト更新は止めない
        print(f"X収集に失敗しました: {e}", file=sys.stderr)
        return 0

    today = datetime.now(JST).date()
    news = result.get("news", [])
    broadcasts = result.get("broadcasts", [])
    print(f"Grok応答: news {len(news)}件 / broadcasts {len(broadcasts)}件")

    added_news = apply_news(news, today)
    if added_news:
        print(f"Xから {added_news} 件を更新情報に追加しました。")
    else:
        print("更新情報に追加できる新着はありませんでした。")

    if not broadcasts:
        # 告知が0件のときは data/x_broadcast.json を空で上書きしない
        print("Xからの放送告知はありませんでした（x_broadcast.json は変更しません）。")
        return 0

    kept, added_bc = merge_broadcasts(broadcasts, today)
    if not added_bc:
        print(f"放送告知 {len(broadcasts)} 件はすべて登録済みでした。")
        return 0

    save_json(
        BROADCASTS,
        {"generated_at": datetime.now(JST).isoformat(timespec="seconds"), "items": kept},
    )
    print(f"Xから {added_bc} 件の放送告知を x_broadcast.json に追加しました。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
