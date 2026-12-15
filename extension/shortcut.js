(() => {
  if (window.__askGeminiAutoScanShortcuts && chrome.runtime?.id) return;
  window.__askGeminiAutoScanShortcuts = true;

  window.addEventListener("keydown", (e) => {
    if (e.repeat || !chrome.runtime?.id) return;
    const key = (e.key || "").toLowerCase();
    const isScanKey = e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey &&
      (e.code === "KeyX" || key === "x");
    const isSlashToggleKey = e.ctrlKey && !e.altKey && !e.metaKey &&
      (e.code === "Slash" || e.code === "NumpadDivide" || key === "/");
    const isCommandToggleKey = !e.metaKey && (e.code === "KeyQ" || key === "q") &&
      ((e.ctrlKey && e.shiftKey && !e.altKey) || (e.altKey && e.shiftKey && !e.ctrlKey));

    if (isScanKey) {
      e.preventDefault();
      e.stopImmediatePropagation();
      chrome.runtime.sendMessage({ type: "AUTOSCAN_TRIGGER_SCAN" }).catch(() => {});
    } else if (isSlashToggleKey || isCommandToggleKey) {
      e.preventDefault();
      e.stopImmediatePropagation();
      chrome.runtime.sendMessage({ type: "AUTOSCAN_TRIGGER_TOGGLE" }).catch(() => {});
    }
  }, true);
})();
