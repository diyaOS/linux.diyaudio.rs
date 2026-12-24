(() => {
 const links = Array.from(document.querySelectorAll('.lang a'));
 const sync = () => {
  for(const link of links) {
   const dest = new URL(link.href);
   dest.hash = location.hash;
   link.href = dest.href;
  }
 };
 sync();
 window.addEventListener('hashchange',sync);
})();
