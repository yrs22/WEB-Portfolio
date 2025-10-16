window.addEventListener('load', () => {
  // === Init Lucide Icons ===
  lucide.createIcons();

  // === Mobile Menu Toggle ===
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // === Scrollspy Navigation ===
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');
  const mobileNavLinks = document.querySelectorAll('#mobile-menu a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');

        // Desktop nav
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });

        // Mobile nav
        mobileNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.3, rootMargin: "0px 0px -100px 0px" });

  sections.forEach(section => observer.observe(section));

  // === Smooth Scroll untuk semua link ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // === Portfolio Detail Section ===
  window.showPortfolioDetail = (element) => {
    const title = element.getAttribute("data-title");
    const category = element.getAttribute("data-category");
    const img = element.getAttribute("data-img");
    const desc = element.getAttribute("data-desc");

    document.getElementById("detailTitle").innerText = title;
    document.getElementById("detailCategory").innerText = category;
    document.getElementById("detailImage").src = img;
    document.getElementById("detailDesc").innerText = desc;

    // tampilkan section detail
    document.getElementById("portfolio-detail").classList.remove("hidden");

    // scroll otomatis ke section detail
    document.getElementById("portfolio-detail").scrollIntoView({
      behavior: "smooth"
    });
  };

  window.hidePortfolioDetail = () => {
    document.getElementById("portfolio-detail").classList.add("hidden");

    // balik scroll ke grid portfolio
    document.getElementById("portfolio").scrollIntoView({
      behavior: "smooth"
    });
  };
});
