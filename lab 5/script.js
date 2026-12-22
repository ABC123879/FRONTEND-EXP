const menu = document.querySelector('.menu');
if (menu) {
  menu.addEventListener('click', () => {
    const navigation = document.querySelector('.links');
    const open = navigation.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
}

const postList = document.querySelector('#postList');
const postTemplate = document.querySelector('#postTemplate');
let sortMode = 'hot';

function wirePost(post) {
  if (post.dataset.wired === 'true') return;
  post.dataset.wired = 'true';

  const count = post.querySelector('.count');
  const initialScore = Number(count.textContent);
  let vote = 0;
  post.querySelectorAll('.vote').forEach(button => {
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      const nextVote = Number(button.dataset.change);
      vote = vote === nextVote ? 0 : nextVote;
      count.textContent = String(initialScore + vote);
      post.dataset.score = count.textContent;
      post.querySelectorAll('.vote').forEach(voteButton => {
        const active = Number(voteButton.dataset.change) === vote;
        voteButton.classList.toggle('active', active);
        voteButton.setAttribute('aria-pressed', String(active));
      });
    });
  });

  const comments = post.querySelector('.comments');
  const commentButton = post.querySelector('.comment');
  commentButton.addEventListener('click', () => {
    comments.hidden = !comments.hidden;
    commentButton.setAttribute('aria-expanded', String(!comments.hidden));
    if (!comments.hidden) comments.querySelector('input').focus();
  });

  post.querySelector('.add-comment').addEventListener('click', () => {
    const input = comments.querySelector('input');
    const text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }
    const item = document.createElement('li');
    item.textContent = text;
    comments.querySelector('ul').append(item);
    input.value = '';
  });

  const saveButton = post.querySelector('.save-post');
  if (saveButton) {
    saveButton.addEventListener('click', () => {
      const saved = saveButton.getAttribute('aria-pressed') !== 'true';
      saveButton.setAttribute('aria-pressed', String(saved));
      saveButton.classList.toggle('active', saved);
      saveButton.querySelector('span').textContent = saved ? 'Saved' : 'Save';
    });
  }

  wireJoinButton(post.querySelector('.join-button'));
}

function wireJoinButton(button) {
  if (!button || button.dataset.wired === 'true') return;
  button.dataset.wired = 'true';
  button.addEventListener('click', () => {
    const joined = button.getAttribute('aria-pressed') !== 'true';
    const community = button.dataset.community;
    document.querySelectorAll('.join-button').forEach(joinButton => {
      if (joinButton.dataset.community !== community) return;
      joinButton.setAttribute('aria-pressed', String(joined));
      joinButton.textContent = joined ? 'Joined' : 'Join';
    });
  });
}

document.querySelectorAll('.post').forEach(wirePost);
document.querySelectorAll('.join-button').forEach(wireJoinButton);

function sortPosts(mode) {
  if (!postList) return;
  const posts = Array.from(postList.children).filter(child => child.matches('.post'));
  posts.sort((first, second) => {
    if (mode === 'new') return Number(second.dataset.created) - Number(first.dataset.created);
    if (mode === 'top') return Number(second.dataset.score) - Number(first.dataset.score);
    const firstHot = Number(first.dataset.score) + first.querySelectorAll('.comments li').length * 2;
    const secondHot = Number(second.dataset.score) + second.querySelectorAll('.comments li').length * 2;
    return secondHot - firstHot || Number(second.dataset.created) - Number(first.dataset.created);
  });
  posts.forEach(post => postList.append(post));
}

document.querySelectorAll('.sort-button').forEach(button => {
  button.addEventListener('click', () => {
    sortMode = button.dataset.sort;
    document.querySelectorAll('.sort-button').forEach(sortButton => {
      const active = sortButton === button;
      sortButton.classList.toggle('active', active);
      sortButton.setAttribute('aria-pressed', String(active));
    });
    sortPosts(sortMode);
  });
});

const search = document.querySelector('input[type="search"]');
if (search) {
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    document.querySelectorAll('.post').forEach(post => {
      post.hidden = !post.textContent.toLowerCase().includes(query);
    });
  });
}

const showComposer = document.querySelector('#showComposer');
const postForm = document.querySelector('#postForm');
if (showComposer && postForm) {
  showComposer.addEventListener('click', () => {
    postForm.hidden = false;
    postForm.querySelector('#postTitle').focus();
  });
  document.querySelector('#closeComposer').addEventListener('click', () => {
    postForm.hidden = true;
    postForm.reset();
  });
  postForm.addEventListener('submit', event => {
    event.preventDefault();
    const community = postForm.elements.community.value;
    const templateContent = postTemplate.content.cloneNode(true);
    const post = templateContent.querySelector('.post');
    post.id = `post-${Date.now()}`;
    post.dataset.created = String(Date.now());
    post.dataset.score = '0';
    post.querySelector('.community-name').textContent = community;
    post.querySelector('.community-name').href = '#communities';
    post.querySelector('.post-meta .community-icon').classList.add(
      community === 'r/technology' ? 'tech-icon' : community === 'r/programming' ? 'code-icon' : 'music-icon'
    );
    post.querySelector('.post-meta .community-icon').textContent =
      community === 'r/technology' ? 't' : community === 'r/programming' ? '</>' : '♫';
    post.querySelector('.join-button').dataset.community = community;
    post.querySelector('h3').textContent = postForm.elements.title.value.trim();
    post.querySelector('.post-body').textContent = postForm.elements.body.value.trim();
    postList.prepend(post);
    wirePost(post);
    wireJoinButton(post.querySelector('.join-button'));
    postForm.reset();
    postForm.hidden = true;
    sortPosts(sortMode);
    post.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

const read = document.querySelector('#read');
if (read) {
  read.addEventListener('click', () => {
    document.querySelector('#status').textContent = '0 unread';
    read.disabled = true;
  });
}

const contactForm = document.querySelector('form:not(.composer)');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    alert('Form submitted successfully (local demo).');
  });
}
