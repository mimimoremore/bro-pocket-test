# Bro Pocket TEST — Mood A

Independent test deployment: https://mimimoremore.github.io/bro-pocket-test/

- Built from an isolated snapshot of the current Watch_IO working source. This TEST release applies Mood A only; production is unchanged.
- Storage: `watchio-test:nvs:*`, device identity: `watchio-test:device-id`.
- Backups use `watchio-test-save`; production backups are intentionally rejected.
- No automatic production save import, synchronization, or production deployment.
- Same-origin namespacing is not a browser security boundary. Use a separate browser profile for extra protection.
- This public repo contains only compiled static site artifacts, not credentials or player data.
- Source snapshot and isolation test remain in the local dedicated test workspace.

Production deployment is separate and must never be used as the push destination for this repo.

## Mood A (2026-12-23)

- Passive happiness: -1 per 8 awake/unprotected minutes, all stages/species; no sickness acceleration.
- Completed minigame: +10 (cap 100), protect for 15 real-time minutes.
- Normal eligible equipment workout: +20 (cap 100), protect for 30 real-time minutes. Existing exhaustion/sickness eligibility and costs remain unchanged.
- Protection uses the later deadline, never sums or shortens. It does not erase partial decay or reset affection idle time.
- No petting: -1 per 2 accumulated awake hours, independent of protection.
- Night 22:00–07:00 in the browser's local timezone and Nap pause both natural decline clocks, preserving fractions with no catchup. Protection still expires in real time.
- Hunger, fatigue, petting rewards, birthday exemptions and other costs/rewards are unchanged.
- Existing TEST saves keep their pet. Legacy passive-decay fraction is scaled to the new interval; the old two-hour grace is retired. New timers are persisted across reloads.
