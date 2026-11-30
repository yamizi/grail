// Renders the poster list. Only posters with enabled !== false are shown.
(function () {
  var all = (window.POSTERS || []).filter(function (p) { return p.enabled !== false; });
  all.forEach(function (p) {
    p.presenterName = (p.presenter && p.presenter.trim()) || (p.authors && p.authors[0]) || "";
  });

  // Teaser count on the home page
  var countEls = document.querySelectorAll("[data-poster-count]");
  for (var i = 0; i < countEls.length; i++) countEls[i].textContent = all.length;

  var list = document.getElementById("poster-list");
  if (!list) return;

  var search = document.getElementById("poster-search");
  var chipsBox = document.getElementById("group-chips");
  var countLabel = document.getElementById("poster-count-label");
  var activeTopic = "";

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function card(p) {
    var c = el("article", "poster-card");
    var meta = el("div", "poster-meta");
    meta.appendChild(el("span", "tag tag-" + (p.status === "confirmed" ? "confirmed" : "pending"), p.status === "confirmed" ? "✓ Confirmed" : "Pending"));
    meta.appendChild(el("span", "tag tag-group", p.topic));
    meta.appendChild(el("span", "tag tag-venue", p.venue));
    meta.appendChild(el("span", "tag tag-venue", p.group));
    if (p.award) meta.appendChild(el("span", "tag tag-award", "★ " + p.award));
    c.appendChild(meta);

    var h = el("h3");
    if (p.link) {
      var a = el("a", "", p.title);
      a.href = p.link; a.target = "_blank"; a.rel = "noopener";
      h.appendChild(a);
    } else h.textContent = p.title;
    c.appendChild(h);

    var pr = el("p", "presenter");
    pr.appendChild(document.createTextNode("Presented by: "));
    pr.appendChild(el("strong", "", p.presenterName));
    c.appendChild(pr);

    c.appendChild(el("p", "authors", (p.authors || []).join(", ")));
    if (p.note) c.appendChild(el("p", "note", p.note));
    return c;
  }

  function render() {
    var q = (search && search.value || "").toLowerCase().trim();
    var shown = all.filter(function (p) {
      if (activeTopic && p.topic !== activeTopic) return false;
      if (!q) return true;
      var hay = [p.title, p.venue, p.group, p.topic, p.presenterName].concat(p.authors || []).join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    list.textContent = "";
    shown.forEach(function (p) { list.appendChild(card(p)); });
    if (!shown.length) list.appendChild(el("p", "empty", "No poster matches your search."));
    if (countLabel) countLabel.textContent = shown.length + " of " + all.length + " posters";
  }

  function buildChips() {
    var counts = {};
    all.forEach(function (p) { counts[p.topic] = (counts[p.topic] || 0) + 1; });
    var names = Object.keys(counts).sort();
    function chip(label, value) {
      var b = el("button", "chip", label);
      b.type = "button";
      b.addEventListener("click", function () {
        activeTopic = value;
        var cs = chipsBox.children;
        for (var i = 0; i < cs.length; i++) cs[i].classList.remove("active");
        b.classList.add("active");
        render();
      });
      if (value === "") b.classList.add("active");
      chipsBox.appendChild(b);
    }
    chip("All (" + all.length + ")", "");
    names.forEach(function (n) { chip(n + " (" + counts[n] + ")", n); });
  }

  if (chipsBox) buildChips();
  if (search) search.addEventListener("input", render);
  render();
})();


