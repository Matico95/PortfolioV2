import { useEffect, useRef, useState } from "react";

/**
 * Reemplazo local de `react-progressbar-on-scroll`, que quedó sin mantenimiento
 * y no soporta React 19. Muestra el avance de lectura de la página.
 */
export default function ScrollProgressBar({ color = "#1ce", height = 4, direction = "right", position = "top" }) {
	const [progress, setProgress] = useState(0);
	const ticking = useRef(false);

	useEffect(() => {
		function updateProgress() {
			if (ticking.current) return;
			ticking.current = true;

			window.requestAnimationFrame(() => {
				const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
				setProgress(scrollableHeight > 0 ? Math.min(100, Math.round((window.scrollY / scrollableHeight) * 100)) : 0);
				ticking.current = false;
			});
		}

		updateProgress();
		window.addEventListener("scroll", updateProgress, { passive: true });
		window.addEventListener("resize", updateProgress);

		return () => {
			window.removeEventListener("scroll", updateProgress);
			window.removeEventListener("resize", updateProgress);
		};
	}, []);

	return (
		<div
			aria-hidden="true"
			style={{
				position: "fixed",
				left: 0,
				right: 0,
				height,
				zIndex: 999,
				top: position === "top" ? 0 : "unset",
				bottom: position === "bottom" ? 0 : "unset",
				background: `linear-gradient(to ${direction}, ${color} ${progress}%, transparent 0)`,
				pointerEvents: "none",
			}}
		/>
	);
}
