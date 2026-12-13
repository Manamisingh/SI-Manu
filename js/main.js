(function () {
  var menuToggle = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-nav-drawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      var isHidden = mobileDrawer.classList.contains('hidden');
      mobileDrawer.classList.toggle('hidden');
      menuToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });

    var mobileLinks = mobileDrawer.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileDrawer.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var copyBtn = document.getElementById('copy-email-btn');
  var copyLabel = document.getElementById('copy-email-label');
  var emailEl = document.getElementById('direct-email-value');

  if (copyBtn && copyLabel && emailEl) {
    copyBtn.addEventListener('click', function () {
      var text = emailEl.textContent.trim();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
      }

      copyLabel.textContent = 'Copied';
      setTimeout(function () {
        copyLabel.textContent = 'Copy Email';
      }, 2000);
    });
  }
})();
