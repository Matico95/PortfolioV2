import styled, { css, keyframes } from "styled-components";

import useInViewport from "@/helpers/useInViewport";

/**
 * Reemplazo local de `react-reveal/Fade`, que quedó sin mantenimiento y declara
 * React 16 como versión máxima soportada.
 */

const DISTANCE = "20px";

const fadeFrom = (x, y) => keyframes`
	from {
		opacity: 0;
		transform: translate3d(${x}, ${y}, 0);
	}

	to {
		opacity: 1;
		transform: none;
	}
`;

const animations = {
	top: fadeFrom("0", `-${DISTANCE}`),
	bottom: fadeFrom("0", DISTANCE),
	left: fadeFrom(`-${DISTANCE}`, "0"),
	right: fadeFrom(DISTANCE, "0"),
	none: fadeFrom("0", "0"),
};

const FadeWrapper = styled.div`
	opacity: 0;

	${(props) =>
		props.$visible &&
		css`
			animation-name: ${animations[props.$direction]};
			animation-duration: ${props.$duration}ms;
			animation-fill-mode: both;
		`}
`;

export default function Fade({ children, top, bottom, left, right, delay = 0, duration = 1000, className }) {
	const [elementRef, inViewport] = useInViewport({ delay, once: true });

	const direction = (top && "top") || (bottom && "bottom") || (left && "left") || (right && "right") || "none";

	return (
		<FadeWrapper ref={elementRef} className={className} $visible={inViewport} $direction={direction} $duration={duration}>
			{children}
		</FadeWrapper>
	);
}
