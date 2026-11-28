(function() {
  var items = document.querySelectorAll('.faq-item');
  items.forEach(function(item) {
    var btn = item.querySelector('.faq-q');
    if (btn) {
      btn.addEventListener('click', function() {
        item.classList.toggle('open');
      });
    }
  });
  var closeBtn = document.getElementById('floatingResultClose');
  var adBox = document.getElementById('floatingResultAd');
  if (closeBtn && adBox) {
    closeBtn.addEventListener('click', function() {
      adBox.style.display = 'none';
    });
  }
})();
