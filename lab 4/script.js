// Mobile navigation, local search, voting and comments.
const menu = document.querySelector('.menu');
if (menu) menu.addEventListener('click', () => {
  const open = document.querySelector('.links').classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
const search = document.querySelector('input[type=search]');
if (search) search.addEventListener('input', () => {
  document.querySelectorAll('.post').forEach(post => {
    post.hidden = !post.textContent.toLowerCase().includes(search.value.toLowerCase());
  });
});
document.querySelectorAll('.post').forEach(post => {
  const count = post.querySelector('.count');
  if (!count) return;
  const initial = Number(count.textContent);
  let vote = 0;
  post.querySelectorAll('.vote').forEach(button => button.addEventListener('click', () => {
    const next = Number(button.dataset.change);
    vote = vote === next ? 0 : next;
    count.textContent = initial + vote;
    post.querySelectorAll('.vote').forEach(b => {
      const active = Number(b.dataset.change) === vote;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }));
  const comments = post.querySelector('.comments');
  post.querySelector('.comment').addEventListener('click', () => { comments.hidden = !comments.hidden; });
  post.querySelector('.add-comment').addEventListener('click', () => {
    const input = comments.querySelector('input');
    if (!input.value.trim()) return;
    const li = document.createElement('li');
    li.textContent = input.value.trim();
    comments.querySelector('ul').append(li);
    input.value = '';
  });
});
const form = document.querySelector('form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  alert('Form submitted successfully (local demo).');
});
