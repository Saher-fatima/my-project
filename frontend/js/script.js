// === Theme Initialization ===
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) themeToggle.checked = savedTheme === 'dark';
}

function setupThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  toggle.addEventListener('change', function () {
    const theme = this.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  });
}function initScreenTimeReminder() {
  const reminder = document.querySelector('.reminder');
  if (!reminder) return;

  // Always start hidden
  reminder.classList.remove('show');

  setInterval(() => {
    // Show reminder
    reminder.classList.add('show');

    // Hide after 5 seconds
    setTimeout(() => {
      reminder.classList.remove('show');
    }, 5000); // Hide after 5 seconds
    
  }, 120000); // Every 2 minutes
}

initScreenTimeReminder(); // Start the function

// === Library Search ===
function initLibrarySearch() {
  const searchInput = document.getElementById('book-search');
  if (!searchInput) return;

  searchInput.addEventListener('input', function () {
    const searchTerm = this.value.toLowerCase();
    const books = document.querySelectorAll('.book-card');

    books.forEach(book => {
      const title = book.querySelector('h3').textContent.toLowerCase();
      book.style.display = title.includes(searchTerm) ? 'block' : 'none';
    });
  });
}

// === Set Active Navigation ===
function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// === Load Books by Category ===
async function loadBooks() {
  const categories = [
    { name: 'fiction', selector: '#fiction-books' },
    { name: 'academics', selector: '#academics-books' },
    { name: 'news article', selector: '#news-article-books' }
  ];
  

  try {
    const res = await fetch('http://localhost:5000/api/books');
    const books = await res.json();

    categories.forEach(({ name, selector }) => {
      const container = document.querySelector(selector);
      if (!container) return;

      const filteredBooks = books.filter(
        book => book.category?.toLowerCase() === name
      );

      container.innerHTML = '';

      filteredBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';

        const cleanPath = book.pdfPath.replace(/\\/g, '/'); // Normalize path
        const pdfPath = `http://localhost:5000/${cleanPath.replace(/^\/?/, '')}`; // Force correct URL
        
                
        card.innerHTML = `
          <h3>${book.title}</h3>
          <p>${book.author}</p>
          <div class="book-actions">
            <a href="${pdfPath}" target="_blank" class="btn-edit">
              <i class="fas fa-book-open"></i> Read
            </a>
          </div>
        `;
        container.appendChild(card);
      });
    });

  } catch (err) {
    console.error('Error loading books:', err);
  }
}

// === Init Everything on DOM Load ===
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  setupThemeToggle();
  initScreenTimeReminder();
  initLibrarySearch();
  setActiveNav();
  await loadBooks();
});

async function loadRecommendations() {
  const container = document.getElementById('recommended-books');
  if (!container) return;

  try {
    const res = await fetch('http://localhost:5000/api/books');
    const books = await res.json();

    // Sort by upload date (latest first)
    const sortedBooks = books.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
    const topBooks = sortedBooks.slice(0, 5); // Show top 5

    topBooks.forEach(book => {
      const card = document.createElement('div');
      card.className = 'book-card';

      const cleanPath = book.pdfPath.replace(/\\/g, '/');
      const pdfPath = `http://localhost:5000/${cleanPath.replace(/^\/?/, '')}`;

      card.innerHTML = `
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <div class="book-actions">
          <a href="${pdfPath}" target="_blank" class="btn-edit">
            <i class="fas fa-book-open"></i> Read
          </a>
        </div>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    console.error('Failed to load recommendations:', err);
  }
}
document.addEventListener('DOMContentLoaded', () => {
  loadRecommendations();
});

// === Contact Form Submission ===
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    console.log('📨 Submitting contact form:', { name, email, message });

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });

      const result = await res.json();
      console.log('✅ Server response:', result);

      alert(result.message || 'Message sent successfully!');
      form.reset();
    } catch (err) {
      console.error('❌ Error submitting contact form:', err);
      alert('Something went wrong. Please try again.');
    }
  });
});
/* Base styles go here */
