(function () {
  'use strict';

  var overlay = null;
  var styleInjected = false;

  function injectStyle() {
    if (styleInjected) return;
    styleInjected = true;
    var style = document.createElement('style');
    style.textContent =
      '.archive-notice-backdrop{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(8,6,7,.64);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);}' +
      '.archive-notice-box{width:min(420px,100%);box-sizing:border-box;padding:28px 24px 20px;border-radius:16px;border:1px solid rgba(255,255,255,.16);background:#14110e;color:#f5efe6;box-shadow:0 24px 80px rgba(0,0,0,.55);text-align:center;font-family:inherit;}' +
      '.archive-notice-text{margin:0 0 22px;font-size:18px;line-height:1.7;letter-spacing:.04em;}' +
      '.archive-notice-close{min-width:104px;padding:9px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:transparent;color:#f5efe6;font:inherit;font-size:14px;letter-spacing:.08em;cursor:pointer;}' +
      '.archive-notice-close:hover,.archive-notice-close:focus-visible{background:rgba(255,255,255,.1);outline:none;}' +
      '.archive-notice-close:focus-visible{box-shadow:0 0 0 2px rgba(245,239,230,.55);}';
    document.head.appendChild(style);
  }

  function close() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.removeEventListener('keydown', onKeydown);
  }

  function onKeydown(event) {
    if (event.key === 'Escape') close();
  }

  function show() {
    if (overlay) return;
    injectStyle();
    overlay = document.createElement('div');
    overlay.className = 'archive-notice-backdrop';
    overlay.innerHTML =
      '<div class="archive-notice-box" role="dialog" aria-modal="true" aria-labelledby="archive-notice-text">' +
        '<p class="archive-notice-text" id="archive-notice-text">感谢相伴，后会无期</p>' +
        '<button type="button" class="archive-notice-close">关闭</button>' +
      '</div>';
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay || event.target.closest('.archive-notice-close')) close();
    });
    document.body.appendChild(overlay);
    document.addEventListener('keydown', onKeydown);
    var button = overlay.querySelector('.archive-notice-close');
    if (button) button.focus();
  }

  window.__archiveNotice = show;

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('.archive-notice-box')) return;
    var entry = target.closest('a[href*="comments.html"], .start-entry-comments, #exportToCommentsBtn');
    if (!entry) {
      var control = target.closest('button, a');
      if (control && /评论区/.test(control.textContent || '')) entry = control;
    }
    if (!entry) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    show();
  }, true);
})();
