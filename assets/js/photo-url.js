/**
 * Photo URL helper for resolving and validating image paths.
 */
(function (w) {
  'use strict';

  var NAME = '[A-Za-z0-9][A-Za-z0-9._-]*\\.(?:webp|jpe?g|png)';
  var ASSET_IMG = new RegExp('^assets/images/' + NAME + '$');
  var REL_IMG = new RegExp('^img/' + NAME + '$');
  var DATA = /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/]+={0,2}$/;

  function raw(url) {
    var u = url && typeof url === 'object' && url.url ? url.url : url;
    return u == null ? '' : String(u).trim();
  }

  function photoValue(url) {
    var u = raw(url);
    if (!u) return '';
    if (ASSET_IMG.test(u) || REL_IMG.test(u) || DATA.test(u) || /^https?:\/\//i.test(u)) {
      return u;
    }
    return u;
  }

  function resolvePhoto(url) {
    var u = photoValue(url);
    if (!u) return '';
    if (REL_IMG.test(u)) {
      return 'assets/images/' + u.slice(4);
    }
    return u;
  }

  w.photoValue = photoValue;
  w.resolvePhoto = resolvePhoto;
})(window);
