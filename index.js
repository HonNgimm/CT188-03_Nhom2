document.querySelectorAll('.price-filter').forEach(function(selectElement) {
  selectElement.addEventListener('change', function() {
    const thisSection = this.closest('.main');
    // 1) Reset section kia:
    const otherSectionSelector = thisSection.classList.contains('main-1')
      ? '.main-3'
      : '.main-1';
    const otherSection = document.querySelector(otherSectionSelector);
    if (otherSection) {
      // Mở lại tất cả product-card
      otherSection.querySelectorAll('.product-card')
                  .forEach(c => c.style.display = '');
      // Reset dropdown của section kia về 'all'
      const otherFilter = otherSection.querySelector('.price-filter');
      if (otherFilter) otherFilter.value = 'all';
    }

    // 2) Tiếp tục lọc cho thisSection như bình thường
    const selectedValue = this.value;
    thisSection.querySelectorAll('.product-card').forEach(function(card) {
      const priceElem = card.querySelector('.new-price') || card.querySelector('.normal-price');
      if (!priceElem) return;
      const priceText = priceElem.textContent.replace(/\./g, '').replace(/[đ,]/g, '');
      const priceValue = parseInt(priceText);

      let show = false;
      if (selectedValue === 'all') {
        show = true;
      } else if (selectedValue === 'under-100' && priceValue < 100000) {
        show = true;
      } else if (selectedValue === '100-200' && priceValue >= 100000 && priceValue <= 200000) {
        show = true;
      } else if (selectedValue === 'above-200' && priceValue > 200000) {
        show = true;
      }
      card.style.display = show ? '' : 'none';
    });
  });
});
