const savedPosts = JSON.parse(localStorage.getItem('blogs')) || [];
let posts = Array.isArray(savedPosts) ? savedPosts : [];
const themeToggle = document.getElementById('theme-toggle');
const clearButton = document.getElementById('clear-posts');
const navMenu = document.getElementById('nav-menu');
const hamburger = document.getElementById('hamburger');
const postCount = document.getElementById('post-count');
const emptyState = document.getElementById('empty-state');

function showPosts() {
  const postArea = document.getElementById('posts');
  postArea.innerHTML = '';

  if (posts.length === 0) {
    emptyState.classList.remove('hidden');
    postCount.textContent = '0';
    return;
  }

  emptyState.classList.add('hidden');
  postCount.textContent = posts.length;

  posts.forEach((post, index) => {
    const card = document.createElement('article');
    card.className = 'post';
    card.innerHTML = `
      <div class="post-meta">
        <span><i class="fas fa-thumbtack"></i> ${post.title}</span>
        <span><i class="fas fa-clock"></i> ${post.createdAt}</span>
      </div>
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <button class="post-action" onclick="deletePost(${index})"><i class="fas fa-trash-alt"></i> Delete</button>
    `;
    postArea.appendChild(card);
  });
}

function addPost(event) {
  event.preventDefault();
  const title = document.getElementById('title').value.trim();
  const content = document.getElementById('content').value.trim();

  if (!title || !content) {
    alert('Please fill in both title and content.');
    return;
  }

  const createdAt = new Date().toLocaleString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  posts.unshift({ title, content, createdAt });
  localStorage.setItem('blogs', JSON.stringify(posts));

  document.getElementById('title').value = '';
  document.getElementById('content').value = '';
  document.getElementById('title').focus();

  showPosts();
}

function deletePost(index) {
  const confirmed = confirm('Are you sure you want to delete this post?');
  if (!confirmed) return;
  posts.splice(index, 1);
  localStorage.setItem('blogs', JSON.stringify(posts));
  showPosts();
}

function clearPosts() {
  if (posts.length === 0) return;
  const confirmed = confirm('Clear all saved posts? This cannot be undone.');
  if (!confirmed) return;
  posts = [];
  localStorage.removeItem('blogs');
  showPosts();
}

function applyTheme(themeName) {
  const root = document.documentElement;
  if (themeName === 'dark') {
    root.style.setProperty('--bg', '#0d1221');
    root.style.setProperty('--surface', 'rgba(15, 23, 42, 0.86)');
    root.style.setProperty('--surface-strong', 'rgba(15, 23, 42, 0.96)');
    root.style.setProperty('--surface-soft', 'rgba(255, 255, 255, 0.05)');
    root.style.setProperty('--text', '#f8fafc');
    root.style.setProperty('--muted', '#cbd5e1');
    root.style.setProperty('--border', 'rgba(148, 163, 184, 0.2)');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('blog-theme', 'dark');
  } else {
    root.style.setProperty('--bg', '#f8fafc');
    root.style.setProperty('--surface', 'rgba(255, 255, 255, 0.95)');
    root.style.setProperty('--surface-strong', 'rgba(255, 255, 255, 1)');
    root.style.setProperty('--surface-soft', 'rgba(15, 23, 42, 0.04)');
    root.style.setProperty('--text', '#0f172a');
    root.style.setProperty('--muted', '#475569');
    root.style.setProperty('--border', 'rgba(148, 163, 184, 0.35)');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem('blog-theme', 'light');
  }
}

function toggleTheme() {
  const currentTheme = localStorage.getItem('blog-theme') || 'dark';
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

function restoreTheme() {
  const savedTheme = localStorage.getItem('blog-theme') || 'dark';
  applyTheme(savedTheme);
}

document.getElementById('post-form').addEventListener('submit', addPost);
clearButton.addEventListener('click', clearPosts);
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('nav-open');
});
themeToggle.addEventListener('click', toggleTheme);

restoreTheme();
showPosts();