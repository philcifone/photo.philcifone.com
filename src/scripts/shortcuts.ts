// Number keys jump between tmux "windows" in the nav bar (see NavBar.astro)
document.addEventListener('keydown', (e) => {
	if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
	if (!/^[0-9]$/.test(e.key)) return;

	const target = e.target as HTMLElement | null;
	if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
	if (document.documentElement.classList.contains('glightbox-open')) return;

	const link = document.querySelector<HTMLAnchorElement>(`[data-shortcut="${e.key}"]`);
	if (!link) return;
	e.preventDefault();
	link.click();
});
