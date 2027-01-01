const viewer = document.createElement('dialog');
if (viewer.showModal) {
  viewer.setAttribute('aria-label', 'Image preview');
  viewer.innerHTML = '<div><a target="_blank" rel="noopener">Full resolution ↗</a><button>Close ×</button></div><img alt="">';
  document.body.append(viewer);
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target.closest('button')) viewer.close();
  });
  document.querySelectorAll('.photo').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const image = viewer.querySelector('img');
    image.src = viewer.querySelector('a').href = link.href;
    image.alt = link.querySelector('img').alt;
    viewer.showModal();
    viewer.querySelector('button').focus();
  }));
}
