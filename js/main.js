/**
 * main.js
 * ------------------------------------------------------------------
 * Renders the page from I18N (js/i18n.js), PROJECTS (js/projects.js)
 * and TERMINAL (js/terminal.js), and runs the hero terminal.
 *   - language toggle (ko/en, remembered in localStorage)
 *   - hero terminal: types each project's command, then its output
 *   - work list: featured projects first, the rest compact below;
 *     a row opens project.html?id=… (plain detail page, no terminal)
 * ------------------------------------------------------------------
 */

(function () {
  "use strict";

  var STORAGE_KEY = "p4hb-lang";
  var state = { lang: "en" };

  /* ---------------- helpers ---------------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === "class") node.className = attrs[key];
      else if (key === "text") node.textContent = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) {
      if (child) node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }
  function qs(sel) {
    return document.querySelector(sel);
  }
  function t() {
    return I18N[state.lang];
  }
  function pick(obj) {
    if (!obj) return "";
    return obj[state.lang] || obj.ko || obj.en || "";
  }
  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ---------------- nav ---------------- */
  function renderNav() {
    var copy = t().nav;
    qs("[data-skip-link]").textContent = t().skipLink;
    var list = qs("[data-nav-links]");
    list.innerHTML = "";
    copy.links.forEach(function (link) {
      if (link.id === "home" || link.id === "highlights") return;
      list.appendChild(el("li", {}, [el("a", { href: "#" + link.id, text: "./" + link.id })]));
    });
    var btn = qs("[data-lang-toggle]");
    btn.textContent = copy.langToggleLabel;
    btn.setAttribute("aria-label", copy.langToggleAria);
  }

  /* ---------------- hero ---------------- */
  function renderHero() {
    var copy = t().hero;
    qs("[data-hero-eyebrow]").textContent = copy.eyebrow;
    qs("[data-hero-name]").textContent = copy.name;
    var h = qs("[data-hero-headline]");
    h.innerHTML = "";
    h.appendChild(document.createTextNode(copy.headline.pre));
    h.appendChild(el("em", { text: copy.headline.em }));
    h.appendChild(document.createTextNode(copy.headline.post));
    qs("[data-hero-sub]").textContent = copy.tagline;
    qs("[data-hero-cta]").textContent = copy.cta;
    document.title = t().meta.title;
  }

  /* ---------------- terminal ---------------- */
  var term = { timer: null, queue: [], body: null };

  function termLine(cls, text) {
    var line = el("div", { class: "term-line " + (cls || "") }, [text || ""]);
    term.body.appendChild(line);
    term.body.scrollTop = term.body.scrollHeight;
    return line;
  }
  function cursor() {
    return el("span", { class: "cursor", "aria-hidden": "true" });
  }
  function setActiveChip(id) {
    document.querySelectorAll("[data-term-chip]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-term-chip") === id);
    });
  }
  function idlePrompt() {
    var line = termLine("term-cmd term-gap", "$ ");
    line.appendChild(cursor());
    setActiveChip(null);
  }
  function linesFor(entry) {
    return (term.detailed && entry.detail) || entry.out;
  }
  function outClass(kind) {
    return "term-" + kind + (kind === "sec" ? " term-gap" : "");
  }
  function outText(o) {
    return o[0] === "sec" ? "  # " + o[1] : "  " + o[1];
  }
  function printAll(ids) {
    ids.forEach(function (id, i) {
      var entry = TERMINAL[id];
      termLine("term-cmd" + (i ? " term-gap" : ""), "$ " + entry.cmd);
      linesFor(entry).forEach(function (o) {
        termLine(outClass(o[0]), outText(o));
      });
    });
    idlePrompt();
  }
  function runNext(first) {
    var id = term.queue.shift();
    if (!id) {
      idlePrompt();
      return;
    }
    var entry = TERMINAL[id];
    setActiveChip(id);
    var line = termLine("term-cmd" + (first ? "" : " term-gap"), "$ ");
    var text = document.createTextNode("");
    var cur = cursor();
    line.appendChild(text);
    line.appendChild(cur);
    var i = 0;
    (function typeChar() {
      if (i < entry.cmd.length) {
        text.nodeValue += entry.cmd.charAt(i++);
        term.timer = setTimeout(typeChar, 28 + Math.random() * 45);
        return;
      }
      cur.remove();
      var n = 0;
      (function outLine() {
        var lines = linesFor(entry);
        if (n < lines.length) {
          var o = lines[n++];
          termLine(outClass(o[0]), outText(o));
          term.timer = setTimeout(outLine, term.detailed ? 90 : 180);
          return;
        }
        term.timer = setTimeout(function () {
          runNext(false);
        }, 500);
      })();
    })();
  }
  function play(ids, detailed) {
    clearTimeout(term.timer);
    term.detailed = !!detailed;
    term.body.innerHTML = "";
    if (reducedMotion()) {
      printAll(ids);
      return;
    }
    term.queue = ids.slice();
    runNext(true);
  }
  function renderChips() {
    var box = qs("[data-term-chips]");
    box.innerHTML = "";
    var featured = PLAY_ORDER.filter(function (id) {
      return TERMINAL[id];
    });
    var others = PROJECTS.map(function (p) {
      return p.id;
    }).filter(function (id) {
      return TERMINAL[id] && featured.indexOf(id) === -1;
    });
    function chip(id, minor) {
      var b = el("button", {
        type: "button",
        class: "chip" + (minor ? " chip--minor" : ""),
        "data-term-chip": id,
        text: TERMINAL[id].label || id,
      });
      b.addEventListener("click", function () {
        play([id], true);
      });
      box.appendChild(b);
    }
    featured.forEach(function (id) {
      chip(id, false);
    });
    others.forEach(function (id) {
      chip(id, true);
    });
    var all = el("button", { type: "button", class: "chip chip--ghost", text: "↻ all" });
    all.addEventListener("click", function () {
      play(featured);
    });
    box.appendChild(all);
  }
  function initTerminal() {
    term.body = qs("[data-term-body]");
    renderChips();
    play(PLAY_ORDER);
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mq.addEventListener) {
        mq.addEventListener("change", function () {
          play(PLAY_ORDER);
        });
      }
    }
  }

  /* ---------------- work ---------------- */
  function projectHref(p) {
    if (p.readme) return "project.html?id=" + encodeURIComponent(p.id);
    var links = p.links || {};
    return links.site || links.appstore || links.github || links.notion || links.other || null;
  }

  function workRow(p, minor) {
    var links = p.links || {};
    var detail = p.readme ? "project.html?id=" + encodeURIComponent(p.id) : null;
    var site = links.site || links.appstore || null;
    var primary = detail || site || links.github || links.notion || links.other || null;

    var nameNode = primary
      ? el("a", { class: "work-name work-link", href: primary }, [pick(p.name)])
      : el("span", { class: "work-name" }, [pick(p.name)]);
    if (primary && primary !== detail) {
      nameNode.setAttribute("target", "_blank");
      nameNode.setAttribute("rel", "noopener noreferrer");
    }

    var meta = el("span", { class: "work-meta mono", text: p.period || pick(p.status) });
    var desc = el("span", { class: "work-desc" }, [el("span", { text: pick(p.tagline) })]);

    if (!minor) {
      var hl = (p.highlights && p.highlights[state.lang]) || [];
      if (hl.length) {
        var ul = el("ul", { class: "work-points" });
        hl.forEach(function (h) {
          ul.appendChild(el("li", { text: h }));
        });
        desc.appendChild(ul);
      }
      if (p.stack && p.stack.length) {
        desc.appendChild(el("span", { class: "work-stack mono", text: p.stack.join(" · ") }));
      }
    } else if (p.stack && p.stack.length) {
      desc.appendChild(el("span", { class: "work-stack mono", text: p.stack.slice(0, 4).join(" · ") }));
    }

    if (p.screens && p.screens.length) {
      var strip = el("span", { class: "work-screens" });
      p.screens.forEach(function (sc) {
        strip.appendChild(el("img", { src: sc.src, alt: pick(sc.alt), loading: "lazy" }));
      });
      desc.appendChild(strip);
    }

    var actions = el("span", { class: "work-actions" });
    if (site) {
      actions.appendChild(
        el("a", { class: "work-btn mono", href: site, target: "_blank", rel: "noopener noreferrer" }, ["Website ↗"])
      );
    }
    return el("div", { class: "work-row" + (minor ? " work-row--minor" : "") + (primary ? " is-link" : "") }, [
      meta,
      nameNode,
      desc,
      actions,
    ]);
  }

  function renderWork() {
    var copy = t().projects;
    qs("[data-projects-title]").textContent = copy.title;
    qs("[data-projects-other]").textContent = copy.otherTitle;
    var featured = qs("[data-work-featured]");
    var minor = qs("[data-work-minor]");
    featured.innerHTML = "";
    minor.innerHTML = "";
    PROJECTS.forEach(function (p) {
      (p.featured ? featured : minor).appendChild(workRow(p, !p.featured));
    });
  }

  /* ---------------- experience ---------------- */
  function renderExperience() {
    var copy = t().experience;
    qs("[data-experience-title]").textContent = copy.title;
    var box = qs("[data-experience]");
    box.innerHTML = "";
    copy.items.forEach(function (item) {
      var ul = el("ul", { class: "exp-points" });
      (item.bullets || []).forEach(function (b) {
        ul.appendChild(
          el("li", {}, [b.label ? el("strong", { text: b.label + " — " }) : null, b.text])
        );
      });
      box.appendChild(
        el("article", { class: "exp" }, [
          el("p", { class: "exp-period mono", text: item.period }),
          el("div", { class: "exp-main" }, [
            el("h3", { class: "exp-org" }, [
              item.org,
              item.badge ? el("span", { class: "exp-badge mono", text: item.badge }) : null,
            ]),
            el("p", { class: "exp-role", text: item.role }),
            ul,
          ]),
        ])
      );
    });
  }

  /* ---------------- skills ---------------- */
  function renderSkills() {
    var copy = t().skills;
    qs("[data-skills-title]").textContent = copy.title;
    var box = qs("[data-skills]");
    box.innerHTML = "";
    copy.groups.forEach(function (g) {
      box.appendChild(
        el("div", { class: "skill-group" }, [
          el("p", { class: "skill-label mono", text: g.label }),
          el("p", { class: "skill-items", text: g.items.join(" · ") }),
        ])
      );
    });
  }

  /* ---------------- footer ---------------- */
  function renderFooter() {
    var copy = t().footer;
    qs("[data-footer-title]").textContent = copy.title;
    qs("[data-footer-body]").textContent = copy.body;
    qs("[data-footer-copyright]").textContent = copy.copyright;
  }

  /* ---------------- glow ---------------- */
  function initGlow() {
    if (reducedMotion()) return;
    var glow = qs(".glow");
    window.addEventListener(
      "pointermove",
      function (e) {
        glow.style.setProperty("--x", e.clientX + "px");
        glow.style.setProperty("--y", e.clientY + "px");
      },
      { passive: true }
    );
  }

  /* ---------------- boot ---------------- */
  function renderAll() {
    document.documentElement.lang = state.lang;
    renderNav();
    renderHero();
    renderWork();
    renderExperience();
    renderSkills();
    renderFooter();
  }

  function init() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ko" || saved === "en") state.lang = saved;
    } catch (e) {}
    renderAll();
    initTerminal();
    initGlow();
    qs("[data-lang-toggle]").addEventListener("click", function () {
      state.lang = state.lang === "ko" ? "en" : "ko";
      try {
        localStorage.setItem(STORAGE_KEY, state.lang);
      } catch (e) {}
      renderAll();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
