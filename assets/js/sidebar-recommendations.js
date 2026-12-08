(function () {
  "use strict";

  var STORAGE_KEY = "developerlife_reading_history";
  var MAX_HISTORY = 20;
  var MAX_ITEMS = 8;

  function normalizeUrl(url) {
    if (typeof url !== "string") return "";
    var normalized = url.trim().replace(/index\.html$/, "");
    if (!normalized) return "";
    if (normalized.charAt(0) !== "/") normalized = "/" + normalized;
    if (normalized.charAt(normalized.length - 1) !== "/") normalized += "/";
    return normalized;
  }

  function readHistory() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (entry) {
        return (
          entry &&
          typeof entry.url === "string" &&
          Array.isArray(entry.categories)
        );
      });
    } catch (_) {
      return [];
    }
  }

  function writeHistory(history) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (_) {
      // Ignore storage errors (private browsing, quota exceeded, etc.).
    }
  }

  function clearHistory() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (_) {
      // Ignore storage errors.
    }
  }

  function recordPostVisit(sidebar) {
    var postUrl = normalizeUrl(sidebar.dataset.postUrl || "");
    if (!postUrl) return;

    var categories = [];
    try {
      var parsed = JSON.parse(sidebar.dataset.postCategories || "[]");
      if (Array.isArray(parsed)) {
        categories = parsed.filter(function (c) {
          return typeof c === "string" && c.trim().length > 0;
        });
      }
    } catch (_) {
      categories = [];
    }

    var history = readHistory().filter(function (entry) {
      return normalizeUrl(entry.url) !== postUrl;
    });

    history.unshift({
      url: postUrl,
      categories: categories,
      ts: Date.now(),
    });

    if (history.length > MAX_HISTORY) {
      history = history.slice(0, MAX_HISTORY);
    }

    writeHistory(history);
  }

  function decodeHtmlEntities(str) {
    if (typeof str !== "string" || str.indexOf("&") === -1) return str || "";
    try {
      var doc = new DOMParser().parseFromString(str, "text/html");
      return doc.documentElement.textContent || str;
    } catch (_) {
      return str;
    }
  }

  function formatDate(dateStr) {
    if (typeof dateStr !== "string") return "";
    var match = dateStr.trim().match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
    if (!match) return dateStr.trim();
    return match[2] + " " + parseInt(match[1], 10) + ", " + match[3];
  }

  function slugifyCategory(cat) {
    return cat
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function parseCategories(categoryStr) {
    if (typeof categoryStr !== "string" || !categoryStr.trim()) return [];
    return categoryStr
      .split(",")
      .map(function (c) {
        return c.trim();
      })
      .filter(Boolean);
  }

  function createCardElement(post, categories) {
    var li = document.createElement("li");
    li.className = "sidebar-related-item";

    var link = document.createElement("a");
    link.href = post.url;

    var meta = document.createElement("p");
    meta.className = "sidebar-related-meta";

    var metaParts = [];
    var formattedDate = formatDate(post.date);
    if (formattedDate) metaParts.push(formattedDate);

    if (categories.length > 0) {
      var tags = categories
        .slice(0, 3)
        .map(function (c) {
          return "#" + slugifyCategory(c);
        })
        .join(" ");
      metaParts.push(tags);
    }
    meta.textContent = metaParts.join(" • ");

    var title = document.createElement("span");
    title.className = "sidebar-related-title";
    title.textContent = decodeHtmlEntities(post.title);

    link.appendChild(meta);
    link.appendChild(title);
    li.appendChild(link);
    return li;
  }

  function setHeading(headingEl, text, emoji) {
    headingEl.textContent = text;
    var emojiSpan = document.createElement("span");
    emojiSpan.className = "heading-emoji";
    emojiSpan.textContent = " " + emoji;
    headingEl.appendChild(emojiSpan);
  }

  function renderRecommendations(container) {
    var history = readHistory();
    if (history.length === 0) return;

    var categoryWeights = Object.create(null);
    var readUrls = Object.create(null);

    history.forEach(function (entry, idx) {
      readUrls[normalizeUrl(entry.url)] = true;
      var weight = 1.0 - (idx / MAX_HISTORY) * 0.7;
      entry.categories.forEach(function (cat) {
        categoryWeights[cat] = (categoryWeights[cat] || 0) + weight;
      });
    });

    if (Object.keys(categoryWeights).length === 0) return;

    var searchUrl = container.dataset.searchUrl || "/search.json";
    var excludeCategory = container.dataset.excludeCategory || "";
    var headingEl = document.getElementById("sidebar-recommendations-heading");
    var listEl = document.getElementById("sidebar-recommendations-list");
    var clearBtn = document.getElementById("sidebar-clear-history");

    if (!headingEl || !listEl) return;

    // Snapshot static prefill so clearing history restores it immediately.
    var originalHeadingNodes = Array.prototype.slice.call(headingEl.childNodes).map(
      function (node) {
        return node.cloneNode(true);
      }
    );
    var originalListNodes = Array.prototype.slice.call(listEl.children).map(
      function (node) {
        return node.cloneNode(true);
      }
    );

    fetch(searchUrl)
      .then(function (response) {
        if (!response.ok) throw new Error("Failed to fetch search.json");
        return response.json();
      })
      .then(function (posts) {
        if (!Array.isArray(posts)) return;

        var matched = [];
        var fallbackUnread = [];

        posts.forEach(function (post, idx) {
          if (!post || typeof post.url !== "string") return;
          var normUrl = normalizeUrl(post.url);
          if (readUrls[normUrl]) return;

          var cats = parseCategories(post.category);
          if (excludeCategory && cats.indexOf(excludeCategory) !== -1) return;

          var score = 0;
          cats.forEach(function (cat) {
            if (categoryWeights[cat]) {
              score += categoryWeights[cat];
            }
          });

          if (score > 0) {
            matched.push({ post: post, categories: cats, score: score, idx: idx });
          } else {
            fallbackUnread.push({ post: post, categories: cats });
          }
        });

        if (matched.length === 0) return;

        matched.sort(function (a, b) {
          if (b.score !== a.score) return b.score - a.score;
          return a.idx - b.idx;
        });

        var selected = matched.slice(0, MAX_ITEMS);
        if (selected.length < MAX_ITEMS) {
          var needed = MAX_ITEMS - selected.length;
          selected = selected.concat(fallbackUnread.slice(0, needed));
        }

        var fragment = document.createDocumentFragment();
        selected.forEach(function (item) {
          fragment.appendChild(createCardElement(item.post, item.categories));
        });

        listEl.textContent = "";
        listEl.appendChild(fragment);
        setHeading(headingEl, "Recommended for you", "✨");

        if (clearBtn) {
          clearBtn.hidden = false;
          clearBtn.addEventListener("click", function () {
            clearHistory();
            headingEl.textContent = "";
            originalHeadingNodes.forEach(function (node) {
              headingEl.appendChild(node.cloneNode(true));
            });
            listEl.textContent = "";
            originalListNodes.forEach(function (node) {
              listEl.appendChild(node.cloneNode(true));
            });
            clearBtn.hidden = true;
          });
        }
      })
      .catch(function () {
        // Keep static prefill intact on any network or parse error.
      });
  }

  function init() {
    var sidebar = document.querySelector(".sidebar");
    if (sidebar && sidebar.dataset.postUrl) {
      recordPostVisit(sidebar);
      return;
    }

    var recommendations = document.getElementById("sidebar-recommendations");
    if (recommendations) {
      renderRecommendations(recommendations);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
