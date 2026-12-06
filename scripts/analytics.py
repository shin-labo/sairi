#!/usr/bin/env python3
"""アクセス数を Cloudflare Web Analytics から取り、data/analytics.json に保存する。

GitHub Actions から毎日実行する。トークンは環境変数 CF_API_TOKEN（リポジトリのシークレット）。
- 直近7日と、その前7日の PV・訪問者、ページ・流入元・国・端末の内訳
- 日別の推移（既存の data/analytics.json とマージし、まえの値は新しい取得で上書き）
"""
import json
import os
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone

ACCOUNT_ID = os.environ.get("CF_ACCOUNT_ID", "469be6cb98007879b6f77513188d906a")
SITE_TAG = os.environ.get("CF_SITE_TAG", "cf39a30e9dfd4b449bc0ebf2a6483fcc")
PATH_PREFIX = "/sairi"
OUT = "data/analytics.json"
API = "https://api.cloudflare.com/client/v4"
GQL = API + "/graphql"
KEEP_DAYS = 400


def gql(token, query, variables):
    req = urllib.request.Request(
        GQL,
        data=json.dumps({"query": query, "variables": variables}).encode(),
        headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=45) as r:
        d = json.loads(r.read().decode())
    if d.get("errors"):
        raise RuntimeError(json.dumps(d["errors"], ensure_ascii=False)[:400])
    acc = (d.get("data") or {}).get("viewer", {}).get("accounts") or []
    if not acc:
        raise RuntimeError("account not found in response")
    return acc[0]


def iso(dt):
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def fetch(token, start, end, breakdowns):
    base = "filter:{siteTag:$site,bot:0,requestPath_like:$pfx,datetime_geq:$s,datetime_leq:$e}"
    parts = [
        'byDate: rumPageloadEventsAdaptiveGroups(limit:1000, %s, orderBy:[count_DESC]){ count sum{visits} dimensions{ date } }' % base
    ]
    if breakdowns:
        parts += [
            'byPath: rumPageloadEventsAdaptiveGroups(limit:20, %s, orderBy:[count_DESC]){ count dimensions{ requestPath } }' % base,
            'byRef: rumPageloadEventsAdaptiveGroups(limit:12, %s, orderBy:[count_DESC]){ count dimensions{ refererHost } }' % base,
            'byCountry: rumPageloadEventsAdaptiveGroups(limit:6, %s, orderBy:[count_DESC]){ count dimensions{ countryName } }' % base,
            'byDevice: rumPageloadEventsAdaptiveGroups(limit:6, %s, orderBy:[count_DESC]){ count dimensions{ deviceType } }' % base,
        ]
    q = "query($acct:String!,$site:String!,$pfx:String!,$s:Time!,$e:Time!){viewer{accounts(filter:{accountTag:$acct}){ %s }}}" % " ".join(parts)
    return gql(token, q, {"acct": ACCOUNT_ID, "site": SITE_TAG, "pfx": PATH_PREFIX + "%",
                          "s": iso(start), "e": iso(end)})


def rows(acc, key, dimname):
    out = []
    for g in acc.get(key) or []:
        dim = g.get("dimensions") or {}
        out.append({"name": dim.get(dimname) or "", "count": int(g.get("count") or 0)})
    return [r for r in out if r["count"] > 0]


def main():
    token = (os.environ.get("CF_API_TOKEN") or "").strip()
    if not token:
        raise SystemExit("CF_API_TOKEN がありません")

    now = datetime.now(timezone.utc)
    cur = fetch(token, now - timedelta(days=7), now, True)
    prev = fetch(token, now - timedelta(days=14), now - timedelta(days=7), False)

    daily = {}
    for g in cur.get("byDate") or []:
        d = (g.get("dimensions") or {}).get("date")
        if d:
            daily[d] = {"pv": int(g.get("count") or 0),
                        "visits": int((g.get("sum") or {}).get("visits") or 0)}

    path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), OUT)
    old = {}
    if os.path.exists(path):
        try:
            with open(path, encoding="utf-8") as f:
                old = json.load(f)
        except (OSError, ValueError):
            old = {}
    merged = dict(old.get("daily") or {})
    merged.update(daily)
    cutoff = (now - timedelta(days=KEEP_DAYS)).strftime("%Y-%m-%d")
    merged = {k: v for k, v in sorted(merged.items()) if k >= cutoff}

    def tot(a):
        pv = sum(int(g.get("count") or 0) for g in a.get("byDate") or [])
        vs = sum(int((g.get("sum") or {}).get("visits") or 0) for g in a.get("byDate") or [])
        return pv, vs

    pv, vs = tot(cur)
    pv0, vs0 = tot(prev)

    out = {
        "updated": now.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "site": "shin-labo.github.io/sairi",
        "window": [(now - timedelta(days=7)).strftime("%Y-%m-%d"), now.strftime("%Y-%m-%d")],
        "week": {"pv": pv, "visits": vs},
        "prev_week": {"pv": pv0, "visits": vs0},
        "paths": rows(cur, "byPath", "requestPath"),
        "referers": rows(cur, "byRef", "refererHost"),
        "countries": rows(cur, "byCountry", "countryName"),
        "devices": rows(cur, "byDevice", "deviceType"),
        "daily": merged,
    }
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1, sort_keys=False)
        f.write("\n")
    print(f"analytics: {pv} PV / {vs} visits (prev {pv0}/{vs0}), {len(merged)} days")


if __name__ == "__main__":
    main()
