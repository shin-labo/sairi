#!/usr/bin/env python3
"""
伊藤沙莉 非公式ファンページ — 更新情報の自動収集

- config/feeds.json のRSS/Atomを取得
- キーワードで絞り込み、重複を除外
- data/updates.json に追記（新しい順）
- 環境変数 DISCORD_WEBHOOK があれば、新着をDiscordへ通知

外部ライブラリは使いません（Python 3.9+ 標準ライブラリのみ）。
"""

from __future__ import annotations

import hashlib
import html
import json
import os
import re
import sys
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "updates.json"
SEEN = ROOT / "data" / "seen.json"
CONFIG = ROOT / "config" / "feeds.json"
JST = timezone(timedelta(hours=9))
MAX_ITEMS = 120
MAX_PER_RUN = 10
UA = "ito-sairi-fan-page/1.0 (personal fan site updater)"


def load_json(path: Path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return default


def save_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/rss+xml, application/xml, text/xml, */*"})
    with urllib.request.urlopen(req, timeout=25) as res:
        return res.read()


def text_of(el) -> str:
    return re.sub(r"\s+", " ", "".join(el.itertext())).strip() if el is not None else ""


def strip_tags(s: str) -> str:
    s = re.sub(r"<[^>]+>", " ", s)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def parse_feed(raw: bytes):
    """RSS 2.0 / Atom の両方をゆるく読む。"""
    root = ET.fromstring(raw)
    items = []
    for item in root.iter():
        tag = item.tag.split("}")[-1].lower()
        if tag not in ("item", "entry"):
            continue
        title = link = desc = date = ""
        for child in item:
            name = child.tag.split("}")[-1].lower()
            if name == "title":
                title = text_of(child)
            elif name == "link":
                link = (child.get("href") or text_of(child) or "").strip()
            elif name in ("description", "summary", "content"):
                desc = desc or text_of(child)
            elif name in ("pubdate", "published", "updated", "date"):
                date = date or text_of(child)
        if title and link:
            items.append({"title": strip_tags(title), "url": link, "summary": strip_tags(desc)[:180], "date": date})
    return items


def to_jst_date(value: str) -> str:
    if not value:
        return datetime.now(JST).date().isoformat()
    try:
        dt = parsedate_to_datetime(value)
    except (TypeError, ValueError):
        try:
            dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
        except ValueError:
            return datetime.now(JST).date().isoformat()
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(JST).date().isoformat()


def title_key(title: str) -> str:
    t = re.sub(r"\s*-\s*[^-]{0,40}$", "", title or "")
    t = re.sub(r"[\s　、。・,.!！?？\[\]（）()「」『』\"'’“”…ー-]+", "", t)
    return t[:40]


def key_of(url: str) -> str:
    norm = re.sub(r"[?#].*$", "", url.strip().lower())
    return hashlib.sha1(norm.encode("utf-8")).hexdigest()


def matches(text: str, keywords) -> bool:
    return any(k in text for k in keywords)


def notify_discord(webhook: str, item: dict) -> None:
    payload = {
        "content": f"**{item['title']}**\n{item.get('source', '')} {item['date']}\n{item['url']}"
    }
    req = urllib.request.Request(
        webhook,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "User-Agent": UA},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as res:
            res.read()
    except urllib.error.URLError as exc:
        print(f"[warn] Discord通知に失敗: {exc}", file=sys.stderr)


def main() -> int:
    cfg = load_json(CONFIG, {})
    keywords = cfg.get("keywords", ["伊藤沙莉"])
    exclude = cfg.get("exclude", [])
    sources = cfg.get("sources", [])

    store = load_json(DATA, [])
    if isinstance(store, dict):
        store = store.get("items", [])
    items_in = store if isinstance(store, list) else []
    seen_raw = load_json(SEEN, {})
    if isinstance(seen_raw, dict):
        seen = set(seen_raw.get("keys", []))
        seen |= {k for k in seen_raw if k != "keys"}
    else:
        seen = set(seen_raw or [])
    seen |= {key_of(i["url"]) for i in items_in if i.get("url")}
    title_seen = {title_key(i.get("title", "")) for i in items_in}
    today = datetime.now(JST).date().isoformat()

    added = []
    for src in sources:
        if len(added) >= MAX_PER_RUN:
            break
        try:
            raw = fetch(src["url"])
            entries = parse_feed(raw)
        except (urllib.error.URLError, ET.ParseError, ValueError) as exc:
            print(f"[warn] {src.get('name', src['url'])} の取得に失敗: {exc}", file=sys.stderr)
            continue

        for entry in entries:
            blob = f"{entry['title']} {entry['summary']}"
            if not src.get("trust_all") and not matches(blob, keywords):
                continue
            if any(x in entry["title"] for x in exclude):
                continue
            # 未来の放送予定は更新情報に載せない（テレビ出演セクション側で扱う）
            entry_date = to_jst_date(entry.get("date", ""))
            if entry_date > today:
                continue
            k = key_of(entry["url"])
            tkey = title_key(entry["title"])
            if k in seen or tkey in title_seen:
                continue
            seen.add(k)
            title_seen.add(tkey)
            title = entry["title"][:160]
            source = src.get("name", "")
            # Googleニュースは「見出し - 媒体名」の形なので、媒体名を出典側へ移す
            if "Google" in source:
                m = re.match(r"^(.*?)\s+-\s+([^-]{2,30})$", title)
                if m:
                    title, media = m.group(1), m.group(2).strip()
                    source = f"{source}（{media}）"
            item = {
                "date": entry_date,
                "title": title,
                "source": source,
                "url": entry["url"],
            }
            if entry.get("summary"):
                item["summary"] = entry["summary"]
            added.append(item)
            if len(added) >= MAX_PER_RUN:
                break

    items = added + items_in
    # 既存データに残っている未来の予定も落とす（方針: 未来の放送は更新情報に載せない）
    dropped = [i for i in items if (i.get("date") or "") > today]
    if dropped:
        print(f"未来の予定 {len(dropped)} 件を除外しました", file=sys.stderr)
    items = [i for i in items if (i.get("date") or "") <= today]
    items.sort(key=lambda i: (i.get("date", ""), i.get("title", "")), reverse=True)
    items = items[:MAX_ITEMS]

    save_json(DATA, {"generated_at": datetime.now(JST).isoformat(timespec="seconds"), "items": items})
    save_json(SEEN, {"keys": sorted(seen)})

    webhook = os.environ.get("DISCORD_WEBHOOK", "").strip()
    if webhook:
        for item in reversed(added[:10]):
            notify_discord(webhook, item)

    print(f"新着 {len(added)} 件 / 合計 {len(items)} 件")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
