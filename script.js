document.addEventListener('DOMContentLoaded', () => {
  const year = new Date().getFullYear();
  const footer = document.querySelector('.site-footer');

  if (footer) {
    const tag = document.createElement('p');
    tag.className = 'copyright';
    tag.textContent = `© ${year} Charles Donvito`;
    footer.insertBefore(tag, footer.querySelector('.attribution'));
  }
});
