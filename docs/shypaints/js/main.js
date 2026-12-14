(function () {
  var EMAIL = "shypaints@mail.grokbot.com";
  var gallery = [
    { n: "01", slug: "sleeping-dreamer-jellyfish", title: "Sleeping Dreamer with Jellyfish", alt: "Painting of a sleeping face underwater with an orange jellyfish, coral and bubbles" },
    { n: "02", slug: "red-octopus", title: "Red Octopus", alt: "Painting of a red octopus on a blue background with bubbles" },
    { n: "03", slug: "martin-luther-king-jr-portrait", title: "Martin Luther King Jr. Portrait", alt: "Painted portrait of Martin Luther King Jr. in a suit and red tie on a blue background" },
    { n: "04", slug: "cambodian-apsara-dancers", title: "Cambodian Apsara Dancers", alt: "Painting of two Cambodian Apsara dancers with lotus flowers on a dark blue background" },
    { n: "05", slug: "two-koi-white-flowers", title: "Two Koi with White Flowers", alt: "Painting of two koi fish swimming among white flowers" },
    { n: "06", slug: "classical-lovers-roses", title: "Lovers Among Roses", alt: "Painting of a seated woman in white and a winged figure leaning toward her, surrounded by roses" },
    { n: "07", slug: "native-american-headdress-portrait", title: "Portrait in a Feathered Headdress", alt: "Grayscale portrait of a Native American man in a feathered headdress against a colorful landscape" },
    { n: "08", slug: "black-dog-autumn-lake", title: "Black Dog by an Autumn Lake", alt: "Pet portrait of a black dog in profile beside an autumn lake" },
    { n: "09", slug: "smiling-woman-cambodian-flag", title: "Smiling Woman with the Cambodian Flag", alt: "Grayscale portrait of a smiling woman in a sun hat over the Cambodian flag with Angkor Wat" }
  ];
  var custom = [
    { n: "10", slug: "cornhole-board-ibis-mascot", title: "Hand-Painted Cornhole Board with Ibis Mascot", alt: "Hand-painted cornhole board featuring an ibis mascot" },
    { n: "11", slug: "painted-rock-happy-birthday-daniel", title: "Painted Birthday Rock with Mario", alt: "Painted rock reading Happy Birthday 5 Daniel with Mario" },
    { n: "12", slug: "pair-custom-cornhole-boards", title: "Pair of Custom Painted Cornhole Boards", alt: "A pair of custom painted cornhole boards" }
  ];
  var all = gallery.concat(custom);

  function mailto(title) {
    return "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Inquiry: " + title);
  }
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  function card(p, i) {
    return '<article class="card">' +
      '<button class="thumb" type="button" data-index="' + i + '" aria-label="Enlarge ' + esc(p.title) + '">' +
      '<img src="img/' + p.n + '-' + p.slug + '-thumb.jpg" alt="' + esc(p.alt) + '" loading="lazy" decoding="async"></button>' +
      '<h3>' + esc(p.title) + '</h3>' +
      '<div class="actions"><a class="btn small" href="' + mailto(p.title) + '">Inquire</a></div>' +
      '</article>';
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-inquire]"), function (a) {
    a.href = mailto(a.getAttribute("data-inquire"));
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  var lb = document.getElementById("lightbox"), img = document.getElementById("lb-img"),
      title = document.getElementById("lb-title"), inq = document.getElementById("lb-inquire"), cur = 0, lastFocus = null;

  function show(i) {
    cur = (i + all.length) % all.length;
    var p = all[cur];
    img.src = "img/" + p.n + "-" + p.slug + ".jpg";
    img.alt = p.alt;
    title.textContent = p.title;
    inq.href = mailto(p.title);
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.classList.add("lb-open");
    document.getElementById("lb-close").focus();
  }
  function close() {
    lb.hidden = true;
    document.body.classList.remove("lb-open");
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("button.thumb") : null;
    if (b) open(parseInt(b.getAttribute("data-index"), 10));
  });
  document.getElementById("lb-close").addEventListener("click", close);
  document.getElementById("lb-prev").addEventListener("click", function () { show(cur - 1); });
  document.getElementById("lb-next").addEventListener("click", function () { show(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    tx = null;
  }, { passive: true });
})();
