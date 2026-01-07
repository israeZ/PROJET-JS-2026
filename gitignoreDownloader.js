document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('download-gitignore-btn');
  if (!btn) return;

  var gitignoreContent = '';
  gitignoreContent += '# Node\n';
  gitignoreContent += 'node_modules/\n';
  gitignoreContent += 'npm-debug.log*\n';
  gitignoreContent += '.env\n';
  gitignoreContent += '.DS_Store\n\n';
  gitignoreContent += '# Logs\n';
  gitignoreContent += 'logs\n';
  gitignoreContent += '*.log\n';
  gitignoreContent += 'npm-debug.log*\n';
  gitignoreContent += 'yarn-debug.log*\n';
  gitignoreContent += 'yarn-error.log*\n\n';
  gitignoreContent += '# Build\n';
  gitignoreContent += 'dist/\n';
  gitignoreContent += 'build/\n\n';
  gitignoreContent += '# Editor\n';
  gitignoreContent += '.vscode/\n';
  gitignoreContent += '.idea/\n';
  gitignoreContent += '*.suo\n';
  gitignoreContent += '*.ntvs*\n';
  gitignoreContent += '*.njsproj\n';
  gitignoreContent += '*.sln\n\n';
  gitignoreContent += '# OS\n';
  gitignoreContent += 'Thumbs.db\n';
  gitignoreContent += 'Desktop.ini\n\n';
  gitignoreContent += '# Misc\n';
  gitignoreContent += 'coverage/\n';

  btn.addEventListener('click', () => {
    const blob = new Blob([gitignoreContent], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = '.gitignore';
    document.body.appendChild(link);
    link.click();
    link.remove();
  });
});
