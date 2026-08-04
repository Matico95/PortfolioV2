import styled, { useTheme } from "styled-components";
import Lottie from "lottie-react";

//Lotties
import AnimationYellowBackground from "@/public/lotties/landing-page-yellow.json";
import AnimationLightBackground from "@/public/lotties/landing-page-light.json";

//Caso necessário alterar as cores da animação
// https://editor.lottiefiles.com/?fileUrl=https://assets9.lottiefiles.com/packages/lf20_p1qiuawe.json&origin=web&hash=NzI4NTYtc29mdHdhcmUtZGV2ZWxvcG1lbnQ=&src=https://lottiefiles.com/upload-file/editor
// https://editor.lottiefiles.com/?fileUrl=https://assets8.lottiefiles.com/packages/lf20_EdAmna.json&origin=web&hash=OTI2MS1zY3JvbGwtZG93bg==&src=https://lottiefiles.com/upload-file/editor

const ContainerLottie = styled.div`
	width: 800px;
	height: 800px;
	transition: all 0.3s ease;
	// background-image: url("/img/bg_circle.png");
	// background: ${(props) => props.theme.colors.imageBlur};
	// background: transparent ${(props) => props.theme.colors.imageBlur} no-repeat center;
	// background-size: contain; /*Resize the background image to cover the entire container */

	@media (max-width: 1400px) {
		width: 600px;
		height: 600px;
	}

	@media (max-width: 1200px) {
		width: 500px;
		height: 500px;
	}

	@media (max-width: 900px) {
		width: 400px;
		height: 400px;
	}

	@media (max-width: 425px) {
		width: 300px;
		height: 300px;
	}
`;

const AnimationsToShow = {
	dark: AnimationYellowBackground,
	light: AnimationLightBackground,
};

export default function LogoReact() {
	const theme = useTheme();

	return (
		<ContainerLottie>
			<Lottie
				animationData={AnimationsToShow[theme.name]}
				loop
				autoplay
				rendererSettings={{ preserveAspectRatio: "xMidYMid slice" }}
				style={{ width: "100%", height: "100%" }}
			/>
		</ContainerLottie>
	);
}
