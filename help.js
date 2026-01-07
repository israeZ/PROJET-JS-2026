document.addEventListener('DOMContentLoaded', () => {
  const existing = document.getElementById('help-modal');
  if (!existing) {
    const modal = document.createElement('div');
    modal.id = 'help-modal';
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <span class="close">&times;</span>
        <h2>About BookSpace</h2>
        <div id="help-content" style="max-height:60vh;overflow:auto;padding-top:10px;white-space:pre-wrap;font-family:inherit;"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', () => { if (modal) modal.classList.remove('open'); });
    window.addEventListener('click', (ev) => {
      if (ev.target === modal) ev.target.classList.remove('open');
    });
  }

  const helpBtn = document.getElementById('help-btn');
  if (helpBtn) helpBtn.addEventListener('click', () => {
    const modal = document.getElementById('help-modal');
    const content = `BookSpace - Quick Help\n\n` +
      `Features:\n` +
      `- Add, edit, and delete books (title, author, ISBN, genre, publication date, rating, pages).\n` +
      `- Track reading progress and view stats.\n` +
      `- Export your collection to CSV.\n` +
      `- Set a reading challenge and add quotes.\n\n` +
      `How to use:\n` +
      `- Click 'Add Book' or press Ctrl+B to open the Add Book form.\n` +
      `- Use the search bar (Ctrl+F focuses it) to filter books.\n` +
      `- Use Sort and Filter buttons to organize the list.\n` +
      `- Go to 'Reading Stats' to view charts and overall metrics.\n\n` +
      `Developer notes:\n` +
      `- This help replaces README.md; you can download a .gitignore with the button next to Help.\n` +
      `- Charts are generated from the current in-memory book list.\n` +
      `- For full project info visit the original repository if available.`;

    document.getElementById('help-content').textContent = content;
    if (modal) modal.classList.add('open');
  });
});
