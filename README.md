# Bro Pocket TEST — Mood A

Independent test deployment: https://mimimoremore.github.io/bro-pocket-test/

- Built from an isolated snapshot of the current Watch_IO working source. This TEST release applies Mood A and the two Hidden Gift foods below; production is unchanged.
- Storage: `watchio-test:nvs:*`, device identity: `watchio-test:device-id`.
- Backups use `watchio-test-save`; production backups are intentionally rejected.
- No automatic production save import, synchronization, or production deployment.
- Same-origin namespacing is not a browser security boundary. Use a separate browser profile for extra protection.
- This public repo contains only compiled static site artifacts, not credentials or player data.
- Source snapshot and isolation test remain in the local dedicated test workspace.

Production deployment is separate and must never be used as the push destination for this repo.

## JERSEY #6 · 試穿預覽

左邊係原版 #12，右邊係新版 #6。每組由左至右係大、中、細（92、52、36 px），上半係人仔，下半係熊仔。畫面由 TEST 遊戲實際繪製，放大兩倍方便比較像素。

![JERSEY #12 與 #6：商店圖示及五種身形試穿對照](jersey-comparison.png)

## Mood A (2026-12-23)

- Passive happiness: -1 per 8 awake/unprotected minutes, all stages/species; no sickness acceleration.
- Completed minigame: +10 (cap 100), protect for 15 real-time minutes.
- Normal eligible equipment workout: +20 (cap 100), protect for 30 real-time minutes. Existing exhaustion/sickness eligibility and costs remain unchanged.
- Protection uses the later deadline, never sums or shortens. It does not erase partial decay or reset affection idle time.
- No petting: -1 per 2 accumulated awake hours, independent of protection.
- Night 22:00–07:00 in the browser's local timezone and Nap pause both natural decline clocks, preserving fractions with no catchup. Protection still expires in real time.
- Hunger, fatigue, petting rewards, birthday exemptions and other costs/rewards are unchanged.
- Existing TEST saves keep their pet. Legacy passive-decay fraction is scaled to the new interval; the old two-hour grace is retired. New timers are persisted across reloads.

## Hidden Gift foods — TEST preview

Finish the next minigame to unlock both INDOMIE and EGG once. Open the Hidden Gift cards, then buy in Shop → Food; no free food inventory is granted. Unlocks persist in the existing collection save and old food inventory is preserved.

| Food | Price | Hunger | Base happiness | Fat load |
| --- | ---: | ---: | ---: | ---: |
| INDOMIE | $14 | +28 | +14 | +40 |
| EGG | $8 | +12 | +6 | +0 |

Existing food mood/health/fullness rules still apply. Indomie is high-fat (existing high-fat foods add30); Egg is a healthy food. This guaranteed unlock is for TEST preview only. Existing collectible rolls, costs and foods are unchanged.

## Artwork and refresh

Indomie uses a white Mi goreng packet illustration; Egg is a boiled egg. Food balance is unchanged.

Shake Milk rounds now last 12 seconds (previously 10) in TEST. The rare gift still requires 5 cups, with the existing inventory cap; shake mechanics, coin rewards and other games are unchanged.

Save-and-refresh is available in a collapsed “Refresh / 更新” row matching the backup section, with a plain text action inside rather than a standalone boxed button. A new-version notice remains visible in the collapsed summary. Active games, pending gifts, setup, restore and storage/save failures block refresh. No save data is cleared. Version checks run at startup, when returning to the page and every five minutes while visible, prompting only; updates never reload the game automatically. CSS/JS/WASM use build-versioned URLs. Existing old pages need reopening once to receive this feature.
