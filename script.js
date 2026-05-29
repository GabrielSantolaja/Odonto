const revealItems = document.querySelectorAll('.reveal');

const revealOnScroll = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.15,
  }
);

revealItems.forEach((item, idx) => {
  item.style.transitionDelay = `${idx * 80}ms`;
  revealOnScroll.observe(item);
});

const remoteImages = document.querySelectorAll('img[data-fallback]');

remoteImages.forEach((image) => {
  image.addEventListener('error', () => {
    const fallback = image.getAttribute('data-fallback');

    if (!fallback || image.src === fallback) {
      return;
    }

    image.src = fallback;
  });
});
