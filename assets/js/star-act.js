/* Star Act page: search and title filters for the section list. The full list is in the HTML, so the page works without this file. */
(function () {
  var q = document.getElementById("q"), tabs = document.getElementById("tabs"), count = document.getElementById("count"),
      note = document.getElementById("note"), none = document.getElementById("none"),
      groups = Array.prototype.slice.call(document.querySelectorAll("#list .group")), title = "all";
  var items = Array.prototype.map.call(document.querySelectorAll("#list details"), function (el) {
    var n = el.getAttribute("data-s");
    return { el: el, g: el.parentNode.getAttribute("data-g"), text: ("sec. " + n + " sec " + n + " section " + n + " " + el.textContent).toLowerCase() };
  });
  /* Topics the Senate took out of the bill: say so instead of returning nothing. */
  var removed = ["tinnitus", "sleep apnea", "apnea"];

  function draw() {
    var t = q.value.trim().toLowerCase(), shown = 0;
    items.forEach(function (x) {
      var ok = (title === "all" || x.g === title) && (!t || x.text.indexOf(t) !== -1);
      x.el.hidden = !ok;
      if (ok) shown++;
    });
    groups.forEach(function (g) { g.hidden = !g.querySelector("details:not([hidden])"); });
    var cut = t.length > 3 && removed.some(function (k) { return k.indexOf(t) === 0 || t.indexOf(k) !== -1; });
    note.hidden = !cut;
    none.hidden = shown > 0 || cut;
    count.textContent = shown + " of " + items.length + " sections";
  }
  tabs.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    title = b.getAttribute("data-g");
    Array.prototype.forEach.call(tabs.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    draw();
  });
  q.addEventListener("input", draw);
  document.getElementById("tools").hidden = false;
  draw();
})();
