import useInViewport from "@/helpers/useInViewport";

/**
 * Reemplazo local de `react-animate-on-scroll`, que quedó sin mantenimiento y no
 * soporta React 19. Mantiene la API que usa el proyecto y sigue apoyándose en
 * animate.css, que se importa en `pages/_app.jsx`.
 *
 * `animateIn` recibe el nombre corto de la animación ("fadeIn"); aquí se le
 * antepone el prefijo `animate__` que exige animate.css v4.
 */
export default function ScrollAnimation({ children, animateIn = "fadeIn", animateOnce = false, delay = 0, duration = 1, offset = 150, className, style }) {
	const [elementRef, inViewport] = useInViewport({ offset, delay, once: animateOnce });

	return (
		<div
			ref={elementRef}
			className={[className, inViewport && `animate__animated animate__${animateIn}`].filter(Boolean).join(" ")}
			style={{ animationDuration: `${duration}s`, opacity: inViewport ? 1 : 0, ...style }}>
			{children}
		</div>
	);
}
