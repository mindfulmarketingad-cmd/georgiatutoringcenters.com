(function () {
  function isAppleMapsDevice() {
    var ua = navigator.userAgent || "";
    if (/iP(hone|ad|od)/.test(ua)) return true;
    return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }

  function isMobileDevice() {
    if (isAppleMapsDevice()) return true;
    return /Android|Mobile/i.test(navigator.userAgent || "");
  }

  function appleMapsUrl(link) {
    var lat = link.getAttribute("data-lat");
    var lng = link.getAttribute("data-lng");
    var address = link.getAttribute("data-address") || "";
    var name = link.getAttribute("data-name") || "";
    var dest = "";
    if (lat && lng) dest = lat + "," + lng;
    else if (address) dest = encodeURIComponent(address);
    if (!dest) return "";
    var url = "https://maps.apple.com/?daddr=" + dest;
    if (name) url += "&q=" + encodeURIComponent(name);
    return url;
  }

  function applyLink(link) {
    if (isAppleMapsDevice()) {
      var next = appleMapsUrl(link);
      if (next) link.setAttribute("href", next);
    }
    if (isMobileDevice()) {
      link.removeAttribute("target");
      if (link.getAttribute("rel") === "noopener noreferrer") link.removeAttribute("rel");
    } else {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }
  }

  function applyAll() {
    var links = document.querySelectorAll("a[data-directions]");
    for (var i = 0; i < links.length; i++) applyLink(links[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyAll);
  } else {
    applyAll();
  }

  document.addEventListener(
    "click",
    function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var link = target.closest("a[data-directions]");
      if (link) applyLink(link);
    },
    true
  );
})();
