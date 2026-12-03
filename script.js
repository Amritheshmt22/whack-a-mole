"use strict";

var GRID_SIZE = 9;
var ROUND_SECONDS = (typeof window !== "undefined" && window.WAM_ROUND_SECONDS) || 30;
var BEST_KEY = "whack-a-mole-best-v1";

function pickHole(activeIndex, lastIndex, rand) {
  var r = typeof rand === "function" ? rand : Math.random;
  var idx;
  do {
    idx = Math.floor(r() * GRID_SIZE);
  } while (idx === activeIndex || idx === lastIndex);
  return idx;
}

function moleDelay(elapsedMs, rand) {
  // Game speeds up: 900ms at start down to 450ms near the end.
  var r = typeof rand === "function" ? rand : Math.random;
  var progress = Math.min(elapsedMs / (ROUND_SECONDS * 1000), 1);
  var base = 900 - progress * 450;
  return Math.round(base + r() * 250);
}

function isBrowser() {
  return typeof document !== "undefined" && typeof window !== "undefined";
}

if (isBrowser()) {
  document.addEventListener("DOMContentLoaded", function () {
    var grid = document.getElementById("grid");
    var scoreEl = document.getElementById("score");
    var timeEl = document.getElementById("time-left");
    var bestEl = document.getElementById("best-score");
    var startBtn = document.getElementById("start-btn");
    var messageEl = document.getElementById("message");

    var holes = [];
    var score = 0;
    var activeHole = -1;
    var lastHole = -1;
    var running = false;
    var moleTimer = null;
    var clockTimer = null;
    var timeLeft = ROUND_SECONDS;
    var startTime = 0;

    var best = parseInt(window.localStorage.getItem(BEST_KEY) || "0", 10);
    if (!isFinite(best) || best < 0) best = 0;
    bestEl.textContent = best;

    function buildGrid() {
      grid.innerHTML = "";
      holes = [];
      for (var i = 0; i < GRID_SIZE; i++) {
        var hole = document.createElement("div");
        hole.className = "hole";
        hole.dataset.index = i;
        var mole = document.createElement("div");
        mole.className = "mole";
        hole.appendChild(mole);
        grid.appendChild(hole);
        holes.push(hole);
      }
    }

    function showMole(idx) {
      if (activeHole >= 0) holes[activeHole].classList.remove("up");
      activeHole = idx;
      holes[idx].classList.add("up");
    }

    function scheduleMole() {
      var elapsed = Date.now() - startTime;
      moleTimer = window.setTimeout(function () {
        if (!running) return;
        var idx = pickHole(activeHole, lastHole);
        lastHole = activeHole;
        showMole(idx);
        scheduleMole();
      }, moleDelay(elapsed));
    }

    function updateClock() {
      timeLeft -= 1;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) endGame();
    }

    function startGame() {
      score = 0;
      scoreEl.textContent = "0";
      timeLeft = ROUND_SECONDS;
      timeEl.textContent = String(ROUND_SECONDS);
      activeHole = -1;
      lastHole = -1;
      running = true;
      startTime = Date.now();
      messageEl.textContent = "";
      startBtn.disabled = true;
      holes.forEach(function (h) { h.classList.remove("up", "bonk"); });
      scheduleMole();
      clockTimer = window.setInterval(updateClock, 1000);
    }

    function endGame() {
      running = false;
      window.clearTimeout(moleTimer);
      window.clearInterval(clockTimer);
      if (activeHole >= 0) holes[activeHole].classList.remove("up");
      activeHole = -1;
      startBtn.disabled = false;
      startBtn.textContent = "Play again";
      var msg = "Time up! You scored " + score + ".";
      if (score > best) {
        best = score;
        window.localStorage.setItem(BEST_KEY, String(best));
        bestEl.textContent = best;
        msg += " New best!";
      }
      messageEl.textContent = msg;
    }

    grid.addEventListener("click", function (e) {
      var hole = e.target.closest(".hole");
      if (!hole || !running) return;
      var idx = parseInt(hole.dataset.index, 10);
      if (idx === activeHole) {
        score += 1;
        scoreEl.textContent = String(score);
        hole.classList.remove("up");
        hole.classList.add("bonk");
        window.setTimeout(function () { hole.classList.remove("bonk"); }, 150);
        lastHole = activeHole;
        activeHole = -1;
      }
    });

    startBtn.addEventListener("click", startGame);

    buildGrid();
  });
}
