/* Rassvet Office — visible product-name branding for the packaged desktop app.
 * Runs in the local CEF pages; replaces only visible text / title / attributes,
 * never scripts, styles, code blocks or editable document content.
 * Original ONLYOFFICE Desktop Editors: Copyright (C) Ascensio System SIA, AGPL-3.0-only.
 */
(function () {
  "use strict";
  if (window.__rassvetBrandingLoaded) return;
  window.__rassvetBrandingLoaded = true;

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CODE: 1, PRE: 1, TEXTAREA: 1 };
  var reAll = /\bONLYOFFICE\b/g;
  var reDesktop = /ONLYOFFICE\s+Desktop\s+Editors/g;
  var reDocs = /ONLYOFFICE\s+Documents/g;

  function brand(text) {
    if (!text || text.indexOf("ONLYOFFICE") === -1) return text;
    return text
      .replace(reDesktop, "Rassvet Office")
      .replace(reDocs, "Rassvet Office")
      .replace(reAll, "Rassvet Office");
  }

  function brandTextNode(node) {
    var parent = node.parentNode;
    if (!parent) return;
    var tag = parent.nodeName ? parent.nodeName.toUpperCase() : "";
    if (SKIP[tag]) return;
    if (parent.isContentEditable) return;
    if (parent.closest && parent.closest('[contenteditable="true"], .document-editor, .editor-content')) return;
    var v = node.nodeValue;
    if (v && v.indexOf("ONLYOFFICE") !== -1) {
      var nv = brand(v);
      if (nv !== v) node.nodeValue = nv;
    }
  }

  function brandAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    var tag = el.nodeName ? el.nodeName.toUpperCase() : "";
    if (SKIP[tag]) return;
    ["title", "placeholder", "aria-label", "alt"].forEach(function (attr) {
      var v = el.getAttribute && el.getAttribute(attr);
      if (v && v.indexOf("ONLYOFFICE") !== -1) {
        var nv = brand(v);
        if (nv !== v) el.setAttribute(attr, nv);
      }
    });
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      brandTextNode(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      brandAttrs(root);
      if (root.isContentEditable || (root.matches && root.matches('[contenteditable="true"], script, style, code, pre, textarea'))) return;
    }
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) brandTextNode(node);
      else brandAttrs(node);
    }
  }

  function brandTitle() {
    if (document.title && document.title.indexOf("ONLYOFFICE") !== -1) {
      document.title = brand(document.title);
    }
  }

  function init() {
    brandTitle();
    walk(document.body || document.documentElement);
    try {
      var titleEl = document.querySelector("title");
      if (titleEl) {
        var moTitle = new MutationObserver(brandTitle);
        moTitle.observe(titleEl, { childList: true, characterData: true, subtree: true });
      }
    } catch (e) {}

    var scheduled = false;
    var pending = [];
    var run = function () {
      scheduled = false;
      var batch = pending;
      pending = [];
      for (var i = 0; i < batch.length; i++) {
        var m = batch[i];
        if (m.type === "characterData") brandTextNode(m.target);
        else if (m.type === "attributes") brandAttrs(m.target);
        else {
          for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        }
      }
      brandTitle();
    };
    var mo = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) pending.push(mutations[i]);
      if (scheduled) return;
      scheduled = true;
      if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
      else setTimeout(run, 16);
    });
    mo.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["title", "placeholder", "aria-label", "alt"]
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
