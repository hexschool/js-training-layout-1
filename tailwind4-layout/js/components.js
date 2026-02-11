document.addEventListener('DOMContentLoaded', () => {
  // === Navbar Toggle ===
  document.querySelectorAll('[data-toggle="navbar"]').forEach((toggler) => {
    toggler.addEventListener('click', () => {
      const nav = toggler.closest('nav');
      const collapse = nav.querySelector('.navbar-collapse');
      if (collapse) collapse.classList.toggle('show');
    });
  });

  // === Accordion ===
  document.querySelectorAll('[data-toggle="accordion"]').forEach((header) => {
    header.addEventListener('click', () => {
      const targetId = header.getAttribute('data-target');
      const target = document.querySelector(targetId);
      const parentSelector = header.getAttribute('data-parent');

      // Close siblings if parent is specified (accordion behavior)
      if (parentSelector) {
        const parent = document.querySelector(parentSelector);
        if (parent) {
          parent.querySelectorAll('.accordion-collapse.show').forEach((openItem) => {
            if (openItem.id !== targetId.substring(1)) {
              openItem.classList.remove('show');
              // Mark sibling header as collapsed
              const siblingHeader = parent.querySelector(
                `[data-target="#${openItem.id}"]`
              );
              if (siblingHeader) siblingHeader.classList.add('collapsed');
            }
          });
        }
      }

      if (target) target.classList.toggle('show');
      header.classList.toggle('collapsed');
    });
  });

  // === Carousel ===
  document.querySelectorAll('.carousel').forEach((carousel) => {
    const inner = carousel.querySelector('.carousel-inner');
    const items = carousel.querySelectorAll('.carousel-item');
    if (!inner || items.length === 0) return;

    let current = 0;
    const total = items.length;

    function goTo(index) {
      current = ((index % total) + total) % total;
      inner.style.transform = `translateX(-${current * 100}%)`;
    }

    const prevBtn = carousel.querySelector('.carousel-control-prev');
    const nextBtn = carousel.querySelector('.carousel-control-next');

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        goTo(current - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        goTo(current + 1);
      });
    }

    // Auto-play
    if (carousel.dataset.ride === 'carousel') {
      setInterval(() => goTo(current + 1), 5000);
    }
  });
});
