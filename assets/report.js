/* Builds a pre-filled "report a problem" email so support tickets always include the
   application, page, time, browser, and a prompt for the error code. Attaches to any
   <a class="report-link">. Sends to a DNS-configured (Google Workspace) address. */
(function () {
  var TO = "hello@omegapointsolutions.com";
  function buildHref() {
    var lines = [
      "Application: Omega Point Threat ID",
      "Page / URL: " + location.href,
      "Time: " + new Date().toString(),
      "Browser: " + navigator.userAgent,
      "Screen: " + (window.screen ? screen.width + "x" + screen.height : "n/a"),
      "",
      "Error code / message (if any): ",
      "What were you doing when it happened: ",
      "Steps to reproduce: ",
      ""
    ];
    var subject = "[Threat ID] Problem report — " + (document.title || location.pathname);
    return "mailto:" + TO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
  }
  // set the href fresh on each click so time/URL are current
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a.report-link") : null;
    if (a) a.setAttribute("href", buildHref());
  }, true);
})();
