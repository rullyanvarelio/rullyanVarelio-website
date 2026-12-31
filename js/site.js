document.addEventListener("DOMContentLoaded", () => {
  const counter = document.getElementById("visitor-count");
  // This is a decorative placeholder, not a real shared visitor counter.
  if (counter) counter.textContent = "000001";

  const updated = document.getElementById("last-updated");
  if (updated && document.lastModified) {
    const date = new Date(document.lastModified);
    if (!Number.isNaN(date.getTime())) {
      updated.textContent = date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
  }
});
