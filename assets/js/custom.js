// Count the results up from zero when they come into view.
// The real figures stay in the page, so they still show if this script does not run.
(function () {
	var strip = document.querySelector('.results');
	var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (!strip || calm || !('IntersectionObserver' in window)) return;

	function countUp(el) {
		var full = el.textContent;
		var end = parseInt(full, 10);
		var rest = full.replace(/^\d+/, '');
		var length = 1400;
		var start = null;

		// Skip words such as Nigeria that have no number.
		if (isNaN(end)) return;

		function step(now) {
			if (start === null) start = now;
			var done = Math.min((now - start) / length, 1);

			// Slow down near the end so the final number lands gently.
			var eased = 1 - Math.pow(1 - done, 3);
			el.textContent = done < 1 ? Math.round(end * eased) + rest : full;
			if (done < 1) requestAnimationFrame(step);
		}

		requestAnimationFrame(step);
	}

	// Run once only, when about half of the strip is on screen.
	var watcher = new IntersectionObserver(function (entries) {
		if (!entries[0].isIntersecting) return;
		watcher.disconnect();
		strip.querySelectorAll('strong').forEach(countUp);
	}, { threshold: 0.5 });

	watcher.observe(strip);
})();
