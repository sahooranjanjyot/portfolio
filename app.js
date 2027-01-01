const select = s => document.querySelector(s);
const modal = select('#detail');
const modes = document.querySelectorAll('[data-mode]');
modes.forEach(btn => btn.addEventListener('click', () => {
  select('#collection').className = btn.dataset.mode;
  modes.forEach(other => other.setAttribute('aria-pressed', String(btn === other)));
}));
const cards = document.querySelectorAll('[data-show]');
cards.forEach(button => {
  button.addEventListener('click', () => {
    const id = button.dataset.show;
    document.querySelectorAll('.case').forEach(s => { s.hidden = s.id !== 'case-' + id; });
    select('#artwork').src = button.querySelector('img').src;
    modal.setAttribute('aria-labelledby','title-' + id);
    modal.showModal();
    modal.scrollTop = 0;
  });
});
select('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => {
  if(e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
});
function estimate() {
  const rate = Number(select('#shoppers').value);
  const count = Number(select('#steps').value);
  select('#checkouts').textContent = 'At this rate, ' + (rate*10).toLocaleString('en-GB') + ' checkouts would run in ten minutes.';
  select('#rate').value = rate;
  select('#count').value = count;
  select('#rps').textContent = (rate*count/60).toLocaleString('en-GB');
  select('#total').textContent = (rate*count*10).toLocaleString('en-GB');
}
document.querySelectorAll('.lab input').forEach(el => el.addEventListener('input',estimate));
estimate();

document.querySelectorAll('button[data-group]').forEach(button => {
  button.addEventListener('click', () => {
    button.closest('[role="group"]').querySelectorAll('button').forEach(option => {
      const selected = option === button;
      option.setAttribute('aria-pressed', String(selected));
      document.getElementById(option.getAttribute('aria-controls')).hidden = !selected;
    });
  });
});
