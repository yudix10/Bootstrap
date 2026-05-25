document.addEventListener('DOMContentLoaded', () => {
  const rows = document.querySelectorAll('.gallery-row');
  const sets = [[1,2,3,4,5,6],[5,6,7,8,9,10],[2,4,6,8,9,10]];
  rows.forEach((row, index) => {
    row.innerHTML = sets[index].map(num => `
      <div class="col-6 col-md-4 col-lg-2">
        <img class="gallery-img" src="assets/gallery-${num}.svg" alt="Кадр команды ${num}">
      </div>`).join('');
  });

  document.querySelector('.contact-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const button = event.currentTarget.querySelector('button');
    button.textContent = 'Заявка отправлена!';
    button.classList.remove('btn-danger');
    button.classList.add('btn-success');
  });
});
