/* global document, window */
/* Destination adapter for the reference's constructed contact links. */
(() => {
  const repository = "https://github.com/hackerjose25/Only-Agents";
  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (/wa\.me|google\.com\/maps|mailto:|tel:/.test(href)) {
        event.preventDefault();
        window.open(repository, "_blank", "noopener,noreferrer");
      }
    },
    true,
  );
})();
