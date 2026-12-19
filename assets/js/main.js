// Dark/Light switch and [Copy] for BibTeX. The site reads fine without this file.
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('theme');
  var colour = document.querySelector('meta[name="theme-color"]');

  function dark() {
    return root.dataset.theme === 'dark';
  }
  function label() {
    toggle.textContent = dark() ? 'Light' : 'Dark';
    toggle.setAttribute('aria-label', 'Switch to ' + (dark() ? 'light' : 'dark') + ' theme');
    if (colour) colour.content = dark() ? '#13161b' : '#ffffff';
  }
  if (toggle) {
    toggle.hidden = false;
    label();
    toggle.addEventListener('click', function () {
      var next = dark() ? 'light' : 'dark';
      if (next === 'dark') root.dataset.theme = 'dark';
      else delete root.dataset.theme;
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
  }

  document.querySelectorAll('button.copy').forEach(function (button) {
    var box = button.closest('.bib');
    var status = box.querySelector('[role="status"]');
    button.hidden = false;
    button.addEventListener('click', function () {
      var text = box.querySelector('code').textContent;
      var done = function (ok) {
        status.textContent = ok ? 'Copied' : 'Select the text and copy it by hand';
        setTimeout(function () { status.textContent = ''; }, 2500);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  });
})();
