/* Turns each flash card deck page into one-card-at-a-time flip cards.
   The source stays plain Markdown: "### N. question", options, then a <details> answer.
   Without JavaScript, the page shows that list. */
(function () {
  "use strict";

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function button(label, cls, onClick) {
    var b = el("button", "md-button fc-btn " + (cls || ""), label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }

  function readCards(article) {
    var cards = [];
    article.querySelectorAll("h3").forEach(function (h3) {
      var heading = h3.cloneNode(true);
      var permalink = heading.querySelector(".headerlink");
      if (permalink) permalink.remove();
      if (!/^\s*\d+\./.test(heading.textContent)) return;

      var question = el("p", "fc-question");
      question.innerHTML = heading.innerHTML.replace(/^\s*\d+\.\s*/, "");
      // marks are saved under the question text, so renumbering cards doesn't lose them
      var card = { id: h3.id, key: question.textContent.trim(), front: [question], back: null, source: [h3] };

      var node = h3.nextElementSibling;
      while (node && !/^(H2|H3|HR)$/.test(node.tagName)) {
        card.source.push(node);
        if (node.tagName === "DETAILS") {
          card.back = Array.prototype.filter.call(node.children, function (c) {
            return c.tagName !== "SUMMARY";
          }).map(function (c) { return c.cloneNode(true); });
        } else {
          card.front.push(node.cloneNode(true));
        }
        node = node.nextElementSibling;
      }
      if (node && node.tagName === "HR") card.source.push(node);
      if (card.back) cards.push(card);
    });
    return cards;
  }

  function init() {
    if (!/\/flashcards\//.test(window.location.pathname)) return;
    var article = document.querySelector("article.md-typeset");
    if (!article || article.querySelector(".fc-app")) return;
    var cards = readCards(article);
    if (!cards.length) return;

    // service decks can also be studied backwards: description first, then the name
    var reversible = !!article.querySelector(".fc-reversible");
    var forward = cards.map(function (c) { return { front: c.front, back: c.back }; });
    var reverse = false;

    // progress is kept in this browser only (localStorage)
    var baseKey = "fc:v1:" + window.location.pathname;
    var canSave = true;
    function readStore(key) {
      try { return JSON.parse(window.localStorage.getItem(key)) || {}; }
      catch (e) { canSave = false; return {}; }
    }
    function writeStore(key, value) {
      try { window.localStorage.setItem(key, JSON.stringify(value)); }
      catch (e) { canSave = false; }
    }
    function storeKey() { return baseKey + (reverse ? ":reverse" : ""); }

    var order = cards.slice();
    var pos = 0;
    var flipped = false;
    var finished = false;
    var listMode = false;
    var marks = new Map(); // card -> "got" | "again"

    var app = el("div", "fc-app");
    var toolbar = el("div", "fc-toolbar");
    var status = el("span", "fc-status");
    status.setAttribute("aria-live", "polite");
    var tools = el("span", "fc-tools");
    var dirBtn = button("", "fc-direction", function () { setDirection(!reverse); });
    var reviewBtn = button("", "", function () {
      var again = cards.filter(function (c) { return marks.get(c) === "again"; });
      if (again.length) start(again);
    });
    var shuffleBtn = button("Shuffle", "", shuffle);
    var restartBtn = button("Start over", "", function () { start(cards.slice()); });
    var clearBtn = button("Clear marks", "", clearMarks);
    var listBtn = button("Show as list", "", toggleList);
    if (reversible) tools.append(dirBtn);
    tools.append(reviewBtn, shuffleBtn, restartBtn, clearBtn, listBtn);
    toolbar.append(status, tools);

    var stage = el("div", "fc-stage");
    var nav = el("div", "fc-nav");
    var rate = el("div", "fc-rate");
    var help = el("p", "fc-help",
      "Click the card or press Space to flip. Left and right arrows move. After flipping, press 1 for Study again or 2 for Got it. Your marks and place are saved in this browser only.");
    var prevBtn = button("← Previous", "", function () { move(-1); });
    var flipBtn = button("Flip card", "md-button--primary", flip);
    var nextBtn = button("Next →", "", function () { move(1); });
    nav.append(prevBtn, flipBtn, nextBtn);
    var againBtn = button("Study again", "fc-again", function () { mark("again"); });
    var gotBtn = button("Got it", "fc-got", function () { mark("got"); });
    rate.append(againBtn, gotBtn);
    app.append(toolbar, stage, rate, nav, help);
    article.insertBefore(app, cards[0].source[0]);

    function showSource(show) {
      cards.forEach(function (c) {
        c.source.forEach(function (n) { n.classList.toggle("fc-hidden", !show); });
      });
      // the table of contents lists every question, so hide it in card view
      var toc = document.querySelector(".md-sidebar--secondary");
      if (toc) toc.classList.toggle("fc-hidden", !show);
    }

    function save() {
      var saved = {};
      cards.forEach(function (c) { if (marks.has(c)) saved[c.key] = marks.get(c); });
      writeStore(storeKey(), { marks: saved, last: finished ? null : order[pos].key });
      if (!canSave) help.textContent = "This browser isn't allowing saved progress, so marks will clear when you leave the page.";
    }

    function load() {
      var data = readStore(storeKey());
      marks = new Map();
      cards.forEach(function (c) {
        var v = data.marks && data.marks[c.key];
        if (v === "got" || v === "again") marks.set(c, v);
      });
      order = cards.slice();
      flipped = false;
      finished = false;
      pos = Math.max(0, order.findIndex(function (c) { return c.key === data.last; }));
    }

    function applyDirection() {
      cards.forEach(function (c, i) {
        if (!reverse) { c.front = forward[i].front; c.back = forward[i].back; return; }
        var name = el("p", "fc-question");
        name.textContent = c.key;
        var prompt = el("p", "fc-question", "Which service is this?");
        // the first two paragraphs of a service card are "What it is" and "Use it when"
        c.front = [prompt].concat(forward[i].back.slice(0, 2));
        c.back = [name].concat(forward[i].back);
      });
      dirBtn.textContent = reverse ? "Switch to: name → description" : "Switch to: description → name";
    }

    function setDirection(value) {
      reverse = value;
      writeStore(baseKey + ":direction", { reverse: reverse });
      applyDirection();
      load();
      render(false);
    }

    function clearMarks() {
      if (!window.confirm("Clear all saved marks for this set" + (reversible ? " in this study direction" : "") + "?")) return;
      marks = new Map();
      start(cards.slice());
    }

    function updateTools() {
      var n = cards.filter(function (c) { return marks.get(c) === "again"; }).length;
      reviewBtn.textContent = "Study again (" + n + ")";
      reviewBtn.disabled = !n;
      clearBtn.disabled = !marks.size;
    }

    function render(animate) {
      save();
      updateTools();
      stage.textContent = "";
      if (finished) { renderSummary(); return; }
      var card = order[pos];
      var box = el("div", "fc-card " + (flipped ? "fc-card--back" : "fc-card--front"));
      if (animate) box.classList.add("fc-card--turn");
      box.tabIndex = 0;
      box.setAttribute("aria-label", flipped ? "Answer side of card" : "Question side of card");
      var mark_ = marks.get(card);
      var label = (flipped ? "Answer" : "Question") +
        (mark_ ? " · marked " + (mark_ === "got" ? "Got it" : "Study again") : "");
      box.append(el("div", "fc-side", label));
      (flipped ? card.back : card.front).forEach(function (n) { box.append(n.cloneNode(true)); });
      box.addEventListener("click", function (e) {
        if (e.target.closest("a, button") || String(window.getSelection())) return;
        flip();
      });
      stage.append(box);
      status.textContent = "Card " + (pos + 1) + " of " + order.length;
      flipBtn.textContent = flipped ? "Show question" : "Flip card";
      prevBtn.disabled = pos === 0;
      nextBtn.textContent = pos === order.length - 1 ? "Finish" : "Next →";
      rate.hidden = !flipped;
      nav.hidden = false;
    }

    function renderSummary() {
      var got = order.filter(function (c) { return marks.get(c) === "got"; }).length;
      var again = order.filter(function (c) { return marks.get(c) === "again"; });
      var box = el("div", "fc-card fc-summary");
      box.append(el("div", "fc-side", "Finished"));
      box.append(el("p", "fc-question",
        "Got it: " + got + " · Study again: " + again.length + " · Not marked: " + (order.length - got - again.length)));
      if (again.length) {
        box.append(button("Review the " + again.length + " to study again", "md-button--primary",
          function () { start(again); }));
      }
      box.append(button("Start the full set again", "", function () { start(cards.slice()); }));
      stage.append(box);
      status.textContent = "Finished " + order.length + " cards";
      rate.hidden = true;
      nav.hidden = true;
    }

    function start(list) {
      order = list;
      pos = 0; flipped = false; finished = false;
      render(false);
    }

    function shuffle() {
      var list = order.slice();
      for (var i = list.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = list[i]; list[i] = list[j]; list[j] = t;
      }
      start(list);
    }

    function flip() {
      if (finished) return;
      var hadFocus = stage.contains(document.activeElement);
      flipped = !flipped;
      render(true);
      if (hadFocus) stage.firstChild.focus({ preventScroll: true });
    }

    function move(step) {
      if (finished) return;
      if (pos + step < 0) return;
      if (pos + step >= order.length) finished = true;
      else pos += step;
      flipped = false;
      render(false);
    }

    function mark(value) {
      if (finished || !flipped) return;
      marks.set(order[pos], value);
      move(1);
    }

    function toggleList() {
      listMode = !listMode;
      listBtn.textContent = listMode ? "Show as cards" : "Show as list";
      [stage, nav, rate, help, status, dirBtn, reviewBtn, shuffleBtn, restartBtn, clearBtn].forEach(function (n) {
        n.classList.toggle("fc-hidden", listMode);
      });
      showSource(listMode);
    }

    // a search result or shared link can point at one question
    function jumpToHash() {
      if (!window.location.hash) return false;
      var id = decodeURIComponent(window.location.hash.slice(1));
      var i = order.findIndex(function (c) { return c.id === id; });
      if (i < 0) return false;
      pos = i; flipped = false; finished = false;
      render(false);
      return true;
    }

    document.addEventListener("keydown", function (e) {
      if (listMode || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest("input, textarea, select, button, a, summary, label")) return;
      var search = document.querySelector("#__search");
      if (search && search.checked) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
      else if (e.key === "1") mark("again");
      else if (e.key === "2") mark("got");
    });
    window.addEventListener("hashchange", jumpToHash);

    if (reversible) reverse = !!readStore(baseKey + ":direction").reverse;
    applyDirection();
    load();
    showSource(false);
    if (!jumpToHash()) render(false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
