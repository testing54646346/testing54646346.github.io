/**
 * Concept A: diagram load fallback plus pillar sidebar.
 */
(function () {
  var img = document.querySelector(".hero img");
  if (!img) return;

  function ok() {
    return img.naturalWidth > 0;
  }

  function viaBlob() {
    var src = img.getAttribute("src");
    if (!src || src.indexOf("blob:") === 0) return;
    fetch(src)
      .then(function (r) {
        if (!r.ok) throw new Error("png " + r.status);
        return r.blob();
      })
      .then(function (b) {
        img.src = URL.createObjectURL(b);
      })
      .catch(function () {});
  }

  if (img.complete) {
    if (!ok()) viaBlob();
  } else {
    img.addEventListener("error", viaBlob, { once: true });
    img.addEventListener(
      "load",
      function () {
        if (!ok()) viaBlob();
      },
      { once: true }
    );
  }
})();

(function () {
  var list = document.querySelector(".pillar-nav");
  if (!list) return;
  var tabs = [].slice.call(list.querySelectorAll('[role="tab"]'));

  function show(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (!panel) return;
      panel.hidden = !on;
      panel.classList.toggle("is-active", on);
    });
  }

  list.addEventListener("click", function (e) {
    var tab = e.target.closest('[role="tab"]');
    if (!tab || !list.contains(tab)) return;
    show(tab);
  });

  list.addEventListener("keydown", function (e) {
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % tabs.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    tabs[next].focus();
    show(tabs[next]);
  });
})();
