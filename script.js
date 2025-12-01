// aadow.js (basic version)
(function() {
  // Collect basic site info
  const payload = {
    domain: window.location.hostname,
    url: window.location.href,
    title: document.title,
    installedAt: new Date().toISOString(),
  };

  // Send to your server
  fetch("https://api.aadow.com/v1/installed", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => {
    // ignore errors
  });

  console.log("[Aadow] Script loaded on:", payload.domain);
})();
