(function () {
  var TAG = window.EOL_TAG;
  var CATS = window.EOL_CATEGORIES;
  var PRODUCTS = window.EOL_PRODUCTS;

  var ICONS = {
    cross: '<path d="M12 2.5v19M6.5 8h11" />',
    gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="1.5"/><path d="M2.5 9h19v-3h-19zM12 6v14.5M12 6c-1.5-3.5-6-3.5-5 0M12 6c1.5-3.5 6-3.5 5 0"/>',
    home: '<path d="M3 11 12 3.5 21 11M5.5 9v11.5h13V9"/><path d="M12 12v6M9.5 14h5"/>',
    book: '<path d="M4 4.5h6.5a2 2 0 0 1 2 2V20a1.8 1.8 0 0 0-1.8-1.8H4zM20 4.5h-6.5a2 2 0 0 0-2 2V20a1.8 1.8 0 0 1 1.8-1.8H20z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    pen: '<path d="M4 20l1-4.5L16 4.5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M14 6.5l3 3"/>',
    star: '<path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.6l-5.3 2.9 1.1-5.9-4.4-4.1 6-.8z"/>',
    shirt: '<path d="M8.5 3.5 3.5 6.5l2 4 2-1v11h9v-11l2 1 2-4-5-3c-.6 1.6-2 2.5-3.5 2.5s-2.9-.9-3.5-2.5z"/>'
  };
  var FOR_LABEL = { her: "For Her", him: "For Him", kids: "For Kids", all: "For Everyone" };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + "</svg>";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function link(p) {
    return "https://www.amazon.com/dp/" + encodeURIComponent(p.asin) + "?tag=" + encodeURIComponent(TAG);
  }
  function catOf(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i];
  }

  function card(p) {
    var c = catOf(p.cat);
    return (
      '<article class="card cat-' + p.cat + '" data-for="' + p.for + '" data-text="' +
      esc((p.name + " " + p.blurb + " " + c.name).toLowerCase()) + '">' +
      '<div class="card-art">' + icon(c.icon) + '<span class="pill">' + FOR_LABEL[p.for] + "</span></div>" +
      '<div class="card-body"><p class="card-cat">' + esc(c.name) + "</p>" +
      "<h3>" + esc(p.name) + "</h3><p>" + esc(p.blurb) + "</p>" +
      '<a class="btn btn-warm btn-block" href="' + link(p) + '" target="_blank" rel="sponsored nofollow noopener">View on Amazon <span aria-hidden="true">→</span></a>' +
      "</div></article>"
    );
  }

  // nav + category tiles
  var nav = document.getElementById("main-nav");
  var tiles = document.getElementById("cat-grid");
  var sections = document.getElementById("category-sections");
  CATS.forEach(function (c) {
    nav.insertAdjacentHTML("beforeend", '<a href="#' + c.id + '">' + esc(c.name) + "</a>");
    var count = PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
    tiles.insertAdjacentHTML(
      "beforeend",
      '<a class="cat-tile cat-' + c.id + '" href="#' + c.id + '">' + icon(c.icon) +
      "<strong>" + esc(c.name) + "</strong><span>" + esc(c.blurb) + "</span><small>" + count + " picks</small></a>"
    );
    sections.insertAdjacentHTML(
      "beforeend",
      '<section class="wrap section cat-section" id="' + c.id + '"><div class="cat-head cat-' + c.id + '">' + icon(c.icon) +
      '<div><h2 class="section-title left">' + esc(c.name) + '</h2><p class="section-sub left">' + esc(c.blurb) + "</p></div></div>" +
      '<div class="grid">' + PRODUCTS.filter(function (p) { return p.cat === c.id; }).map(card).join("") + "</div></section>"
    );
  });
  nav.insertAdjacentHTML("beforeend", '<a href="/guides/">Gift Guides</a>');
  document.getElementById("featured-grid").innerHTML = PRODUCTS.filter(function (p) { return p.featured; }).map(card).join("");

  // filters
  var who = "all";
  var search = document.getElementById("search");
  function apply() {
    var q = search.value.trim().toLowerCase();
    var any = false;
    document.querySelectorAll(".card").forEach(function (el) {
      var okWho = who === "all" || el.dataset.for === who || el.dataset.for === "all";
      var okQ = !q || el.dataset.text.indexOf(q) !== -1;
      el.hidden = !(okWho && okQ);
    });
    document.querySelectorAll("#featured, .cat-section").forEach(function (sec) {
      var visible = sec.querySelectorAll(".card:not([hidden])").length > 0;
      sec.hidden = !visible;
      if (visible && sec.id !== "featured") any = true;
    });
    document.getElementById("no-results").hidden = any;
  }
  document.getElementById("chips").addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    document.querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("active", x === b); });
    who = b.dataset.for;
    apply();
  });
  search.addEventListener("input", apply);

  // mobile menu
  var menuBtn = document.getElementById("menu-btn");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
