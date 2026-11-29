// Fills the page with the settings from config.js and draws the hero chessboard.
(function () {
  var c = window.CHESSNOX || {};

  // Buy buttons
  document.querySelectorAll(".buy-link").forEach(function (a) {
    if (c.shopLink) {
      a.href = c.shopLink;
    } else {
      a.href = "#pricing";
      if (a.classList.contains("btn-big")) a.textContent = "Coming soon";
    }
  });

  // Price
  if (c.price) document.getElementById("price").textContent = c.price;
  if (c.priceNote) document.getElementById("price-note").textContent = c.priceNote;

  // Contact email
  if (c.contactEmail) {
    var e = document.getElementById("contact-email");
    e.textContent = c.contactEmail;
    e.href = "mailto:" + c.contactEmail;
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  // Hero chessboard (a position from the Italian Game)
  var position = [
    "r.bqk..r",
    "pppp.ppp",
    "..n..n..",
    "..b.p...",
    "..B.P...",
    "...P.N..",
    "PPP..PPP",
    "RNBQ.RK."
  ];
  var glyphs = {
    K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
    k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟"
  };
  var board = document.getElementById("board");
  if (!board) return;
  for (var row = 0; row < 8; row++) {
    for (var col = 0; col < 8; col++) {
      var sq = document.createElement("div");
      sq.className = "sq " + ((row + col) % 2 === 0 ? "light" : "dark");
      var p = position[row][col];
      if (p !== ".") {
        sq.textContent = glyphs[p.toLowerCase()];
        sq.classList.add(p === p.toUpperCase() ? "white-piece" : "black-piece");
      }
      board.appendChild(sq);
    }
  }
})();
