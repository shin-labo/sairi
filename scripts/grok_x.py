#!/usr/bin/env python3
"""
伊藤沙莉 非公式ファンページ — X（Grok）からの最新情報収集

- xAI API の Live Search で X 上の投稿を検索
- 事実情報（放送・発表・報道）だけを抜き出して data/updates.json に追記
- 噂・憶測・プライベート・誹謗は拾わない（プロンプトで明示）

環境変数:
  XAI_API_KEY  xAI の API キー（未設定なら何もせず正常終了）
  GROK_MODEL   使用モデル（既定 grok-4）
  GROK_DAYS    何日分を対象にするか（既定 2）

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
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "updates.json"
SEEN = ROOT / "data" / "seen.json"

JST = timezone(timedelta(hours=9))
API = "https://api.x.ai/v1/responses"
MODEL = os.environ.get("GROK_MODEL", "grok-4.7")
DAYS = int(os.environ.get("GROK_DAYS", "2"))
MAX_PER_RUN = 4
UA = "ito-sairi-fan-page/1.0 (personal fan site updater)"

PROMPT = """X（旧Twitter）で「伊藤沙莉」（女優）について直近{days}日に投稿された情報を調べ、サイトの更新情報に載せる価値があるものだけをJSON配列で返してください。

含めるもの:
- 出演・放送・配信・公開・イベント・受賞・雑誌掲載など、公式発表や報道で確認できる情報
- 番組公式・作品公式・所属事務所・報道アカウントの投稿を優先

含めないもの:
- 未来の放送予定・公開予定（まだ起きていないこと）。今日または過去に起きたこと・発表されたことだけを返す。放送予定はサイトのテレビ出演セクションで扱う
- 噂、憶測、ネガティブな話題、私生活・プライベートの詮索、誹謗中傷
- テレビ・ラジオの放送予定の告知（「今夜放送」「明日朝放送」「再放送」など）。放送予定はサイトの別セクションで扱うので返さない
- 感想だけの投稿、ファンの雑談、転売・グッズ売買
- 同じ内容の重複（1件にまとめる）

出力は次の形式のJSON配列のみ。前置き・説明・コードブロック記号は書かない。
[{{"date":"YYYY-MM-DD","title":"40文字以内の見出し（日本語）","summary":"1文の補足（任意）","url":"該当ポストのURL","handle":"投稿者の@ユーザー名"}}]
date は「その出来事・発表があった日」で、今日より未来の日付は入れないこと。
検索は1回だけ行い、取得する投稿は最大10件に絞ること。該当がなければ [] を返す。"""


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


def call_grok(api_key: str) -> list[dict]:
    now = datetime.now(JST)
    start = now - timedelta(days=DAYS)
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
            {"role": "user", "content": PROMPT.format(days=DAYS)},
        ],
        "tools": [x_tool],
        "max_turns": 1,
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
    return parse_items(extract_text(payload))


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


def parse_items(content: str) -> list[dict]:
    text = content.strip()
    text = re.sub(r"^```(?:json)?\s*|\s*```$", "", text, flags=re.MULTILINE).strip()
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


def main() -> int:
    api_key = os.environ.get("XAI_API_KEY", "").strip()
    if not api_key:
        print("XAI_API_KEY が未設定のため、X収集はスキップしました。")
        return 0

    try:
        items = call_grok(api_key)
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", "replace")[:300]
        print(f"xAI API エラー {e.code}: {detail}", file=sys.stderr)
        return 0
    except Exception as e:  # noqa: BLE001 - 失敗してもサイト更新は止めない
        print(f"X収集に失敗しました: {e}", file=sys.stderr)
        return 0

    if not items:
        print("Xからの新着はありませんでした。")
        return 0

    updates = load_json(DATA, [])
    if isinstance(updates, dict):
        updates = updates.get("items", [])
    seen_raw = load_json(SEEN, {})
    if isinstance(seen_raw, dict):
        seen = {k for k in seen_raw.get("keys", [])}
        seen |= {k for k in seen_raw if k != "keys"}
    else:
        seen = set(seen_raw or [])

    today = datetime.now(JST).date()
    added = 0
    for it in items:
        if added >= MAX_PER_RUN:
            break
        k = key_of(it["url"] or it["title"])
        if k in seen:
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
        print("追加できる新着はありませんでした。")
        return 0

    # 既存データに残っている未来の予定も落とす
    updates = [u for u in updates if (u.get("date") or "")[:10] <= today.isoformat()]
    updates.sort(key=lambda x: x.get("date", ""), reverse=True)
    save_json(DATA, {"generated_at": datetime.now(JST).isoformat(timespec="seconds"), "items": updates[:120]})
    save_json(SEEN, {"keys": sorted(seen)})
    print(f"Xから {added} 件を更新情報に追加しました。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
