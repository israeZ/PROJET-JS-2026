class Book {
  constructor(name, writer, isbn, genre, publicationDate, rating, pages = 200, progress = 0, content = '') {
    this.name = name;
    this.writer = writer;
    this.isbn = isbn;
    this.genre = genre;
    this.publicationDate = publicationDate;
    this.rating = rating;
    this.pages = pages;
    this.progress = progress;
    this.content = content;
  }
}

class App {
  constructor() {
    this.books = [];
    this.authors = [];
    this.publishers = [];
    this.loans = [];
    this.users = [];
    this.quotes = [];
    this.readingChallenge = { goal: 5, booksRead: 0 };
    // Pagination state
    this.booksPageSize = 10;
    this.booksPage = 1;
    this.authorsPageSize = 10;
    this.authorsPage = 1;
    this.publishersPageSize = 10;
    this.publishersPage = 1;
    this.loansPageSize = 10;
    this.loansPage = 1;
    this.usersPageSize = 10;
    this.usersPage = 1;

    // DOM element selections (use IDs to match HTML)
    this.viewTableElement = document.getElementById('view-table-body');
    this.bookForm = document.getElementById('book-form');
    this.nameInput = document.getElementById('name');
    this.writerInput = document.getElementById('writer');
    this.isbnInput = document.getElementById('isbn');
    this.genreInput = document.getElementById('genre');
    this.publicationDateInput = document.getElementById('publication-date');
    this.ratingInput = document.getElementById('rating');
    this.pagesInput = document.getElementById('pages');
    this.submitButton = document.getElementById('submit');
    this.addBookBtn = document.getElementById('add-book-btn');
    this.exportBtn = document.getElementById('export-btn');
    this.searchInput = document.getElementById('search-input');
    this.messageSection = document.getElementById('message-section');
    this.bookCountElement = document.getElementById('book-count');
    this.sortBtn = document.getElementById('sort-btn');
    this.filterBtn = document.getElementById('filter-btn');
    this.updateProgressBtn = document.getElementById('update-progress-btn');
    this.progressForm = document.getElementById('progress-form');
    this.addQuoteBtn = document.getElementById('add-quote-btn');
    this.quoteForm = document.getElementById('quote-form');
    this.setChallengeBtn = document.getElementById('set-challenge-btn');
    this.challengeForm = document.getElementById('challenge-form');

    // Modals
    this.bookModal = document.querySelector('#book-modal');
    this.progressModal = document.querySelector('#progress-modal');
    this.quoteModal = document.querySelector('#quote-modal');
    this.challengeModal = document.querySelector('#challenge-modal');

    // Load persisted data
    this.loadFromStorage();
    // Seed with simple sample data if local storage is empty
    this.seedSampleData();
  }

  addBook(book) {
    if (this.books.some(b => b.isbn === book.isbn)) {
      const existsMsg = (window.i18n && window.i18n.translate) ? (window.i18n.translate('msg.bookExists') || `Book with ISBN ${book.isbn} already exists`).replace('{isbn}', book.isbn) : `Book with ISBN ${book.isbn} already exists`;
      this.showMessage(existsMsg, 'error');
    } else {
      this.books.push(book);
      this.renderBooks();
      this.updateReadingStats();
      const addedMsg = (window.i18n && window.i18n.translate) ? (window.i18n.translate('msg.bookAdded') || `${book.name} added successfully`).replace('{name}', book.name) : `${book.name} added successfully`;
      this.showMessage(addedMsg, 'success');
      this.saveToStorage();
      if (window.renderReadingCharts) window.renderReadingCharts();
    }
  }

  updateBook(updatedBook) {
    const index = this.books.findIndex(book => book.isbn === updatedBook.isbn);
    if (index !== -1) {
      this.books[index] = updatedBook;
      this.renderBooks();
      this.updateReadingStats();
      const upMsg = (window.i18n && window.i18n.translate) ? (window.i18n.translate('msg.bookUpdated') || `${updatedBook.name} updated successfully`).replace('{name}', updatedBook.name) : `${updatedBook.name} updated successfully`;
      this.showMessage(upMsg, 'success');
      this.saveToStorage();
      if (window.renderReadingCharts) window.renderReadingCharts();
    } else {
      this.showMessage('Book not found', 'error');
    }
  }

  deleteBook(isbn) {
    const index = this.books.findIndex(book => book.isbn === isbn);
    if (index !== -1) {
      const deletedBook = this.books.splice(index, 1)[0];
      this.renderBooks();
      this.updateReadingStats();
      const delMsg = (window.i18n && window.i18n.translate) ? (window.i18n.translate('msg.bookDeleted') || `${deletedBook.name} deleted successfully`).replace('{name}', deletedBook.name) : `${deletedBook.name} deleted successfully`;
      this.showMessage(delMsg, 'success');
      this.saveToStorage();
      if (window.renderReadingCharts) window.renderReadingCharts();
    } else {
      this.showMessage('Book not found', 'error');
    }
  }

  renderBooks(booksToRender = this.books) {
    // Pagination
    const pageSize = this.booksPageSize || 10;
    const page = this.booksPage || 1;
    const total = booksToRender.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const start = (page - 1) * pageSize;
    const pageItems = booksToRender.slice(start, start + pageSize);
    this.viewTableElement.innerHTML = '';
    pageItems.forEach(book => {
      const row = this.createBookRow(book);
      this.viewTableElement.appendChild(row);
    });
    this.updateBookCount(total);
    this.renderBooksPagination(totalPages);

    // Signal that books have been rendered (used to update UI such as sliders)
    try { document.dispatchEvent(new CustomEvent('booksRendered')); } catch (e) { }
  }

  renderBooksPagination(totalPages) {
    const container = document.getElementById('books-pagination');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement('button');
      btn.textContent = i;
      btn.className = 'btn btn-sm';
      if (i === this.booksPage) btn.disabled = true;
      btn.addEventListener('click', () => { this.booksPage = i; this.renderBooks(); });
      container.appendChild(btn);
    }
  }

  createBookRow(book) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${book.name}</td>
      <td>${book.writer}</td>
      <td>${book.isbn}</td>
      <td>${book.genre}</td>
      <td>${new Date(book.publicationDate).toLocaleDateString()}</td>
      <td>${'★'.repeat(book.rating)}${'☆'.repeat(5 - book.rating)}</td>
      <td>${book.progress}%</td>
      <td>
        <button class="btn btn-sm btn-view" data-entity="book" data-id="${book.isbn}">View</button>
        <button class="btn btn-sm btn-edit" data-isbn="${book.isbn}">Edit</button>
        <button class="btn btn-sm btn-delete" data-isbn="${book.isbn}">Delete</button>
      </td>
    `;
    return tr;
  }

  editBook(isbn) {
    const book = this.books.find(book => book.isbn === isbn);
    if (book) {
      this.nameInput.value = book.name;
      this.writerInput.value = book.writer;
      this.isbnInput.value = book.isbn;
      this.genreInput.value = book.genre;
      this.publicationDateInput.value = book.publicationDate;
      this.ratingInput.value = book.rating;
      this.pagesInput.value = book.pages;
      this.isbnInput.readOnly = true;
      this.submitButton.textContent = 'Update Book';
      this.openModal(this.bookModal);
    }
  }

  resetForm() {
    this.bookForm.reset();
    this.isbnInput.readOnly = false;
    this.submitButton.textContent = 'Add Book';
  }

  showMessage(text, type) {
    this.messageSection.innerHTML = `<div class="message message-${type}">${text}</div>`;
    setTimeout(() => {
      this.messageSection.innerHTML = '';
    }, 3000);
  }

  updateBookCount(count = this.books.length) {
    this.bookCountElement.textContent = `${count} book${count !== 1 ? 's' : ''}`;
  }

  sortBooks(option) {
    this.books.sort((a, b) => {
      if (a[option] < b[option]) return -1;
      if (a[option] > b[option]) return 1;
      return 0;
    });
    this.renderBooks();
  }

  filterBooks(option, value) {
    const filteredBooks = this.books.filter(book =>
      value === '' || book[option].toString() === value
    );
    this.renderBooks(filteredBooks);
  }

  exportToCSV() {
    const headers = ['Title', 'Author', 'ISBN', 'Genre', 'Publication Date', 'Rating', 'Pages', 'Progress'];
    const csvContent = [
      headers.join(','),
      ...this.books.map(book => 
        `${book.name},${book.writer},${book.isbn},${book.genre},${book.publicationDate},${book.rating},${book.pages},${book.progress}`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (navigator.msSaveBlob) {
      navigator.msSaveBlob(blob, 'books.csv');
    } else {
      link.href = URL.createObjectURL(blob);
      link.download = 'books.csv';
      link.click();
    }
  }

  validateForm(book) {
    if (!book.name || !book.writer || !book.isbn || !book.genre || !book.publicationDate || !book.rating || !book.pages) {
      const fillMsg = (window.i18n && window.i18n.translate) ? window.i18n.translate('validation.fillAllFields') || 'Please fill in all fields' : 'Please fill in all fields';
      this.showMessage(fillMsg, 'error');
      return false;
    }
    if (book.rating < 1 || book.rating > 5) {
      const ratingMsg = (window.i18n && window.i18n.translate) ? window.i18n.translate('validation.ratingRange') || 'Rating must be between 1 and 5' : 'Rating must be between 1 and 5';
      this.showMessage(ratingMsg, 'error');
      return false;
    }
    if (!/^\d{13}$/.test(book.isbn)) {
      const isbnMsg = (window.i18n && window.i18n.translate) ? window.i18n.translate('validation.isbnFormat') || 'ISBN must be a 13-digit number' : 'ISBN must be a 13-digit number';
      this.showMessage(isbnMsg, 'error');
      return false;
    }
    return true;
  }

  // Keep backward-compatible percent update
  updateReadingProgress(bookId, progress) {
    const book = this.books.find(b => b.isbn === bookId);
    if (book) {
      book.progress = Math.max(0, Math.min(100, Math.round(progress)));
      this.renderBooks();
      this.updateReadingStats();
      this.showMessage(`Progress updated for ${book.name}`, 'success');
      this.saveToStorage();
      if (window.renderReadingCharts) window.renderReadingCharts();
    }
  }

  // Update reading progress by pages read in a session; accumulates across updates
  updateReadingByPages(bookId, pagesRead, markComplete = false) {
    const book = this.books.find(b => b.isbn === bookId);
    if (!book) return;
    const currentPagesCompleted = Math.round((book.progress / 100) * book.pages);
    let newPagesCompleted = currentPagesCompleted + Math.max(0, Math.floor(pagesRead));
    if (markComplete) newPagesCompleted = book.pages;
    if (newPagesCompleted > book.pages) newPagesCompleted = book.pages;
    const newProgress = Math.round((newPagesCompleted / book.pages) * 100);

    book.progress = newProgress;

    // Store a lightweight session record for history/analytics if needed
    if (!this.readingSessions) this.readingSessions = [];
    this.readingSessions.push({ id: Math.random().toString(36).slice(2,9), bookId, pagesRead: Math.max(0, Math.floor(pagesRead)), date: new Date().toISOString(), markComplete: !!markComplete });

    this.renderBooks();
    this.updateReadingStats();
    this.showMessage(`Progress updated for ${book.name} — ${book.progress}%`, 'success');
    this.saveToStorage();
    if (window.renderReadingCharts) window.renderReadingCharts();
  }

  saveToStorage() {
    try {
      const payload = {
        books: this.books,
        authors: this.authors,
        publishers: this.publishers,
        loans: this.loans,
        users: this.users
      };
      localStorage.setItem('booktracker_data', JSON.stringify(payload));
    } catch (e) {
      console.error('Failed to save to storage', e);
    }
  }

  loadFromStorage() {
    try {
      const raw = localStorage.getItem('booktracker_data');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.books)) {
          this.books = parsed.books.map(b => new Book(b.name, b.writer, b.isbn, b.genre, b.publicationDate, b.rating, b.pages, b.progress, b.content && b.content.length ? b.content : this.generateRandomContent(6)));
        }
        if (Array.isArray(parsed.authors)) {
          this.authors = parsed.authors.map(a => ({ id: a.id || a.email || Math.random().toString(36).slice(2,9), name: a.name, bio: a.bio || '', nationality: a.nationality || '' }));
        }
        this.publishers = Array.isArray(parsed.publishers) ? parsed.publishers : [];
        this.loans = Array.isArray(parsed.loans) ? parsed.loans : [];
        this.users = Array.isArray(parsed.users) ? parsed.users : [];
      }
    } catch (e) {
      console.error('Failed to load from storage', e);
    }
  }

  // Generate plausible random English content for seeding or missing content
  generateRandomContent(paragraphs = 5) {
    const sentences = [
      'The morning light filtered through the curtains and filled the room with a soft glow.',
      'He wondered how small decisions could quietly determine the course of a life.',
      'A distant clock chimed and the neighborhood settled into its daily rhythm.',
      'Conversations held the weight of promises, some spoken and others merely implied.',
      'There is a peculiar comfort in routine, a steady cadence that hushes uncertainty.',
      'Clouds gathered on the horizon, promising a change that was both feared and welcomed.',
      'She kept letters in a drawer, each one a small testament to a time once lived.',
      'The scent of rain on hot pavement carried memories of summers long gone.',
      'Silence sometimes spoke louder than any apology.',
      'Paths diverge and reconverge, leaving us to choose which threads to follow.'
    ];
    const paras = [];
    for (let p = 0; p < paragraphs; p++) {
      const sentenceCount = 4 + Math.floor(Math.random() * 4);
      const para = [];
      for (let i = 0; i < sentenceCount; i++) {
        para.push(sentences[Math.floor(Math.random() * sentences.length)]);
      }
      paras.push(para.join(' '));
    }
    return paras.join('\n\n');
  }

  // Seed some simple non-zero sample data when no persisted data exists
  seedSampleData() {
    // Seed each collection individually if empty — this avoids skipping seeding when some data exists already
    let changed = false;

    if (!this.authors || this.authors.length === 0) {
      this.authors = [
        { id: 'a1', name: 'Jane Austen', bio: 'English novelist' },
        { id: 'a2', name: 'George Orwell', bio: 'English novelist' }
      ];
      changed = true;
    }

    if (!this.books || this.books.length === 0) {
      this.books = [
        new Book('Pride and Prejudice', 'Jane Austen', '9780141439518', 'Classic', '1813-01-28', 5, 432, 100, this.generateRandomContent(8)),
        new Book('1984', 'George Orwell', '9780451524935', 'Dystopian', '1949-06-08', 4, 328, 40, this.generateRandomContent(8)),
        new Book('The Hobbit', 'J.R.R. Tolkien', '9780007525492', 'Fantasy', '1937-09-21', 5, 310, 75, this.generateRandomContent(8))
      ];
      changed = true;
    }

    if (!this.quotes || this.quotes.length === 0) {
      this.quotes = [
        { book: 'Pride and Prejudice', quote: 'It is a truth universally acknowledged...', page: 1 },
        { book: '1984', quote: 'Big Brother is watching you.', page: 10 }
      ];
      changed = true;
    }

    if (!this.users || this.users.length === 0) {
      this.users = [
        { name: 'Admin', email: 'admin@app.com', role: 'admin' },
        { name: 'User', email: 'user@app.com', role: 'user' },
        { name: 'Reader', email: 'reader@app.com', role: 'user' }
      ];
      changed = true;
    }

    if (!this.publishers || this.publishers.length === 0) {
      this.publishers = [
        { id: 'p1', name: 'Penguin', country: 'UK', website: 'https://penguin.co.uk' },
        { id: 'p2', name: 'HarperCollins', country: 'US', website: 'https://www.harpercollins.com' }
      ];
      changed = true;
    }

    if (!this.loans || this.loans.length === 0) {
      this.loans = [
        { id: 'l1', book: '9780141439518', user: 'user@app.com', startDate: '2025-12-01', dueDate: '2026-01-15', status: 'active' },
        { id: 'l2', book: '9780451524935', user: 'admin@app.com', startDate: '2025-11-10', dueDate: '2025-12-10', status: 'returned' }
      ];
      changed = true;
    }

    if (!this.readingChallenge || !this.readingChallenge.goal) {
      this.readingChallenge = { goal: 5, booksRead: this.books.filter(b => b.progress === 100).length };
      changed = true;
    } else {
      // make sure booksRead is accurate
      this.readingChallenge.booksRead = this.books.filter(b => b.progress === 100).length;
    }

    if (changed) {
      // Render affected sections and persist
      this.renderAuthors();
      this.renderBooks();
      this.renderQuotes();
      this.renderUsers();
      this.renderPublishers();
      this.renderLoans();
      this.updateReadingStats();
      this.saveToStorage();
    }
  }

  // Authors CRUD
  addAuthor(author) {
    if (this.authors.some(a => a.id === author.id)) {
      const msg = (window.i18n && window.i18n.translate) ? window.i18n.translate('author.exists') || 'Author already exists' : 'Author already exists';
      this.showMessage(msg, 'error');
    } else {
      this.authors.push(author);
      this.renderAuthors();
      this.saveToStorage();
      this.showMessage(`${author.name} added`, 'success');
    }
  }

  updateAuthor(updated) {
    const idx = this.authors.findIndex(a => a.id === updated.id);
    if (idx !== -1) {
      this.authors[idx] = updated;
      this.renderAuthors();
      this.saveToStorage();
      this.showMessage('Author updated', 'success');
    } else this.showMessage('Author not found', 'error');
  }

  deleteAuthor(id) {
    const idx = this.authors.findIndex(a => a.id === id);
    if (idx !== -1) {
      const d = this.authors.splice(idx,1)[0];
      this.renderAuthors();
      this.saveToStorage();
      this.showMessage(`${d.name} deleted`, 'success');
    }
  }

  renderAuthors() {
    const tbody = document.getElementById('authors-table-body');
    if (!tbody) return;
    // pagination
    const pageSize = this.authorsPageSize || 10;
    const page = this.authorsPage || 1;
    const total = this.authors.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const start = (page - 1) * pageSize;
    const pageItems = this.authors.slice(start, start + pageSize);
    tbody.innerHTML = '';
    pageItems.forEach(a => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${a.name}</td>
        <td>${a.bio || ''}</td>
        <td>
          <button class="btn btn-sm btn-view" data-entity="author" data-id="${a.id}">View</button>
          <button class="btn btn-sm btn-edit-author" data-id="${a.id}">Edit</button>
          <button class="btn btn-sm btn-delete-author" data-id="${a.id}">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
    document.getElementById('total-authors').textContent = this.authors.length;
    document.getElementById('author-count').textContent = `${this.authors.length} author${this.authors.length !== 1 ? 's' : ''}`;
    // render pagination
    const container = document.getElementById('authors-pagination');
    if (container) {
      container.innerHTML = '';
      for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.className = 'btn btn-sm';
        if (i === this.authorsPage) btn.disabled = true;
        btn.addEventListener('click', () => { this.authorsPage = i; this.renderAuthors(); });
        container.appendChild(btn);
      }
    }
  }

  // Publishers CRUD
  addPublisher(pub) {
    if (this.publishers.some(p => p.id === pub.id)) {
      const msg = (window.i18n && window.i18n.translate) ? window.i18n.translate('publisher.exists') || 'Publisher already exists' : 'Publisher already exists';
      this.showMessage(msg, 'error');
    } else {
      this.publishers.push(pub);
      this.renderPublishers();
      this.saveToStorage();
      this.showMessage(`${pub.name} added`, 'success');
    }
  }

  updatePublisher(updated) {
    const idx = this.publishers.findIndex(p => p.id === updated.id);
    if (idx !== -1) {
      this.publishers[idx] = updated;
      this.renderPublishers();
      this.saveToStorage();
      this.showMessage('Publisher updated', 'success');
    } else this.showMessage('Publisher not found', 'error');
  }

  deletePublisher(id) {
    const idx = this.publishers.findIndex(p => p.id === id);
    if (idx !== -1) {
      const d = this.publishers.splice(idx,1)[0];
      this.renderPublishers();
      this.saveToStorage();
      this.showMessage(`${d.name} deleted`, 'success');
    }
  }

  renderPublishers() {
    const tbody = document.getElementById('publishers-table-body');
    if (!tbody) return;
    const pageSize = this.publishersPageSize || 10;
    const page = this.publishersPage || 1;
    const total = this.publishers.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const start = (page - 1) * pageSize;
    const pageItems = this.publishers.slice(start, start + pageSize);
    tbody.innerHTML = '';
    pageItems.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${p.name}</td>
        <td>${p.country || ''}</td>
        <td>${p.website || ''}</td>
        <td>
          <button class="btn btn-sm btn-view" data-entity="publisher" data-id="${p.id}">View</button>
          <button class="btn btn-sm btn-edit-publisher" data-id="${p.id}">Edit</button>
          <button class="btn btn-sm btn-delete-publisher" data-id="${p.id}">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
    document.getElementById('publisher-count').textContent = `${this.publishers.length} publisher${this.publishers.length!==1?'s':''}`;
    const container = document.getElementById('publishers-pagination');
    if (container) {
      container.innerHTML = '';
      for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.className = 'btn btn-sm';
        if (i === this.publishersPage) btn.disabled = true;
        btn.addEventListener('click', () => { this.publishersPage = i; this.renderPublishers(); });
        container.appendChild(btn);
      }
    }
  }

  // Loans CRUD
  addLoan(loan) {
    this.loans.push(loan);
    this.renderLoans();
    this.saveToStorage();
    this.showMessage('Loan added', 'success');
  }

  updateLoan(updated) {
    const idx = this.loans.findIndex(l => l.id === updated.id);
    if (idx !== -1) {
      this.loans[idx] = updated;
      this.renderLoans();
      this.saveToStorage();
      this.showMessage('Loan updated', 'success');
    }
  }

  deleteLoan(id) {
    const idx = this.loans.findIndex(l => l.id === id);
    if (idx !== -1) {
      this.loans.splice(idx,1);
      this.renderLoans();
      this.saveToStorage();
      this.showMessage('Loan deleted', 'success');
    }
  }

  renderLoans() {
    const tbody = document.getElementById('loans-table-body');
    if (!tbody) return;
    const pageSize = this.loansPageSize || 10;
    const page = this.loansPage || 1;
    const total = this.loans.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const start = (page - 1) * pageSize;
    const pageItems = this.loans.slice(start, start + pageSize);
    tbody.innerHTML = '';
    pageItems.forEach(l => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${l.book || ''}</td>
        <td>${l.user || ''}</td>
        <td>${l.startDate || ''}</td>
        <td>${l.dueDate || ''}</td>
        <td>${l.status || ''}</td>
        <td>
          <button class="btn btn-sm btn-view" data-entity="loan" data-id="${l.id}">View</button>
          <button class="btn btn-sm btn-edit-loan" data-id="${l.id}">Edit</button>
          <button class="btn btn-sm btn-delete-loan" data-id="${l.id}">Delete</button>
        </td>`;
      tbody.appendChild(tr);
    });
    document.getElementById('loan-count').textContent = `${this.loans.length} loan${this.loans.length!==1?'s':''}`;
    const container = document.getElementById('loans-pagination');
    if (container) {
      container.innerHTML = '';
      for (let i=1;i<=totalPages;i++){
        const btn = document.createElement('button'); btn.textContent = i; btn.className='btn btn-sm'; if (i===this.loansPage) btn.disabled=true; btn.addEventListener('click', ()=>{ this.loansPage=i; this.renderLoans(); }); container.appendChild(btn);
      }
    }
  }

  exportLoansCSV() {
    const headers = ['Book','User','StartDate','DueDate','Status'];
    const csvContent = [headers.join(','), ...this.loans.map(l=>`${(l.book||'').replace(/,/g,'')},${(l.user||'').replace(/,/g,'')},${(l.startDate||'')},${(l.dueDate||'')},${(l.status||'')}`)].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download='loans.csv'; link.click();
  }

  // Users CRUD
  addUser(user) {
    if (this.users.some(u => u.email === user.email)) { this.showMessage('Email exists', 'error'); return; }
    this.users.push(user);
    this.renderUsers(); this.saveToStorage(); this.showMessage('User added', 'success');
  }

  updateUser(updated) {
    const idx = this.users.findIndex(u => u.email === updated.email);
    if (idx !== -1) { this.users[idx] = updated; this.renderUsers(); this.saveToStorage(); this.showMessage('User updated','success'); }
  }

  deleteUser(email) {
    const idx = this.users.findIndex(u=>u.email===email);
    if (idx!==-1){ this.users.splice(idx,1); this.renderUsers(); this.saveToStorage(); this.showMessage('User deleted','success'); }
  }

  renderUsers() {
    const tbody = document.getElementById('users-table-body'); if (!tbody) return;
    const pageSize = this.usersPageSize || 10; const page = this.usersPage || 1; const total = this.users.length; const totalPages = Math.max(1, Math.ceil(total/pageSize)); const start = (page-1)*pageSize; const pageItems = this.users.slice(start, start+pageSize);
    tbody.innerHTML = '';
    pageItems.forEach(u=>{ const tr = document.createElement('tr'); tr.innerHTML = `
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.role||'user'}</td>
      <td>
        <button class="btn btn-sm btn-view" data-entity="user" data-id="${u.email}">View</button>
        <button class="btn btn-sm btn-edit-user" data-email="${u.email}">Edit</button>
        <button class="btn btn-sm btn-delete-user" data-email="${u.email}">Delete</button>
      </td>`; tbody.appendChild(tr); });
    document.getElementById('user-count').textContent = `${this.users.length} user${this.users.length!==1?'s':''}`;
    const container = document.getElementById('users-pagination'); if (container){ container.innerHTML=''; for(let i=1;i<=totalPages;i++){ const btn=document.createElement('button'); btn.textContent=i; btn.className='btn btn-sm'; if(i===this.usersPage) btn.disabled=true; btn.addEventListener('click', ()=>{ this.usersPage=i; this.renderUsers(); }); container.appendChild(btn);} }
  }

  exportUsersCSV(){ const headers=['Name','Email','Role']; const csv=[headers.join(','), ...this.users.map(u=>`${(u.name||'').replace(/,/g,'')},${u.email},${u.role||''}`)].join('\n'); const blob=new Blob([csv],{type:'text/csv'}); const link=document.createElement('a'); link.href=URL.createObjectURL(blob); link.download='users.csv'; link.click(); }

  exportPublishersCSV() {
    const headers = ['Name','Country','Website'];
    const csvContent = [headers.join(','), ...this.publishers.map(p => `${p.name.replace(/,/g,'')},${(p.country||'').replace(/,/g,'')},${(p.website||'').replace(/,/g,'')}`)].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'publishers.csv';
    link.click();
  }

  exportAuthorsCSV() {
    const headers = ['Name','Bio','Nationality'];
    const csvContent = [headers.join(','), ...this.authors.map(a => `${a.name.replace(/,/g,'')},${(a.bio||'').replace(/,/g,'')},${(a.nationality||'').replace(/,/g,'')}`)].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'authors.csv';
    link.click();
  }

  generateRecommendations() {
    const genres = [...new Set(this.books.map(book => book.genre))];
    return genres.map(genre => ({
      title: `Best ${genre} Book`,
      author: 'Recommended Author',
      genre: genre
    }));
  }

  updateReadingStats() {
    const booksRead = this.books.filter(book => book.progress === 100).length;
    const pagesRead = this.books.reduce((total, book) => total + (book.pages * book.progress / 100), 0);
    const averageRating = this.books.reduce((total, book) => total + book.rating, 0) / this.books.length || 0;

    document.getElementById('books-read-count').textContent = booksRead;
    document.getElementById('pages-read-count').textContent = Math.round(pagesRead);
    document.getElementById('average-rating').textContent = averageRating.toFixed(1);
    document.getElementById('reading-streak').textContent = `${Math.floor(Math.random() * 30)} days`; // Placeholder for demonstration

    // Update home page quick stats
    document.getElementById('total-books').textContent = this.books.length;
    document.getElementById('books-read').textContent = booksRead;
    this.updateChallengeDisplay();
  }

  addBookQuote(bookId, quote, page) {
    const book = this.books.find(b => b.isbn === bookId);
    if (book) {
      this.quotes.push({ book: book.name, quote, page });
      this.renderQuotes();
      const qmsg = (window.i18n && window.i18n.translate) ? window.i18n.translate('msg.quoteAdded') || 'Quote added successfully' : 'Quote added successfully';
      this.showMessage(qmsg, 'success');
    }
  }

  renderQuotes() {
    const quotesList = document.getElementById('quotes-list');
    quotesList.innerHTML = this.quotes.map(q => `
      <div class="quote-card">
        <p>"${q.quote}"</p>
        <p>- ${q.book}, page ${q.page}</p>
      </div>
    `).join('');
  }

  setReadingChallenge(goal) {
    this.readingChallenge.goal = goal;
    this.readingChallenge.booksRead = this.books.filter(book => book.progress === 100).length;
    this.updateChallengeDisplay();
    this.showMessage(`New reading challenge set: ${goal} books`, 'success');
  }

  updateChallengeDisplay() {
    const { goal, booksRead } = this.readingChallenge;
    document.getElementById('challenge-goal').textContent = goal;
    document.getElementById('challenge-books-read').textContent = booksRead;
    document.getElementById('challenge-total-books').textContent = goal;
    const progressBar = document.getElementById('challenge-progress-bar');
    if (progressBar) {
      const progressPercentage = goal > 0 ? (booksRead / goal) * 100 : 0;
      progressBar.value = progressPercentage;
    }
    document.getElementById('challenge-progress').textContent = goal > 0 ? `${Math.round((booksRead / goal) * 100)}%` : '0%';
  }

  showSection(sectionId) {
    document.querySelectorAll('.dashboard-content').forEach(section => {
      section.style.display = 'none';
    });
    document.getElementById(`${sectionId}-section`).style.display = 'block';

    // Update content for specific sections
    if (sectionId === 'recommendations') {
      this.renderRecommendations();
    } else if (sectionId === 'stats') {
      this.updateReadingStats();
    } else if (sectionId === 'quotes') {
      this.renderQuotes();
    } else if (sectionId === 'challenge') {
      this.updateChallengeDisplay();
    }
  }

  renderRecommendations() {
    const recommendations = this.generateRecommendations();
    const recommendationsList = document.getElementById('recommendations-list');
    recommendationsList.innerHTML = recommendations.map(book => `
      <div class="recommendation-card">
        <h3>${book.title}</h3>
        <p>by ${book.author}</p>
        <p>Genre: ${book.genre}</p>
      </div>
    `).join('');
  }

  openModal(modal) {
    if (modal) modal.classList.add('open');
  }

  closeModal(modal) {
    if (modal) modal.classList.remove('open');
  }

    openProgressModal() {
      // Show a book selector and a "pages read this session" input rather than raw percent
      const options = this.books.map(book => `<option value="${book.isbn}">${book.name} (${book.progress}% — ${Math.round(book.pages * book.progress / 100)}/${book.pages} pages)</option>`).join('');
      let formHtml = `
        <div class="form-group">
          <label for="progress-book-select">Select Book</label>
          <select id="progress-book-select" class="form-control">${options}</select>
        </div>
        <div class="form-group">
          <label for="progress-pages-read">Pages Read (this session)</label>
          <input type="number" id="progress-pages-read" class="form-control" min="1" step="1" placeholder="Enter pages read" />
        </div>
        <div class="form-group">
          <label><input type="checkbox" id="progress-mark-complete"> Mark book as finished</label>
        </div>
        <button type="submit" class="btn btn-primary">Update Progress</button>
      `;

      this.progressForm.innerHTML = formHtml;
      this.openModal(this.progressModal);
    }

    openQuoteModal() {
      this.quoteForm.innerHTML = `
        <div class="form-group">
          <label for="quote-book-select">Select Book</label>
          <select id="quote-book-select" class="form-control">
            ${this.books.map(book => `<option value="${book.isbn}">${book.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label for="quote-text">Quote</label>
          <textarea id="quote-text" class="form-control" placeholder="Enter the quote" rows="3"></textarea>
        </div>
        <div class="form-group">
          <label for="quote-page">Page Number</label>
          <input type="number" id="quote-page" class="form-control" placeholder="Page number">
        </div>
        <button type="submit" class="btn btn-primary btn-block">Add Quote</button>
      `;
      this.openModal(this.quoteModal);
    }

    openChallengeModal() {
      this.challengeForm.innerHTML = `
        <input type="number" id="challenge-goal" min="1" placeholder="Number of books">
        <button type="submit" class="btn btn-primary">Set Challenge</button>
      `;
      this.openModal(this.challengeModal);
    }
  }