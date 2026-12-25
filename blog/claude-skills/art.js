/* Small drawings for the skills library. A skill picks one in skills.js with  art: "<name>".
   Each returns [the drawing, the line under it]. No words inside the drawings: words are in the line below.
   Classes: l = line, d = dashed line, f = quiet shape, p = the main shape, a = the accent. */
window.SKILL_ART = (function () {
  var svg = function (w, h, body) { return '<svg viewBox="0 0 ' + w + " " + h + '" aria-hidden="true">' + body + "</svg>"; };
  var rect = function (c, x, y, w, h, r) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 2 : r) + '"/>'; };
  var rep = function (n, f) { var s = ""; for (var i = 0; i < n; i++) s += f(i); return s; };
  // the same wave every time, so two copies of it are really identical
  var wave = function (i) { return 6 + 26 * Math.abs(Math.sin(i * 0.47) * Math.sin(i * 0.13 + 0.4)); };

  return {
    layers: function () {
      var sheet = function (c, y) { return '<path class="' + c + '" d="M160 ' + (y - 34) + "l110 34-110 34-110-34z" + '"/>'; };
      return [svg(320, 170, sheet("f", 126) + sheet("f", 98) + sheet("f", 70) + sheet("p", 42) +
        '<path class="l" d="M290 126V46m-7 8 7-8 7 8"/>'), "העיצוב מתפרק לשכבות, וכל שכבה יכולה לזוז לבד."];
    },
    words: function () {
      var at = [3, 12, 20, 30, 41, 49], len = [6, 5, 7, 8, 5, 8];
      return [svg(320, 110, rep(60, function (i) { var h = wave(i); return rect("f", 8 + i * 5.1, 78 - h / 2 - 4, 3, h, 1); }) +
        at.map(function (a, i) { var x = 8 + a * 5.1; return '<path class="d" d="M' + x + ' 34V98"/>' + rect(i === 3 ? "a" : "p", x, 18, len[i] * 5, 14, 3); }).join("")),
        "כל מילה נכנסת ברגע שהיא מושרת."];
    },
    voice: function () {
      var row = function (c, y) { return rep(60, function (i) { var h = wave(i); return rect(c, 8 + i * 5.1, y - h / 2, 3, h, 1); }); };
      return [svg(320, 100, row("p", 26) + row("a", 74)), "למעלה הקול שהקלטתם, למטה הקול בסרטון. המילים חייבות להיות זהות."];
    },
    steps: function () {
      return [svg(320, 84, rep(14, function (i) { return rect(i === 13 ? "p" : "f", 6 + i * 22, 64 - i * 4, 18, 16 + i * 4); })), "14 שלבים, ובסוף ספר אחד."];
    },
    frame: function () {
      return [svg(320, 180, rect("l", 2, 2, 316, 176, 6) +
        '<path class="d" d="M107 2v176M213 2v176M2 60h316M2 120h316"/>' +
        '<circle class="p" cx="107" cy="62" r="20"/><path class="p" d="M68 178c0-52 14-84 39-84s39 32 39 84z"/>' +
        '<path class="ar" d="M138 60h78m-10-9 10 9-10 9"/>' ), "הדמות בשליש השמאלי, מסתכלת ימינה."];
    },
    density: function () {
      var h = [12, 16, 14, 20, 46, 66, 78, 70, 58, 18, 10, 8, 10, 14, 30, 52, 74, 86, 82, 60, 24, 14];
      return [svg(320, 100, h.map(function (v, i) { return rect(v > 45 ? "a" : "f", 6 + i * 14.2, 96 - v, 10, v); }).join("")), "איפה הסרטון עמוס ואיפה הוא נושם. דוגמה להמחשה."];
    },
    opening: function () {
      return [svg(320, 80, rep(14, function (i) { return rect("a", 4 + i * 7, 10, 5, 60, 1); }) + rep(10, function (i) { return rect("f", 112 + i * 21, 24, 5, 32, 1); }) +
        '<path class="l" d="M4 78h312"/>'), "בפתיחה הוא בודק הרבה פריימים. בהמשך, אחד מכל סצנה."];
    },
    hub: function () {
      return [svg(320, 190, rep(35, function (i) {
        var t = i / 35 * 2 * Math.PI, r = i % 2 ? 0.98 : 0.72, x = 160 + Math.cos(t) * 146 * r, y = 95 + Math.sin(t) * 84 * r;
        return '<path class="f0" d="M160 95L' + x.toFixed(1) + " " + y.toFixed(1) + '"/><circle class="f" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5"/>';
      }) + '<circle class="p" cx="160" cy="95" r="19"/>'), "סקיל אחד יודע מי אתם, וכל השאר קוראים אותו קודם."];
    },
    dots: function () {
      return [svg(320, 98, rep(340, function (i) {
        var x = 5 + (i % 34) * 9.4, y = 6 + Math.floor(i / 34) * 9.4, on = i === 159;
        return '<circle class="' + (on ? "a" : "f") + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (on ? 6 : 3) + '"/>';
      })), "340 סקילים, ואחד שמתאים למשימה."];
    },
    // these two have words, so they are lists and not drawings
    catalog: function () {
      var rows = [[194, "פלטות צבע"], [141, "הנחיות"], [80, "סגנונות"], [74, "זוגות פונטים"]];
      return ['<ul class="bars">' + rows.map(function (r) { return '<li><span>' + r[1] + '</span><i style="inline-size:' + Math.round(r[0] / 194 * 100) + '%"></i><b class="num">' + r[0] + "</b></li>"; }).join("") + "</ul>", ""];
    },
    severity: function () {
      return ['<ol class="scale">' + rep(5, function (i) { return '<li style="--n:' + i + '"><i></i><b class="num">' + i + "</b></li>"; }) + "</ol>", "ככל שהציון גבוה יותר, הבעיה דחופה יותר."];
    }
  };
})();
