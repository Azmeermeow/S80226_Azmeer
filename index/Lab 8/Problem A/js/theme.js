/* Pantai Permai Resort - theme.js */
(function () {
  "use strict";

  /* Behaviour 1: footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* Behaviour 2: close the mobile menu after a link is tapped */
  var menu = document.getElementById("mainMenu");
  if (menu) {
    var collapse = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
    menu.querySelectorAll("a.nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("show")) {
          collapse.hide();
        }
      });
    });
  }

  /* Behaviour 3: highlight the nav link of the section on screen */
  var navLinks = document.querySelectorAll(".navbar .nav-link");
  var sections = document.querySelectorAll("main section[id]");

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isCurrent = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (section) { observer.observe(section); });
  }

  /* Behaviour 4: smooth scrolling for in-page links */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var id = link.getAttribute("href");
      if (id.length < 2) { return; }
      var target = document.querySelector(id);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* Form: no check-in date in the past */
  var checkin = document.getElementById("checkin");
  if (checkin) {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    checkin.min = now.getFullYear() + "-" + month + "-" + day;
  }

  /* Form: Bootstrap needs-validation pattern + success alert */
  var form = document.getElementById("bookingForm");
  var success = document.getElementById("formSuccess");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (form.checkValidity()) {
        success.classList.remove("d-none");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
        form.reset();
        form.classList.remove("was-validated");
        document.getElementById("nights").value = 2;
        document.getElementById("guests").value = 2;
      } else {
        success.classList.add("d-none");
        form.classList.add("was-validated");
      }
    });
  }
})();
