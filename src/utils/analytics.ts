interface GoatCounterApi {
	count?: (vars: { path: string; title?: string; event: boolean }) => void;
}

/**
 * Envía un evento anónimo y sin cookies a GoatCounter.
 * Es un no-op seguro si GoatCounter no está cargado (offline o bloqueado).
 */
export function trackEvent(path: string, title?: string): void {
	if (typeof window === 'undefined') return;
	const gc = (window as Window & { goatcounter?: GoatCounterApi }).goatcounter;
	if (typeof gc?.count === 'function') {
		gc.count({
			path,
			title: title ?? path,
			event: true,
		});
	}
}
