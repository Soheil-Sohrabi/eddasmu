window.addEventListener('load', () => {
  const loader = document.getElementById('loader');     
  const mainContent = document.getElementById('main-content'); 

  loader.style.opacity = '0';
  loader.style.transition = 'opacity 0.5s ease';

  setTimeout(() => {
    loader.style.display = 'none';
    mainContent.style.display = 'flex';
  }, 500);
});



