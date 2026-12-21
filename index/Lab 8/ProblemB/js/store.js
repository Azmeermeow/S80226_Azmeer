/* TechZone Gadget Store - store.js
   Cart counter badge, cart modal with total, toast, small extras. */
(function () {
  "use strict";

  /* cart = array of { name, price, qty } */
  var cart = [];

  var countEl = document.getElementById("cartCount");
  var listEl = document.getElementById("cartList");
  var emptyEl = document.getElementById("cartEmpty");
  var totalEl = document.getElementById("cartTotal");
  var toastEl = document.getElementById("cartToast");
  var toastBody = document.getElementById("toastBody");
  var toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2500 });

  function money(n) {
    return "RM " + n.toFixed(2);
  }

  /* Redraw the badge, the modal list and the total */
  function render() {
    var count = 0;
    var total = 0;
    listEl.innerHTML = "";

    cart.forEach(function (item) {
      count += item.qty;
      total += item.price * item.qty;

      var li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.textContent = item.name + " \u00d7 " + item.qty;

      var price = document.createElement("span");
      price.textContent = money(item.price * item.qty);
      li.appendChild(price);
      listEl.appendChild(li);
    });

    countEl.textContent = count;
    totalEl.textContent = money(total);
    emptyEl.classList.toggle("d-none", cart.length > 0);
  }

  /* Add to Cart buttons */
  document.querySelectorAll(".add-to-cart").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.dataset.name;
      var price = parseFloat(btn.dataset.price);
      var existing = cart.find(function (item) { return item.name === name; });

      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name: name, price: price, qty: 1 });
      }

      render();
      toastBody.textContent = name + " added to cart.";
      toast.show();
    });
  });

  /* Clear cart */
  document.getElementById("clearCart").addEventListener("click", function () {
    cart = [];
    render();
  });

  /* Close the mobile menu after a link is tapped */
  var menu = document.getElementById("menu");
  var collapse = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
  menu.querySelectorAll("a.nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu.classList.contains("show")) { collapse.hide(); }
    });
  });

  /* Move .active to the link of the section on screen */
  var links = document.querySelectorAll(".navbar .nav-link");
  var targets = [document.getElementById("home"),
                 document.getElementById("products"),
                 document.getElementById("contact")];
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) {
            l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    targets.forEach(function (t) { if (t) { obs.observe(t); } });
  }

  /* Contact form: Bootstrap validation + success message */
  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (form.checkValidity()) {
      success.classList.remove("d-none");
      form.reset();
      form.classList.remove("was-validated");
    } else {
      success.classList.add("d-none");
      form.classList.add("was-validated");
    }
  });

  render();
})();
