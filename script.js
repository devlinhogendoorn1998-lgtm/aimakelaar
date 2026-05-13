(function () {
    var btn     = document.getElementById('hamburger-btn');
    var menu    = document.getElementById('side-menu');
    var overlay = document.getElementById('menu-overlay');

    function openMenu() {
        menu.classList.add('open');
        overlay.classList.add('active');
        btn.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
        menu.classList.remove('open');
        overlay.classList.remove('active');
        btn.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function () {
        menu.classList.contains('open') ? closeMenu() : openMenu();
    });

    overlay.addEventListener('click', closeMenu);

    document.querySelectorAll('.acc-toggle-btn').forEach(function (accBtn) {
        accBtn.addEventListener('click', function () {
            this.closest('.side-accordion').classList.toggle('open');
        });
    });

    document.querySelectorAll('#side-menu a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });
})();

