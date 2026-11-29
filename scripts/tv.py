#!/usr/bin/env python3
"""
伊藤沙莉 非公式ファンページ — テレビ出演情報の取得

所属事務所の公式ページの「テレビ」欄を読み取り、data/tv.json に保存します。
番組名・放送局・日時といった事実情報のみを扱い、本文や画像は取得しません。

外部ライブラリは使いません（Python 3.9+ 標準ライブラリのみ）。
"""

from __future__ import annotations

import json
import re
import sys
import urllib.request
import urllib.error
from datetime import datetime, timezone, timedelta
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "tv.json"
SOURCE_URL = "https://alpha-agency.com/artist/ito/"
SOURCE_NAME = "所属事務所 公式"
JST = timezone(timedelta(hours=9))
UA = "ito-sairi-fan-page/1.0 (personal fan site updater)"

STATIONS = [
    "NHKBS4K", "NHKBS", "NHK総合", "NHK Eテレ", "NHK",
    "NTV", "CX", "TBS", "EX", "TX",
    "日本テレビ", "フジテレビ", "TBSテレビ", "テレビ朝日", "テレビ東京",
    "BS日テレ", "BS朝日", "BS-TBS", "BSテレ東", "BSフジ", "WOWOW", "TOKYO MX",
]

DATE_RE = re.compile(r"(\d{4})年\s*(\d{1,2})月\s*(\d{1,2})日")
TIME_RE = re.compile(r"(\d{1,2}:\d{2})")
WEEKLY_RE = re.compile(r"毎週([月火水木金土日])曜")
QUOTED_RE = re.compile(r"[「『](.+?)[」』]")


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html"})
    with urllib.request.urlopen(req, timeout=25) as res:
        return res.read().decode("utf-8", errors="replace")


def clean(fragment: str) -> str:
    text = re.sub(r"<br\s*/?>", "\n", fragment, flags=re.I)
    text = re.sub(r"<[^>]+>", "", text)
    text = unescape(text).replace("\u3000", " ")
    return "\n".join(line.strip() for line in text.splitlines() if line.strip())


def tv_block(html: str) -> str:
    """<h3>テレビ</h3> の直後の div.pack を切り出す。"""
    m = re.search(r"<h3[^>]*>\s*テレビ\s*</h3>(.*?)(?:<h3|<div class=\"block\"|</div>\s*</div>\s*</div>)", html, re.S)
    return m.group(1) if m else ""


def parse_entry(chunk: str) -> dict | None:
    text = clean(chunk)
    if not text:
        return None

    lines = [ln for ln in text.splitlines()]
    head = lines[0]
    body = " ".join(lines[1:]) if len(lines) > 1 else ""

    date = ""
    dm = DATE_RE.search(head)
    if dm:
        y, mo, d = dm.groups()
        date = f"{int(y):04d}-{int(mo):02d}-{int(d):02d}"

    time_value = ""
    tm = TIME_RE.search(head)
    if tm:
        time_value = tm.group(1)
    weekly = WEEKLY_RE.search(head)

    station = next((st for st in STATIONS if st in head), "")
    if not station:
        for line in lines[1:]:
            if line.startswith("※"):
                break
            found = next((st for st in STATIONS if st in line), "")
            if found:
                station = found
                break

    title = ""
    qm = QUOTED_RE.search(body) or QUOTED_RE.search(head)
    if qm:
        title = qm.group(1)
    elif station:
        # 「NTV『番組名』」の形が崩れている場合は局名以降を使う
        after = body.split(station, 1)[-1].strip(" 　「」『』、,")
        title = after.split("　")[0].split(" ")[0][:60]

    note = ""
    nm = re.search(r"※\s*(.+)", text)
    if nm:
        note = nm.group(1).strip()

    link = ""
    lm = re.search(r'href="([^"]+)"', chunk)
    if lm:
        link = lm.group(1)

    if not title:
        return None

    return {
        "date": date,
        "time": time_value,
        "weekly": f"毎週{weekly.group(1)}曜" if weekly else "",
        "station": station or "—",
        "title": title,
        "note": note,
        "url": link,
    }


def main() -> int:
    try:
        html = fetch(SOURCE_URL)
    except (urllib.error.URLError, ValueError) as exc:
        print(f"[warn] 公式ページの取得に失敗: {exc}", file=sys.stderr)
        return 1

    block = tv_block(html)
    chunks = re.findall(r"<p>(.*?)</p>", block, re.S)
    items = []
    seen = set()
    for chunk in chunks:
        entry = parse_entry(chunk)
        if not entry:
            continue
        key = (entry["title"], entry["date"], entry["station"])
        if key in seen:
            continue
        seen.add(key)
        items.append(entry)

    if not items:
        print("[warn] テレビ欄を解析できなかったため、既存のデータを残します", file=sys.stderr)
        return 1

    items.sort(key=lambda e: e["date"] or "9999-12-31")
    payload = {
        "generated_at": datetime.now(JST).isoformat(timespec="seconds"),
        "source": SOURCE_NAME,
        "source_url": SOURCE_URL,
        "items": items,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"テレビ出演 {len(items)} 件を保存")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
