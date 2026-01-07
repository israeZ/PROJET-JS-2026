(function(){
  const DEFAULT_LANG = 'fr';
  const storageKey = 'booktracker_lang';

  const translations = {
    en: {
      'app.title':'BookSpace',
      'nav.home':'Home', 'nav.books':'My Books', 'nav.authors':'Authors', 'nav.publishers':'Publishers', 'nav.loans':'Loans', 'nav.users':'Users', 'nav.progress':'Reading Progress', 'nav.recommendations':'Recommendations', 'nav.stats':'Reading Stats', 'nav.quotes':'Book Quotes', 'nav.challenge':'Reading Challenge',
      'btn.addBook':'Add Book','btn.export':'Export','btn.exportJson':'Export JSON','btn.importJson':'Import JSON','placeholder.search':'Search books...',
      'welcome.title':'Welcome to BookSpace','welcome.desc':'Manage your book collection, track your reading progress, and discover new books.',
      'stats.booksInCollection':'Books in Collection','stats.booksRead':'Books Read','stats.challengeProgress':'Reading Challenge Progress',
      'section.books':'My Books','section.authors':'Authors','section.publishers':'Publishers','section.loans':'Loans','section.users':'Users','section.progress':'Reading Progress','section.recommendations':'Recommendations','section.stats':'Reading Stats','section.quotes':'Book Quotes','section.challenge':'Reading Challenge',
      'modal.book.title':'Add/Edit Book','modal.login.title':'Login','modal.author.title':'Add / Edit Author','modal.publisher.title':'Add / Edit Publisher','modal.loan.title':'Add / Edit Loan','modal.user.title':'Add / Edit User','modal.detail.title':'Details',
      'form.labels.name':'Book Title','form.labels.author':'Author','form.labels.isbn':'ISBN','form.labels.genre':'Genre','form.labels.publicationDate':'Publication Date','form.labels.rating':'Rating','form.labels.pages':'Total Pages',
      'btn.save':'Save','btn.cancel':'Cancel','btn.close':'Close','btn.exportPdf':'Export PDF',
      'auth.invalidCredentials':'Invalid credentials',
      'confirm.deleteAuthor':'Delete this author?','confirm.deletePublisher':'Delete this publisher?','confirm.deleteLoan':'Delete this loan?','confirm.deleteUser':'Delete this user?','confirm.deleteBook':'Are you sure you want to delete this book?','import.invalidJson':'Invalid JSON','validation.fillNameAndEmail':'Please fill name and email',
      'table.books.title':'Title','table.books.author':'Author','table.books.isbn':'ISBN','table.books.genre':'Genre','table.books.publicationDate':'Publication Date','table.books.rating':'Rating','table.books.progress':'Progress','table.books.actions':'Actions',
      'table.authors.name':'Name','table.authors.bio':'Bio','table.authors.nationality':'Nationality',
      'table.publishers.name':'Name','table.publishers.country':'Country','table.publishers.website':'Website',
      'table.loans.book':'Book','table.loans.user':'User','table.loans.startDate':'Start Date','table.loans.dueDate':'Due Date','table.loans.status':'Status',
      'table.users.name':'Name','table.users.email':'Email','table.users.role':'Role',
      'pagination.show':'Show {n} entries',
      'validation.fillAllFields':'Please fill in all fields','validation.ratingRange':'Rating must be between 1 and 5','validation.isbnFormat':'ISBN must be a 13-digit number','msg.bookExists':'Book with ISBN {isbn} already exists','msg.bookAdded':'{name} added successfully','msg.bookUpdated':'{name} updated successfully','msg.bookDeleted':'{name} deleted successfully','author.exists':'Author already exists','publisher.exists':'Publisher already exists','msg.quoteAdded':'Quote added successfully'
    },
    
    fr: {
      'app.title':'BookSpace','nav.home':'Accueil','nav.books':'Mes livres','nav.authors':'Auteurs','nav.publishers':'Éditeurs','nav.loans':'Prêts','nav.users':'Utilisateurs','nav.progress':'Progrès de lecture','nav.recommendations':'Recommandations','nav.stats':'Statistiques','nav.quotes':'Citations','nav.challenge':'Défi de lecture',
      'btn.addBook':'Ajouter un livre','btn.export':'Exporter','btn.exportJson':'Exporter JSON','btn.importJson':'Importer JSON','placeholder.search':'Rechercher des livres...',
      'welcome.title':'Bienvenue sur BookSpace','welcome.desc':'Gérez votre collection de livres, suivez votre progression de lecture et découvrez de nouveaux livres.',
      'stats.booksInCollection':'Livres dans la collection','stats.booksRead':'Livres lus','stats.challengeProgress':'Progression du défi',
      'section.books':'Mes livres','section.authors':'Auteurs','section.publishers':'Éditeurs','section.loans':'Prêts','section.users':'Utilisateurs','section.progress':'Progrès de lecture','section.recommendations':'Recommandations','section.stats':'Statistiques de lecture','section.quotes':'Citations','section.challenge':'Défi de lecture',
      'modal.book.title':'Ajouter / Modifier un livre','modal.login.title':'Connexion','modal.author.title':'Ajouter / Modifier Auteur','modal.publisher.title':'Ajouter / Modifier Éditeur','modal.loan.title':'Ajouter / Modifier Prêt','modal.user.title':'Ajouter / Modifier Utilisateur','modal.detail.title':'Détails',
      'form.labels.name':'Titre du livre','form.labels.author':'Auteur','form.labels.isbn':'ISBN','form.labels.genre':'Genre','form.labels.publicationDate':'Date de publication','form.labels.rating':'Note','form.labels.pages':'Pages',
      'btn.save':'Enregistrer','btn.cancel':'Annuler','btn.close':'Fermer','btn.exportPdf':'Exporter PDF',
      'auth.invalidCredentials':'Identifiants invalides',
      'confirm.deleteAuthor':'Supprimer cet auteur ?','confirm.deletePublisher':'Supprimer cet éditeur ?','confirm.deleteLoan':'Supprimer ce prêt ?','confirm.deleteUser':'Supprimer cet utilisateur ?','confirm.deleteBook':'Voulez-vous vraiment supprimer ce livre ?','import.invalidJson':'JSON invalide','validation.fillNameAndEmail':'Veuillez remplir le nom et l\'email',
      'table.books.title':'Titre','table.books.author':'Auteur','table.books.isbn':'ISBN','table.books.genre':'Genre','table.books.publicationDate':'Date de publication','table.books.rating':'Note','table.books.progress':'Progression','table.books.actions':'Actions',
      'table.authors.name':'Nom','table.authors.bio':'Bio','table.authors.nationality':'Nationalité',
      'table.publishers.name':'Nom','table.publishers.country':'Pays','table.publishers.website':'Site Web',
      'table.loans.book':'Livre','table.loans.user':'Utilisateur','table.loans.startDate':'Date de début','table.loans.dueDate':'Date d\'échéance','table.loans.status':'Statut',
      'table.users.name':'Nom','table.users.email':'Email','table.users.role':'Rôle',
      'pagination.show':'Afficher {n} entrées',
      'validation.fillAllFields':'Veuillez remplir tous les champs','validation.ratingRange':'La note doit être comprise entre 1 et 5','validation.isbnFormat':'L\'ISBN doit comporter 13 chiffres','msg.bookExists':'Le livre avec ISBN {isbn} existe déjà','msg.bookAdded':'{name} ajouté avec succès','msg.bookUpdated':'{name} mis à jour avec succès','msg.bookDeleted':'{name} supprimé avec succès','author.exists':'L\'auteur existe déjà','publisher.exists':'L\'éditeur existe déjà','msg.quoteAdded':'Citation ajoutée avec succès'
    },
    ar: {
      'app.title':'BookSpace','nav.home':'الرئيسية','nav.books':'كتبي','nav.authors':'المؤلفون','nav.publishers':'دور النشر','nav.loans':'القروض','nav.users':'المستخدمون','nav.progress':'تقدم القراءة','nav.recommendations':'توصيات','nav.stats':'إحصائيات القراءة','nav.quotes':'اقتباسات','nav.challenge':'تحدي القراءة',
      'btn.addBook':'أضف كتابًا','btn.export':'تصدير','btn.exportJson':'تصدير JSON','btn.importJson':'استيراد JSON','placeholder.search':'ابحث في الكتب...',
      'welcome.title':'مرحبًا بك في BookSpace','welcome.desc':'قم بإدارة مجموعتك من الكتب، وتتبع تقدمك في القراءة، واكتشف كتبًا جديدة.',
      'stats.booksInCollection':'الكتب في المجموعة','stats.booksRead':'الكتب المقروءة','stats.challengeProgress':'تقدم تحدي القراءة',
      'section.books':'كتبي','section.authors':'المؤلفون','section.publishers':'دور النشر','section.loans':'القروض','section.users':'المستخدمون','section.progress':'تقدم القراءة','section.recommendations':'توصيات','section.stats':'إحصائيات القراءة','section.quotes':'اقتباسات','section.challenge':'تحدي القراءة',
      'modal.book.title':'إضافة / تعديل كتاب','modal.login.title':'تسجيل الدخول','modal.author.title':'إضافة / تعديل مؤلف','modal.publisher.title':'إضافة / تعديل ناشر','modal.loan.title':'إضافة / تعديل قرض','modal.user.title':'إضافة / تعديل مستخدم','modal.detail.title':'تفاصيل',
      'form.labels.name':'عنوان الكتاب','form.labels.author':'المؤلف','form.labels.isbn':'ISBN','form.labels.genre':'النوع','form.labels.publicationDate':'تاريخ النشر','form.labels.rating':'التقييم','form.labels.pages':'عدد الصفحات',
      'btn.save':'حفظ','btn.cancel':'إلغاء','btn.close':'إغلاق','btn.exportPdf':'تصدير PDF',
      'auth.invalidCredentials':'بيانات اعتماد غير صالحة',
      'confirm.deleteAuthor':'حذف هذا المؤلف؟','confirm.deletePublisher':'حذف دار النشر هذه؟','confirm.deleteLoan':'حذف هذا القرض؟','confirm.deleteUser':'حذف هذا المستخدم؟','confirm.deleteBook':'هل أنت متأكد أنك تريد حذف هذا الكتاب؟','import.invalidJson':'JSON غير صالح','validation.fillNameAndEmail':'يرجى إدخال الاسم والبريد الإلكتروني',
      'table.books.title':'العنوان','table.books.author':'المؤلف','table.books.isbn':'ISBN','table.books.genre':'النوع','table.books.publicationDate':'تاريخ النشر','table.books.rating':'التقييم','table.books.progress':'التقدم','table.books.actions':'إجراءات',
      'table.authors.name':'الاسم','table.authors.bio':'السيرة','table.authors.nationality':'الجنسية',
      'table.publishers.name':'الاسم','table.publishers.country':'البلد','table.publishers.website':'الموقع',
      'table.loans.book':'الكتاب','table.loans.user':'المستخدم','table.loans.startDate':'تاريخ البدء','table.loans.dueDate':'تاريخ الاستحقاق','table.loans.status':'الحالة',
      'table.users.name':'الاسم','table.users.email':'البريد الإلكتروني','table.users.role':'الدور',
      'pagination.show':'عرض {n} سجلات',
      'validation.fillAllFields':'يرجى ملء جميع الحقول','validation.ratingRange':'يجب أن تكون الدرجة بين 1 و 5','validation.isbnFormat':'يجب أن يكون ISBN مكونًا من 13 رقمًا','msg.bookExists':'يوجد كتاب بالـ ISBN {isbn}','msg.bookAdded':'تمت إضافة {name} بنجاح','msg.bookUpdated':'تم تحديث {name} بنجاح','msg.bookDeleted':'تم حذف {name} بنجاح','author.exists':'المؤلف موجود بالفعل','publisher.exists':'دار النشر موجودة بالفعل','msg.quoteAdded':'تمت إضافة الاقتباس بنجاح'
    }
  };

  function getLang(){
    try { return localStorage.getItem(storageKey) || DEFAULT_LANG; } catch(e){ return DEFAULT_LANG; }
  }

  function setLang(lang){
    try { localStorage.setItem(storageKey, lang); } catch(e){}
    applyLang(lang);
  }

  function applyLang(lang){
    const dict = translations[lang] || translations[DEFAULT_LANG];
    // Set document language and direction
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    // Helper to preserve icon if present (icon is usually first child <i>)
    function setTextPreserveIcon(el, text){
      if (!el) return;
      const first = el.querySelector && el.querySelector('i');
      if (first) {
        // remove existing text nodes after icon
        let nodes = Array.from(el.childNodes).slice(1);
        nodes.forEach(n => el.removeChild(n));
        el.appendChild(document.createTextNode(' ' + text));
      } else {
        el.textContent = text;
      }
    }

    // Map selectors to translation keys and attribute (text or placeholder)
    const map = [
      { sel: '.logo h1', key: 'app.title' },
      { sel: '.sidebar nav a[data-section="home"]', key: 'nav.home' },
      { sel: '.sidebar nav a[data-section="books"]', key: 'nav.books' },
      { sel: '.sidebar nav a[data-section="authors"]', key: 'nav.authors' },
      { sel: '.sidebar nav a[data-section="publishers"]', key: 'nav.publishers' },
      { sel: '.sidebar nav a[data-section="loans"]', key: 'nav.loans' },
      { sel: '.sidebar nav a[data-section="users"]', key: 'nav.users' },
      { sel: '.sidebar nav a[data-section="progress"]', key: 'nav.progress' },
      { sel: '.sidebar nav a[data-section="recommendations"]', key: 'nav.recommendations' },
      { sel: '.sidebar nav a[data-section="stats"]', key: 'nav.stats' },
      { sel: '.sidebar nav a[data-section="quotes"]', key: 'nav.quotes' },
      { sel: '.sidebar nav a[data-section="challenge"]', key: 'nav.challenge' },

      { sel: '#add-book-btn', key: 'btn.addBook' },
      { sel: '#export-btn', key: 'btn.export' },

      { sel: '#search-input', key: 'placeholder.search', attr: 'placeholder' },

      { sel: '#home-section .welcome-card h2', key: 'welcome.title' },
      { sel: '#home-section .welcome-card p', key: 'welcome.desc' },

      { sel: '#books-section h2', key: 'section.books' },
      { sel: '#authors-section h2', key: 'section.authors' },
      { sel: '#publishers-section h2', key: 'section.publishers' },
      { sel: '#loans-section h2', key: 'section.loans' },
      { sel: '#users-section h2', key: 'section.users' },
      { sel: '#progress-section h2', key: 'section.progress' },
      { sel: '#recommendations-section h2', key: 'section.recommendations' },
      { sel: '#stats-section h2', key: 'section.stats' },
      { sel: '#quotes-section h2', key: 'section.quotes' },
      { sel: '#challenge-section h2', key: 'section.challenge' },

      // Modal titles
      { sel: '#book-modal .modal-content h2', key: 'modal.book.title' },
      { sel: '#login-modal .modal-content h2', key: 'modal.login.title' },
      { sel: '#author-modal .modal-content h2', key: 'modal.author.title' },
      { sel: '#publisher-modal .modal-content h2', key: 'modal.publisher.title' },
      { sel: '#loan-modal .modal-content h2', key: 'modal.loan.title' },
      { sel: '#user-modal .modal-content h2', key: 'modal.user.title' },
      { sel: '#detail-modal .modal-content h2', key: 'modal.detail.title' },

      // Book form labels and buttons
      { sel: 'label[for="name"]', key: 'form.labels.name' },
      { sel: 'label[for="writer"]', key: 'form.labels.author' },
      { sel: 'label[for="isbn"]', key: 'form.labels.isbn' },
      { sel: 'label[for="genre"]', key: 'form.labels.genre' },
      { sel: 'label[for="publication-date"]', key: 'form.labels.publicationDate' },
      { sel: 'label[for="rating"]', key: 'form.labels.rating' },
      { sel: 'label[for="pages"]', key: 'form.labels.pages' },

      { sel: '#submit', key: 'btn.save' },
      { sel: '#cancel-btn', key: 'btn.cancel' },
      { sel: '#detail-pdf-btn', key: 'btn.exportPdf' },
      // Table headers - Books
      { sel: '#books-section table thead tr th:nth-child(1)', key: 'table.books.title' },
      { sel: '#books-section table thead tr th:nth-child(2)', key: 'table.books.author' },
      { sel: '#books-section table thead tr th:nth-child(3)', key: 'table.books.isbn' },
      { sel: '#books-section table thead tr th:nth-child(4)', key: 'table.books.genre' },
      { sel: '#books-section table thead tr th:nth-child(5)', key: 'table.books.publicationDate' },
      { sel: '#books-section table thead tr th:nth-child(6)', key: 'table.books.rating' },
      { sel: '#books-section table thead tr th:nth-child(7)', key: 'table.books.progress' },
      { sel: '#books-section table thead tr th:nth-child(8)', key: 'table.books.actions' },
      // Authors
      { sel: '#authors-section table thead tr th:nth-child(1)', key: 'table.authors.name' },
      { sel: '#authors-section table thead tr th:nth-child(2)', key: 'table.authors.bio' },
      { sel: '#authors-section table thead tr th:nth-child(3)', key: 'table.authors.nationality' },
      { sel: '#authors-section table thead tr th:nth-child(4)', key: 'table.books.actions' },
      // Publishers
      { sel: '#publishers-section table thead tr th:nth-child(1)', key: 'table.publishers.name' },
      { sel: '#publishers-section table thead tr th:nth-child(2)', key: 'table.publishers.country' },
      { sel: '#publishers-section table thead tr th:nth-child(3)', key: 'table.publishers.website' },
      { sel: '#publishers-section table thead tr th:nth-child(4)', key: 'table.books.actions' },
      // Loans
      { sel: '#loans-section table thead tr th:nth-child(1)', key: 'table.loans.book' },
      { sel: '#loans-section table thead tr th:nth-child(2)', key: 'table.loans.user' },
      { sel: '#loans-section table thead tr th:nth-child(3)', key: 'table.loans.startDate' },
      { sel: '#loans-section table thead tr th:nth-child(4)', key: 'table.loans.dueDate' },
      { sel: '#loans-section table thead tr th:nth-child(5)', key: 'table.loans.status' },
      { sel: '#loans-section table thead tr th:nth-child(6)', key: 'table.books.actions' },
      // Users
      { sel: '#users-section table thead tr th:nth-child(1)', key: 'table.users.name' },
      { sel: '#users-section table thead tr th:nth-child(2)', key: 'table.users.email' },
      { sel: '#users-section table thead tr th:nth-child(3)', key: 'table.users.role' },
      { sel: '#users-section table thead tr th:nth-child(4)', key: 'table.books.actions' },
      // Pagination labels
      { sel: '#books-section .table-pagination-controls label', key: 'pagination.show' },
      { sel: '#authors-section .table-pagination-controls label', key: 'pagination.show' },
      { sel: '#publishers-section .table-pagination-controls label', key: 'pagination.show' },
      { sel: '#loans-section .table-pagination-controls label', key: 'pagination.show' },
      { sel: '#users-section .table-pagination-controls label', key: 'pagination.show' }
    ];

    map.forEach(item => {
      try {
        const el = document.querySelector(item.sel);
        if (!el) return;
        let text = dict[item.key] || '';
        if (item.attr === 'placeholder') {
          el.setAttribute('placeholder', text);
          return;
        }

        // Special handling for pagination labels: preserve the <select> element
        if (item.key === 'pagination.show') {
          const sel = el.querySelector && el.querySelector('select');
          // split into prefix/suffix around {n}
          const parts = (text || '').split('{n}');
          const prefix = parts[0] || '';
          const suffix = parts[1] || '';
          if (sel) {
            // remove existing text nodes (but keep the select)
            Array.from(el.childNodes).forEach(node => {
              if (node.nodeType === Node.TEXT_NODE) el.removeChild(node);
            });
            // insert prefix before select
            el.insertBefore(document.createTextNode(prefix + ' '), sel);
            // ensure suffix exists after select
            if (!sel.nextSibling || sel.nextSibling.nodeType !== Node.TEXT_NODE) {
              el.appendChild(document.createTextNode(' ' + suffix));
            } else {
              sel.nextSibling.textContent = ' ' + suffix;
            }
          } else {
            // fallback: replace entire text
            setTextPreserveIcon(el, text.replace('{n}', ''));
          }
          return;
        }

        // Default: replace element text while preserving icon where possible
        setTextPreserveIcon(el, text);
      } catch (e) { /* ignore individual failures */ }
    });

    // Update language select UI if present
    const langSelect = document.getElementById('lang-select');
    if (langSelect) langSelect.value = lang;
  }

  function translatePage(){
    applyLang(getLang());
  }

  // Public API
  window.i18n = {
    translatePage,
    setLanguage: setLang,
    getLanguage: getLang,
    translate: function(key){ const lang = getLang(); return (translations[lang] && translations[lang][key]) || (translations[DEFAULT_LANG] && translations[DEFAULT_LANG][key]) || ''; }
  };

  document.addEventListener('DOMContentLoaded', () => {
    translatePage();
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
      langSelect.addEventListener('change', (e) => {
        setLang(e.target.value);
      });
    }
  });
})();
