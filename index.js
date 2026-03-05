document.addEventListener('DOMContentLoaded', () => {
  const select = document.querySelector('.select');
  const selectLabelBlock = document.querySelector('.select-label');
  const selectLabel = document.querySelector('.select-label__label');
  const options = document.querySelector('.select-options');
  const labelArrow = document.querySelector('.select-label__arrow');
  select.addEventListener('click', (e) => {
    if (e.target.closest('.select-label')) {
      selectLabelBlock.classList.toggle('opened');
      labelArrow.style.transform = options.style.display ? 'rotate(0deg)' : '';
      options.style.display = options.style.display ? '' : 'none';
    }
    if (e.target.closest('.select-options__option')) {
      selectLabel.innerText = e.target.textContent;
      selectLabelBlock.classList.toggle('opened');
      labelArrow.style.transform = options.style.display ? 'rotate(0deg)' : '';
      options.style.display = options.style.display ? '' : 'none';
    }
  });
});
