# Bro Pocket TEST — baseline 1

Independent test deployment: https://mimimoremore.github.io/bro-pocket-test/

- Built from a snapshot of the current Watch_IO working source. No gameplay balance changes were added for this release.
- Storage: `watchio-test:nvs:*`, device identity: `watchio-test:device-id`.
- Backups use `watchio-test-save`; production backups are intentionally rejected.
- No automatic production save import, synchronization, or production deployment.
- Same-origin namespacing is not a browser security boundary. Use a separate browser profile for extra protection.
- This public repo contains only compiled static site artifacts, not credentials or player data.
- Source snapshot and isolation test remain in the local dedicated test workspace.

Production deployment is separate and must never be used as the push destination for this repo.
