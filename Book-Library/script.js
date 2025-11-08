const bookForm = document.getElementById('bookForm');
const bookContainer = document.getElementById('bookContainer');
const searchInput = document.getElementById('searchInput');

let books = JSON.parse(localStorage.getItem('books')) || [];

function displayBooks(filter = '') {
  bookContainer.innerHTML = '';
  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(filter.toLowerCase()) ||
    book.author.toLowerCase().includes(filter.toLowerCase())
  );

  filtered.forEach((book, index) => {
    const li = document.createElement('li');
    li.className = 'book';
    li.innerHTML = `
      <span>${book.title} - <em>${book.author}</em></span>
      <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
    `;
    bookContainer.appendChild(li);
  });
}

bookForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;

  books.push({ title, author });
  localStorage.setItem('books', JSON.stringify(books));
  displayBooks();

  bookForm.reset();
});

function deleteBook(index) {
  books.splice(index, 1);
  localStorage.setItem('books', JSON.stringify(books));
  displayBooks();
}

searchInput.addEventListener('input', (e) => {
  displayBooks(e.target.value);
});

displayBooks();