(() => {
  "use strict";
  const button = document.getElementById("refresh-page");
  const status = document.getElementById("refresh-status");
  const notice = document.getElementById("refresh-notice");
  const version = document.querySelector('meta[name="pocket-build"]').content;
  let busy = false, checking = false, lastCheck = -Infinity, available = false;
  async function check() {
    if (document.hidden || checking || Date.now() - lastCheck < 30000) return;
    lastCheck = Date.now();
    checking = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const url = new URL("./version.json", document.baseURI);
      url.searchParams.set("check", Date.now());
      const response = await fetch(url, {cache: "no-store", signal: controller.signal});
      if (!response.ok) throw new Error("Version unavailable");
      const data = await response.json();
      if (typeof data.version !== "string" || !/^[a-f0-9]{16}$/.test(data.version))
        throw new Error("Invalid version");
      if (data.version !== version) {
        available = true;
        if (notice) notice.textContent = " · 有新版本";
        status.textContent = "有新版本！完成遊戲及開完禮物後，按重新整理更新。";
        button.textContent = "儲存並更新版本 ↻";
      } else if (!available && !busy) {
        status.textContent = "已是最新版本 · 自動檢查更新，唔會中途自動刷新。";
      }
    } catch (_) {
      if (!available && !busy) status.textContent = "暫時無法檢查更新；遊戲可以繼續，稍後會再檢查。";
    } finally {
      clearTimeout(timer);
      checking = false;
    }
  }
  button.addEventListener("click", () => {
    if (busy) return;
    const game = window.Module;
    if (game?.restoringSave || !game?._refreshReady?.()) {
      status.textContent = "請先完成設定／目前遊戲、動畫及開完禮物，再重新整理。";
      return;
    }
    busy = true;
    button.disabled = true;
    try {
      if (!window.confirm("更新前建議先下載存檔備份（Backup），並關閉其他遊戲分頁／主畫面 App。\n確定儲存並重新整理？")) {
        status.textContent = "已取消重新整理。你可以先下載存檔備份，再按 Refresh 更新。";
        busy = false;
        button.disabled = false;
        return;
      }
      // A native dialog may remain open while runtime/restore state changes.
      // Recheck after confirmation; cancellation never checkpoints or navigates.
      if (game.restoringSave || !game._refreshReady?.()) {
        status.textContent = "請先完成設定／目前遊戲、動畫及開完禮物，再重新整理。";
        busy = false;
        button.disabled = false;
        return;
      }
      if (!Number.isSafeInteger(game.storageErrorCount) || game.storageErrorCount !== 0)
        throw new Error("Storage unavailable");
      game._checkpoint();
      if (!Number.isSafeInteger(game.storageErrorCount) || game.storageErrorCount !== 0)
        throw new Error("Save failed");
      status.textContent = "已儲存，正在重新整理…";
      const url = new URL(window.location.href);
      url.searchParams.set("refresh", Date.now());
      window.location.replace(url.href);
    } catch (_) {
      status.textContent = "未能確認存檔成功，已取消重新整理。請先下載備份並檢查儲存空間。";
      busy = false;
      button.disabled = false;
    }
  });
  window.addEventListener("pocket-ready", () => { button.disabled = false; check(); });
  window.addEventListener("focus", check);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
  setInterval(check, 5 * 60 * 1000);
})();
