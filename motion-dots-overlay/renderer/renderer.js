const statusEl = document.getElementById("status");

if (statusEl && window.overlayApi) {
  statusEl.textContent = `Renderer loaded with API: ${window.overlayApi.appName}`;
}
