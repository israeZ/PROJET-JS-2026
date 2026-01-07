// Application initializer: call this after authentication
window.initializeApp = function() {
  const app = new App();
  window.app = app;
  // Authors UI
  const addAuthorBtn = document.getElementById('add-author-btn');
  const authorsTable = document.getElementById('authors-table-body');
  const authorModal = document.getElementById('author-modal');
  const authorForm = document.getElementById('author-form');
  const authorId = document.getElementById('author-id');
  const authorName = document.getElementById('author-name');
  const authorBio = document.getElementById('author-bio');


  addAuthorBtn.addEventListener('click', () => {
    authorId.value = '';
    authorName.value = '';
    authorBio.value = '';
    if (authorModal) authorModal.classList.add('open');
  });

  authorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = authorId.value || Math.random().toString(36).slice(2,9);
    const data = { id, name: authorName.value.trim(), bio: authorBio.value.trim() };
    if (authorId.value) {
      app.updateAuthor(data);
    } else {
      app.addAuthor(data);
    }
    if (authorModal) authorModal.classList.remove('open');
    if (window.renderReadingCharts) window.renderReadingCharts();
  });

  // Page size controls
  const booksPageSizeSelect = document.getElementById('books-page-size');
  if (booksPageSizeSelect) {
    booksPageSizeSelect.value = app.booksPageSize;
    booksPageSizeSelect.addEventListener('change', (e) => {
      app.booksPageSize = parseInt(e.target.value, 10) || 10;
      app.booksPage = 1;
      app.renderBooks();
    });
  }

  const authorsPageSizeSelect = document.getElementById('authors-page-size');
  if (authorsPageSizeSelect) {
    authorsPageSizeSelect.value = app.authorsPageSize;
    authorsPageSizeSelect.addEventListener('change', (e) => {
      app.authorsPageSize = parseInt(e.target.value, 10) || 10;
      app.authorsPage = 1;
      app.renderAuthors();
    });
  }

  authorsTable && authorsTable.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-edit-author')) {
      const id = e.target.dataset.id;
      const author = app.authors.find(a => a.id === id);
      if (!author) return;
      authorId.value = author.id;
      authorName.value = author.name;
      authorBio.value = author.bio || '';
      if (authorModal) authorModal.classList.add('open');
    } else if (e.target.classList.contains('btn-delete-author')) {
      const id = e.target.dataset.id;
      const conf = (window.i18n && window.i18n.translate) ? window.i18n.translate('confirm.deleteAuthor') || 'Delete this author?' : 'Delete this author?';
      if (confirm(conf)) {
        app.deleteAuthor(id);
        if (window.renderReadingCharts) window.renderReadingCharts();
      }
    }
  });

  // Export authors
  document.getElementById('export-authors-btn').addEventListener('click', () => app.exportAuthorsCSV());

  // Export/Import JSON buttons removed per UI update (export via CSV remains)
  // Previously there was an export JSON handler here that has been removed.

  // Publishers UI
  const addPublisherBtn = document.getElementById('add-publisher-btn');
  const publishersTable = document.getElementById('publishers-table-body');
  const publisherModal = document.getElementById('publisher-modal');
  const publisherForm = document.getElementById('publisher-form');
  const publisherId = document.getElementById('publisher-id');
  const publisherName = document.getElementById('publisher-name');
  const publisherCountry = document.getElementById('publisher-country');
  const publisherWebsite = document.getElementById('publisher-website');

  addPublisherBtn.addEventListener('click', () => {
    publisherId.value = '';
    publisherName.value = '';
    publisherCountry.value = '';
    publisherWebsite.value = '';
    if (publisherModal) publisherModal.classList.add('open');
  });

  publisherForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = publisherId.value || Math.random().toString(36).slice(2,9);
    const data = { id, name: publisherName.value.trim(), country: publisherCountry.value.trim(), website: publisherWebsite.value.trim() };
    if (publisherId.value) app.updatePublisher(data); else app.addPublisher(data);
    if (publisherModal) publisherModal.classList.remove('open');
    if (window.renderReadingCharts) window.renderReadingCharts();
  });

  publishersTable && publishersTable.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-edit-publisher')) {
      const id = e.target.dataset.id;
      const publisher = app.publishers.find(p => p.id === id);
      if (!publisher) return;
      publisherId.value = publisher.id;
      publisherName.value = publisher.name;
      publisherCountry.value = publisher.country || '';
      publisherWebsite.value = publisher.website || '';
      if (publisherModal) publisherModal.classList.add('open');
    } else if (e.target.classList.contains('btn-delete-publisher')) {
      const id = e.target.dataset.id;
      const confP = (window.i18n && window.i18n.translate) ? window.i18n.translate('confirm.deletePublisher') || 'Delete this publisher?' : 'Delete this publisher?';
      if (confirm(confP)) {
        app.deletePublisher(id);
        if (window.renderReadingCharts) window.renderReadingCharts();
      }
    }
  });

  // Publishers page size control
  const publishersPageSizeSelect = document.getElementById('publishers-page-size');
  if (publishersPageSizeSelect) {
    publishersPageSizeSelect.value = app.publishersPageSize;
    publishersPageSizeSelect.addEventListener('change', (e) => {
      app.publishersPageSize = parseInt(e.target.value, 10) || 10;
      app.publishersPage = 1;
      app.renderPublishers();
    });
  }

  // Export publishers
  document.getElementById('export-publishers-btn').addEventListener('click', () => app.exportPublishersCSV());

  // Loans UI
  const addLoanBtn = document.getElementById('add-loan-btn');
  const loansTable = document.getElementById('loans-table-body');
  const loanModal = document.getElementById('loan-modal');
  const loanForm = document.getElementById('loan-form');
  const loanId = document.getElementById('loan-id');
  const loanBook = document.getElementById('loan-book');
  const loanUser = document.getElementById('loan-user');
  const loanStart = document.getElementById('loan-start');
  const loanDue = document.getElementById('loan-due');
  const loanStatus = document.getElementById('loan-status');

  addLoanBtn.addEventListener('click', ()=>{
    loanId.value = '';
    loanBook.value = '';
    loanUser.value = '';
    loanStart.value = '';
    loanDue.value = '';
    loanStatus.value = 'ongoing';
    if (loanModal) loanModal.classList.add('open');
  });

  loanForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const id = loanId.value || Math.random().toString(36).slice(2,9);
    const data = { id, book: loanBook.value.trim(), user: loanUser.value.trim(), startDate: loanStart.value, dueDate: loanDue.value, status: loanStatus.value };
    if (loanId.value) app.updateLoan(data); else app.addLoan(data);
    if (loanModal) loanModal.classList.remove('open');
  });

  loansTable && loansTable.addEventListener('click',(e)=>{
    if (e.target.classList.contains('btn-edit-loan')){
      const id = e.target.dataset.id; const loan = app.loans.find(l=>l.id===id); if(!loan) return;
      loanId.value = loan.id;
      loanBook.value = loan.book || '';
      loanUser.value = loan.user || '';
      loanStart.value = loan.startDate || '';
      loanDue.value = loan.dueDate || '';
      loanStatus.value = loan.status || 'ongoing';
      if (loanModal) loanModal.classList.add('open');
    } else if (e.target.classList.contains('btn-delete-loan')){
      const id = e.target.dataset.id; const confL = (window.i18n && window.i18n.translate) ? window.i18n.translate('confirm.deleteLoan') || 'Delete this loan?' : 'Delete this loan?'; if(confL ? confirm(confL) : true) app.deleteLoan(id);
    }
  });

  const loansPageSizeSelect = document.getElementById('loans-page-size');
  if (loansPageSizeSelect){ loansPageSizeSelect.value = app.loansPageSize; loansPageSizeSelect.addEventListener('change',(e)=>{ app.loansPageSize = parseInt(e.target.value,10)||10; app.loansPage=1; app.renderLoans(); }); }
  document.getElementById('export-loans-btn').addEventListener('click', ()=> app.exportLoansCSV());

  // Users UI
  const addUserBtn = document.getElementById('add-user-btn');
  const usersTable = document.getElementById('users-table-body');
  const userModal = document.getElementById('user-modal');
  const userForm = document.getElementById('user-form');
  const userEmailHidden = document.getElementById('user-email-hidden');
  const userNameInput = document.getElementById('user-name-input');
  const userEmailInput = document.getElementById('user-email-input');
  const userRoleInput = document.getElementById('user-role-input');

  addUserBtn.addEventListener('click', ()=>{
    userEmailHidden.value = '';
    userNameInput.value = '';
    userEmailInput.value = '';
    userRoleInput.value = 'user';
    if (userModal) userModal.classList.add('open');
  });

  userForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = userNameInput.value.trim();
    const email = userEmailInput.value.trim();
    const role = userRoleInput.value;
    if (!name || !email) { const msg = (window.i18n && window.i18n.translate) ? window.i18n.translate('validation.fillNameAndEmail') || 'Please fill name and email' : 'Please fill name and email'; alert(msg); return; }
    if (userEmailHidden.value) {
      app.updateUser({ name, email: userEmailHidden.value, role });
    } else {
      app.addUser({ name, email, role });
    }
    if (userModal) userModal.classList.remove('open');
  });

  usersTable && usersTable.addEventListener('click',(e)=>{
    if (e.target.classList.contains('btn-edit-user')){
      const email = e.target.dataset.email; const user = app.users.find(u=>u.email===email); if(!user) return;
      userEmailHidden.value = user.email;
      userNameInput.value = user.name;
      userEmailInput.value = user.email;
      userRoleInput.value = user.role || 'user';
      if (userModal) userModal.classList.add('open');
    } else if (e.target.classList.contains('btn-delete-user')){
      const email = e.target.dataset.email; const confU = (window.i18n && window.i18n.translate) ? window.i18n.translate('confirm.deleteUser') || 'Delete this user?' : 'Delete this user?'; if(confU ? confirm(confU) : true) app.deleteUser(email);
    }
  });

  const usersPageSizeSelect = document.getElementById('users-page-size');
  if (usersPageSizeSelect){ usersPageSizeSelect.value = app.usersPageSize; usersPageSizeSelect.addEventListener('change',(e)=>{ app.usersPageSize = parseInt(e.target.value,10)||10; app.usersPage=1; app.renderUsers(); }); }
  document.getElementById('export-users-btn').addEventListener('click', ()=> app.exportUsersCSV());

  // Import JSON button removed per UI update (import via CSV remains or via storage interface)
  // Previously there was an import JSON handler here that has been removed.

  // Navigation functionality
  document.querySelectorAll('.sidebar nav a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = e.target.closest('a').getAttribute('data-section');
      app.showSection(sectionId);
    });
  });

  // Add Book button functionality
  app.addBookBtn.addEventListener('click', () => app.openModal(app.bookModal));

  // Book form submission
  app.bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const book = new Book(
      app.nameInput.value,
      app.writerInput.value,
      app.isbnInput.value,
      app.genreInput.value,
      app.publicationDateInput.value,
      parseInt(app.ratingInput.value),
      parseInt(app.pagesInput.value),
      0 // Initial progress
    );
    if (app.validateForm(book)) {
      if (app.isbnInput.readOnly) {
        app.updateBook(book);
      } else {
        app.addBook(book);
      }
      app.closeModal(app.bookModal);
      app.resetForm();
    }
  });

  // Cancel button functionality
  document.getElementById('cancel-btn').addEventListener('click', () => {
    app.closeModal(app.bookModal);
    app.resetForm();
  });

  // Export functionality
  app.exportBtn.addEventListener('click', () => app.exportToCSV());

  // Search functionality
  app.searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredBooks = app.books.filter(book =>
      Object.values(book).some(value =>
        value.toString().toLowerCase().includes(searchTerm)
      )
    );
    app.renderBooks(filteredBooks);
  });

  // Sorting functionality
  app.sortBtn.addEventListener('click', () => {
    const sortOptions = ['name', 'writer', 'isbn', 'genre', 'publicationDate', 'rating', 'progress'];
    const sortMenu = document.createElement('div');
    sortMenu.className = 'sort-menu';
    sortOptions.forEach(option => {
      const button = document.createElement('button');
      button.textContent = option.charAt(0).toUpperCase() + option.slice(1);
      button.addEventListener('click', () => {
        app.sortBooks(option);
        sortMenu.remove();
      });
      sortMenu.appendChild(button);
    });
    app.sortBtn.parentNode.appendChild(sortMenu);
  });

  // Filtering functionality
  app.filterBtn.addEventListener('click', () => {
    const filterMenu = document.createElement('div');
    filterMenu.className = 'filter-menu';

    const genreFilter = document.createElement('select');
    genreFilter.innerHTML = '<option value="">All Genres</option>' + 
      [...new Set(app.books.map(book => book.genre))].map(genre => 
        `<option value="${genre}">${genre}</option>`
      ).join('');
    genreFilter.addEventListener('change', (e) => app.filterBooks('genre', e.target.value));
    filterMenu.appendChild(genreFilter);

    const ratingFilter = document.createElement('select');
    ratingFilter.innerHTML = '<option value="">All Ratings</option>' + 
      [1, 2, 3, 4, 5].map(rating => 
        `<option value="${rating}">${rating} Star${rating > 1 ? 's' : ''}</option>`
      ).join('');
    ratingFilter.addEventListener('change', (e) => app.filterBooks('rating', e.target.value));
    filterMenu.appendChild(ratingFilter);

    app.filterBtn.parentNode.appendChild(filterMenu);
  });

  // Reading Progress
  app.updateProgressBtn.addEventListener('click', () => app.openProgressModal());

  app.progressForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const bookId = document.getElementById('progress-book-select').value;
    const pagesReadInput = document.getElementById('progress-pages-read');
    const markComplete = document.getElementById('progress-mark-complete') ? document.getElementById('progress-mark-complete').checked : false;
    const pagesRead = pagesReadInput ? parseInt(pagesReadInput.value, 10) : NaN;

    if (!pagesReadInput || isNaN(pagesRead) || pagesRead < 1) {
      // If invalid or empty, allow mark-as-complete checkbox to finish the book
      if (markComplete) {
        app.updateReadingByPages(bookId, 0, true);
      } else {
        app.showMessage('Please enter pages read (or check "Mark book as finished")', 'error');
        return;
      }
    } else {
      app.updateReadingByPages(bookId, pagesRead, markComplete);
    }
    app.closeModal(app.progressModal);
  });

  // Book Quotes
  app.addQuoteBtn.addEventListener('click', () => app.openQuoteModal());

  app.quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const bookId = document.getElementById('quote-book-select').value;
    const quote = document.getElementById('quote-text').value;
    const page = document.getElementById('quote-page').value;
    app.addBookQuote(bookId, quote, page);
    app.closeModal(app.quoteModal);
  });

  // Reading Challenge
  app.setChallengeBtn.addEventListener('click', () => app.openChallengeModal());

  app.challengeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const goal = parseInt(document.getElementById('challenge-goal').value);
    app.setReadingChallenge(goal);
    app.closeModal(app.challengeModal);
  });

  // Table click events (Edit and Delete)
  app.viewTableElement.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-edit')) {
      const isbn = e.target.dataset.isbn;
      app.editBook(isbn);
    } else if (e.target.classList.contains('btn-delete')) {
      const isbn = e.target.dataset.isbn;
      const confB = (window.i18n && window.i18n.translate) ? window.i18n.translate('confirm.deleteBook') || 'Are you sure you want to delete this book?' : 'Are you sure you want to delete this book?';
      if (confirm(confB)) {
        app.deleteBook(isbn);
      }
    }
  });

  // Book slider initialization: populate with book covers and enable simple carousel behavior
  window.initBookSlider = function(appInstance) {
    const sliderTrack = document.getElementById('slider-track');
    if (!sliderTrack) return;

    // Create slides container
    let slidesContainer = sliderTrack.querySelector('.slides');
    if (!slidesContainer) {
      slidesContainer = document.createElement('div');
      slidesContainer.className = 'slides';
      sliderTrack.innerHTML = '';
      sliderTrack.appendChild(slidesContainer);
    }

    // Local cover files (relative to index.html). Edit these paths if you want other local images.
    const localCovers = [
      'IMG/Matte-Vs-Gloss-1.jpg',
      'IMG/6012f61a8af2646b79874dd0_Book-Cover-Design-1.png',
      'IMG/Hardcover-Book-MockUp-1.jpg',
      
    ];

    // Populate slides
    slidesContainer.innerHTML = '';
    appInstance.books.forEach((book, i) => {
      const slide = document.createElement('div');
      slide.className = 'slide';
      slide.setAttribute('role', 'listitem');

      // choose src priority: book.cover -> localCovers[i] -> picsum fallback
      let src = '';
      if (book.cover && book.cover.trim()) {
        src = book.cover;
      } else if (localCovers[i]) {
        src = localCovers[i];
      } else {
        src = `https://picsum.photos/seed/${encodeURIComponent(book.isbn)}/1100/1600`;
      }
      src = encodeURI(src);

      slide.innerHTML = `
        <img src="${src}" alt="${book.name} cover" />
        <div class="slide-title">${book.name} — ${book.writer}</div>
      `;
      slide.addEventListener('click', () => {
        // Open book detail when user clicks a slide
        // Try to find by ISBN and open detail modal if available
        if (book.isbn) {
          const viewBtn = document.querySelector(`.btn-view[data-entity="book"][data-id="${book.isbn}"]`);
          if (viewBtn) viewBtn.click();
        }
      });
      slidesContainer.appendChild(slide);
    });

    // Carousel state
    let idx = 0;
    function showIndex(i) {
      idx = (i + appInstance.books.length) % appInstance.books.length;
      slidesContainer.style.transform = `translateX(${-idx * 100}%)`;
    }

    // Prev/Next handlers
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    if (prevBtn && nextBtn) {
      prevBtn.onclick = (e) => { e.stopPropagation(); showIndex(idx - 1); };
      nextBtn.onclick = (e) => { e.stopPropagation(); showIndex(idx + 1); };
    }

    // Auto-advance
    let autoTimer = null;
    function startAuto() { stopAuto(); autoTimer = setInterval(() => showIndex(idx + 1), 4000); }
    function stopAuto() { if (autoTimer) clearInterval(autoTimer); autoTimer = null; }

    sliderTrack.addEventListener('mouseenter', stopAuto);
    sliderTrack.addEventListener('mouseleave', startAuto);

    // Start
    showIndex(0);
    startAuto();

    // Expose update function to global so we can call after book list changes
    window.updateBookSlider = () => {
      const prevIdx = idx;
      // Re-init slides content preserving index if possible
      slidesContainer.innerHTML = '';
      appInstance.books.forEach((book, i) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.setAttribute('role', 'listitem');
        let src = '';
        if (book.cover && book.cover.trim()) {
          src = book.cover;
        } else if (localCovers[i]) {
          src = localCovers[i];
        } else {
          src = `https://picsum.photos/seed/${encodeURIComponent(book.isbn)}/1100/1600`;
        }
        src = encodeURI(src);
        slide.innerHTML = `
          <img src="${src}" alt="${book.name} cover" />
          <div class="slide-title">${book.name} — ${book.writer}</div>
        `;
        slidesContainer.appendChild(slide);
      });
      showIndex(prevIdx);
    };
  };

  // initialize slider now and whenever books are re-rendered
  if (window.initBookSlider) window.initBookSlider(app);
  document.addEventListener('booksRendered', () => { if (window.updateBookSlider) window.updateBookSlider(); });

  // Generic view details handler
  const detailModal = document.getElementById('detail-modal');
  const detailContent = document.getElementById('detail-content');
  const detailPdfBtn = document.getElementById('detail-pdf-btn');

  document.addEventListener('click', (e) => {
    if (e.target.classList && e.target.classList.contains('btn-view')) {
      const entity = e.target.dataset.entity;
      const id = e.target.dataset.id;
      let html = '';
      if (entity === 'book') {
        const b = app.books.find(x => x.isbn === id);
        if (!b) return;
        // Only show the long content for the book view — replace newlines with paragraphs
        const fallback = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
        const text = (b.content && b.content.length) ? b.content : fallback;
        html = `<div class="book-read"><h2>${b.name}</h2><div class="book-read-content">${text.replace(/\n\n/g, '</p><p>').replace(/\n/g, ' ') .split('</p><p>').map(p => `<p>${p}</p>`).join('')}</div></div>`;
      } else if (entity === 'author') {
        const a = app.authors.find(x => x.id === id);
        if (!a) return;
        html = `<h3>${a.name}</h3><p>${a.bio || ''}</p>`;
      } else if (entity === 'publisher') {
        const p = app.publishers.find(x => x.id === id);
        if (!p) return;
        html = `<h3>${p.name}</h3><p><strong>Country:</strong> ${p.country || ''}</p><p><a href="${p.website || '#'}" target="_blank">${p.website || ''}</a></p>`;
      } else if (entity === 'loan') {
        const l = app.loans.find(x => x.id === id);
        if (!l) return;
        html = `<h3>Loan ${l.id}</h3><p><strong>Book:</strong> ${l.book}</p><p><strong>User:</strong> ${l.user}</p><p><strong>Start:</strong> ${l.startDate}</p><p><strong>Due:</strong> ${l.dueDate}</p><p><strong>Status:</strong> ${l.status}</p>`;
      } else if (entity === 'user') {
        const u = app.users.find(x => x.email === id);
        if (!u) return;
        html = `<h3>${u.name}</h3><p><strong>Email:</strong> ${u.email}</p><p><strong>Role:</strong> ${u.role}</p>`;
      }
      detailContent.innerHTML = html;
      if (detailModal) detailModal.classList.add('open');
    }
  });

  detailPdfBtn.addEventListener('click', () => {
    if (!detailContent) return;
    html2pdf().from(detailContent).save();
  });

  // Modal close buttons
  document.querySelectorAll('.modal .close').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
      const modal = closeBtn.closest('.modal');
      if (modal) modal.classList.remove('open');
    });
  });

  // Close modals when clicking outside
  window.addEventListener('click', (event) => {
    if (event.target.classList && event.target.classList.contains('modal')) {
      event.target.classList.remove('open');
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'b') {
      e.preventDefault();
      app.openModal(app.bookModal);
    } else if (e.ctrlKey && e.key === 'f') {
      e.preventDefault();
      app.searchInput.focus();
    }
  });

  // Initial render
  app.renderBooks();
  app.updateReadingStats();
  app.showSection('home');
}