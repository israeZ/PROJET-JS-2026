document.addEventListener('DOMContentLoaded', () => {
  function renderReadingCharts() {
    try {
      const app = window.app || { books: [], authors: [] };
      const books = Array.isArray(app.books) ? app.books : [];
      const authors = Array.isArray(app.authors) ? app.authors : [];

      // Build data
      const genreCounts = books.reduce((acc, b) => { const k = b.genre || 'Unknown'; acc[k] = (acc[k] || 0) + 1; return acc; }, {});
      const genreLabels = Object.keys(genreCounts);
      const genreData = genreLabels.map(l => genreCounts[l]);

      const ratingCounts = [1,2,3,4,5].map(r => books.filter(b => b.rating === r).length);



      // Destroy previous instances safely
      ['chart-pie','chart-bar','chart-line'].forEach(id => {
        const el = document.getElementById(id);
        if (el && el._chartInstance) { try { el._chartInstance.destroy(); } catch(e){/* ignore */ } el._chartInstance = null; }
      });

      // large chart options
      const largeOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { font: { size: 16 } } }
        },
        scales: {
          x: { ticks: { font: { size: 14 } } },
          y: { ticks: { font: { size: 14 } }, beginAtZero: true }
        }
      };

      // Create charts only if their canvases exist
      const pieEl = document.getElementById('chart-pie');
      if (pieEl) {
        const ctx = pieEl.getContext('2d');
        pieEl._chartInstance = new Chart(ctx, {
          type: 'pie',
          data: { labels: ['1','2','3','4','5'], datasets:[{ data: ratingCounts, backgroundColor:['#ff6384','#36a2eb','#ffcd56','#4bc0c0','#9966ff'] }] },
          options: largeOptions
        });
      }



      const barEl = document.getElementById('chart-bar');
      if (barEl) {
        const ctx = barEl.getContext('2d');
        barEl._chartInstance = new Chart(ctx, {
          type: 'bar',
          data: { labels: genreLabels.length ? genreLabels : ['None'], datasets:[{ label: 'Books per Genre', data: genreData.length ? genreData : [0], backgroundColor: 'rgba(54,162,235,0.6)' }] },
          options: largeOptions
        });
      }

      const lineEl = document.getElementById('chart-line');
      if (lineEl) {
        const ctx = lineEl.getContext('2d');
        const cumulative = books.map((b, i) => i + 1);
        lineEl._chartInstance = new Chart(ctx, {
          type: 'line',
          data: { labels: books.map((b,i)=>`#${i+1}`), datasets:[{ label: 'Total Books', data: cumulative, borderColor: '#9966ff', fill: false }] },
          options: largeOptions
        });
      }



    } catch (err) {
      console.error('Failed to render charts', err);
    }
  }

  window.renderReadingCharts = renderReadingCharts;
  // initial run
  renderReadingCharts();
});
