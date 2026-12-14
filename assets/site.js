/* Lee Vallett Handyman and Gardening: shared script for every page */

/* Native disclosures handle taps and keyboard activation without JavaScript. */
(function () {
  function closeOtherMenus(event) {
    document.querySelectorAll('.nav details[open]').forEach(function (menu) {
      if (!menu.contains(event.target)) menu.open = false;
    });
  }
  document.addEventListener('click', closeOtherMenus);
  document.addEventListener('focusin', closeOtherMenus);
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    var menu = document.querySelector('.nav details[open]');
    if (menu) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
})();

/* Visitor counting (GoatCounter: free, no cookies).
   1. Create a site at https://www.goatcounter.com with the code below.
   2. Put the code here, e.g. 'leevallett'. Leave it empty to switch counting off.
   Links with data-goatcounter-click (call, WhatsApp, email) are counted as events,
   and a sent form shows up as a visit to /thanks/. */
var GOATCOUNTER_CODE = '';

(function () {
  if (GOATCOUNTER_CODE) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count');
    document.head.appendChild(s);
  }

  /* Phone photos are often 3-6 MB each and the form service accepts 10 MB in total,
     so shrink photos in the browser before they are sent. */
  var MAX_FILES = 5, MAX_EDGE = 1600, QUALITY = 0.8, LIMIT = 9.5 * 1024 * 1024;

  function shrink(file) {
    return new Promise(function (resolve) {
      if (!/^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type) || file.size < 400 * 1024) { resolve(file); return; }
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var scale = Math.min(1, MAX_EDGE / Math.max(img.width, img.height));
        var c = document.createElement('canvas');
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (blob) {
          if (!blob || blob.size >= file.size) { resolve(file); return; }
          var name = file.name.replace(/\.[^.]+$/, '') + '.jpg';
          resolve(new File([blob], name, { type: 'image/jpeg' }));
        }, 'image/jpeg', QUALITY);
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });
  }

  document.querySelectorAll('input[type="file"][data-photos]').forEach(function (input) {
    var note = document.getElementById(input.getAttribute('aria-describedby'));
    var original = note ? note.textContent : '';
    input.addEventListener('change', function () {
      var files = Array.prototype.slice.call(input.files || []);
      if (!files.length) { if (note) note.textContent = original; return; }
      var trimmed = files.length > MAX_FILES;
      if (trimmed) files = files.slice(0, MAX_FILES);
      if (note) note.textContent = 'Getting your photos ready…';
      Promise.all(files.map(shrink)).then(function (out) {
        var total = out.reduce(function (n, f) { return n + f.size; }, 0);
        try {
          var dt = new DataTransfer();
          out.forEach(function (f) { dt.items.add(f); });
          input.files = dt.files;
        } catch (e) { /* older browsers: send as chosen */ }
        if (!note) return;
        if (total > LIMIT) {
          note.textContent = 'Those photos are too big to send together. Try fewer, or send them on WhatsApp instead.';
        } else {
          note.textContent = out.length + (out.length === 1 ? ' photo' : ' photos') + ' ready to send.' +
            (trimmed ? ' Only the first ' + MAX_FILES + ' will be sent.' : '');
        }
      });
    });
  });
})();
