import { useEffect, useRef, useState } from "react";

/**
 * Observa un elemento y avisa cuando entra (o sale) del viewport.
 *
 * @param {object}  options
 * @param {number}  options.offset - Píxeles que el elemento debe entrar en pantalla antes de contar como visible.
 * @param {number}  options.delay  - Milisegundos de espera antes de reportar el cambio.
 * @param {boolean} options.once   - Si es true deja de observar después de la primera aparición.
 * @returns {[import("react").RefObject<HTMLElement>, boolean]} ref a asignar al elemento y su visibilidad.
 */
export default function useInViewport({ offset = 0, delay = 0, once = false } = {}) {
	const elementRef = useRef(null);
	const [inViewport, setInViewport] = useState(false);

	useEffect(() => {
		const element = elementRef.current;

		//Sin IntersectionObserver mostramos el contenido en vez de dejarlo invisible.
		if (!element || typeof IntersectionObserver === "undefined") {
			setInViewport(true);
			return undefined;
		}

		let timeoutId;

		const observer = new IntersectionObserver(
			([entry]) => {
				window.clearTimeout(timeoutId);
				timeoutId = window.setTimeout(() => {
					setInViewport(entry.isIntersecting);
					if (entry.isIntersecting && once) observer.disconnect();
				}, delay);
			},
			{ rootMargin: `-${offset}px 0px -${offset}px 0px` }
		);

		observer.observe(element);

		return () => {
			window.clearTimeout(timeoutId);
			observer.disconnect();
		};
	}, [delay, offset, once]);

	return [elementRef, inViewport];
}
