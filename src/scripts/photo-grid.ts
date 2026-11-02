import GLightbox from 'glightbox';

// Default GLightbox markup plus a slide counter (.gcounter)
const lightboxHTML = `<div id="glightbox-body" class="glightbox-container" tabindex="-1" role="dialog" aria-hidden="false">
	<div class="gloader visible"></div>
	<div class="goverlay"></div>
	<div class="gcontainer">
	<div class="gcounter" aria-live="polite"></div>
	<div id="glightbox-slider" class="gslider"></div>
	<button class="gclose gbtn" aria-label="Close" data-taborder="3">{closeSVG}</button>
	<button class="gprev gbtn" aria-label="Previous" data-taborder="2">{prevSVG}</button>
	<button class="gnext gbtn" aria-label="Next" data-taborder="1">{nextSVG}</button>
</div>
</div>`;

let currentLightbox: ReturnType<typeof GLightbox> | undefined;

const pad = (n: number, width: number) => String(n).padStart(width, '0');

/**
 * Shows only the photos in `collectionFilter` (all when undefined) and
 * rebuilds the lightbox so it steps through the visible photos only.
 * @returns the number of visible photos
 */
export function setupGallery(collectionFilter?: string): number {
	if (typeof document === 'undefined') return 0;

	const container = document.getElementById('photo-grid');
	if (!container) {
		console.error('Photo grid container not found.');
		return 0;
	}

	// Get all photo items
	const allImageLinks = Array.from(container.querySelectorAll('.photo-item')) as HTMLElement[];

	// Filter by collection if specified
	let imageLinks: HTMLElement[];
	if (collectionFilter) {
		imageLinks = allImageLinks.filter((el) => {
			const collections = el.getAttribute('data-collections')?.split(',') || [];
			return collections.includes(collectionFilter);
		});
	} else {
		// Show all images when no filter
		imageLinks = allImageLinks;
	}

	// Hide images that don't match the filter, and keep them out of the lightbox
	allImageLinks.forEach((el) => {
		const visible = imageLinks.includes(el);
		el.style.display = visible ? 'block' : 'none';
		el.classList.toggle('glightbox', visible);
	});

	if (imageLinks.length === 0) {
		console.warn('No images found for the selected collection.');
		return 0;
	}

	// Initialize GLightbox (destroy previous instance if exists)
	currentLightbox?.destroy();

	const lightbox = GLightbox({
		selector: '.glightbox',
		lightboxHTML,
		openEffect: 'zoom',
		closeEffect: 'fade',
		zoomable: true,
		draggable: true,
	});

	const total = imageLinks.length;
	const width = String(total).length;
	lightbox.on('slide_changed', () => {
		const counter = document.querySelector('.gcounter');
		if (counter) counter.textContent = `${pad((lightbox.getActiveSlideIndex() ?? 0) + 1, width)}/${total}`;
	});

	currentLightbox = lightbox;
	return total;
}

export function filterGalleryByCollection(collectionId: string): number {
	return setupGallery(collectionId || undefined);
}

// Run setupGallery once the page is loaded
if (typeof window !== 'undefined') {
	document.addEventListener('DOMContentLoaded', () => {
		// Get initial collection filter from active tab
		const activeBtn = document.querySelector('.collection-btn[data-active="true"]');
		const initialCollection = activeBtn?.getAttribute('data-collection') || '';
		setupGallery(initialCollection || undefined);
	});
}
