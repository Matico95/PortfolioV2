import React, { useContext } from "react";
import styled from "styled-components";
import { useTheme } from "styled-components";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

//Contexto
import { SettingsContext } from "@/context/SettingsContext";

//ícones
import { LearningApp } from "@styled-icons/fluentui-system-filled/LearningApp";
import { Work } from "@styled-icons/material-rounded/Work";

const LearningAppIcon = styled(LearningApp)`
	color: ${(props) => props.theme.colors.backgroundSecondary};
	width: 40px;
	height: 40px;
`;

const WorkIcon = styled(Work)`
	color: ${(props) => props.theme.colors.backgroundSecondary};
	width: 40px;
	height: 40px;
`;

const TimelineContent = styled.div`
	display: flex;
	align-items: flex-start;
	justify-content: center;
	flex-direction: column;
`;

export const TitleContentTimeline = styled.h3`
	.vertical-timeline-element-title {
		color: ${(props) => props.theme.colors.branding};
	}
	@media (max-width: 1600px) {
		font-size: ${(props) => props.theme.fontSizes.xl};
	}

	@media (max-width: 1400px) {
		font-size: ${(props) => props.theme.fontSizes.lg};
	}

	@media (max-width: 1200px) {
		font-size: ${(props) => props.theme.fontSizes.md};
	}

	@media (max-width: 900px) {
		font-size: ${(props) => props.theme.fontSizes.sm};
	}
`;

const BoldText = styled.h4`
	color: ${(props) => props.theme.colors.contrastText};
	font-weight: 800;
	margin-top: 2px;
	margin-bottom: 2px;
	span {
		font-weight: 400;
	}
`;

export default function TimelinePortifolio(props) {
	const { language } = useContext(SettingsContext);
	const theme = useTheme();

	return (
		<VerticalTimeline lineColor={theme.colors.branding}>
			<VerticalTimelineElement
				className="vertical-timeline-element--work"
				contentStyle={{ color: "#000", borderBottom: `8px solid ${theme.colors.branding}`, boxShadow: "0px 0px 0px 0px #ccc" }}
				iconStyle={{ background: theme.colors.branding, color: "#fff", boxShadow: `0 0 0 0px ${theme.colors.branding}` }}
				icon={<WorkIcon />}>
				<TimelineContent>
					<h3 style={{ color: theme.colors.backgroundSecondary, backgroundColor: theme.colors.branding, padding: "0 6px 0 6px", borderRadius: "4px" }}>
						Feb. 2026 - {language.experiencePage.timeline.labelPresent}
					</h3>
					<BoldText>
						{language.experiencePage.timeline.labelCompany}: <span>Gobierno Autónomo Departamental de Santa Cruz</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelDep}: <span>Desarrollo</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelPosition}: <span>{language.experiencePage.timeline.job7}</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelFunc}: <span>
							<div>{language.experiencePage.timeline.job7_1}</div>
							<div>{language.experiencePage.timeline.job7_2}</div>
							<div>{language.experiencePage.timeline.job7_3}</div>
							<div>{language.experiencePage.timeline.job7_4}</div>
						</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>
			<VerticalTimelineElement
				className="vertical-timeline-element--work"
				contentStyle={{ color: "#000", borderBottom: `8px solid ${theme.colors.branding}`, boxShadow: "0px 0px 0px 0px #ccc" }}
				iconStyle={{ background: theme.colors.branding, color: "#fff", boxShadow: `0 0 0 0px ${theme.colors.branding}` }}
				icon={<WorkIcon />}>
				<TimelineContent>
					<h3 style={{ color: theme.colors.backgroundSecondary, backgroundColor: theme.colors.branding, padding: "0 6px 0 6px", borderRadius: "4px" }}>Ago. 2025 - Ene. 2026</h3>
					<BoldText>
						{language.experiencePage.timeline.labelCompany}: <span>Motoclick (Nexus Patio)</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelDep}: <span>Desarrollo</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelPosition}: <span>{language.experiencePage.timeline.job6}</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelFunc}: <span>
							<div>{language.experiencePage.timeline.job6_1}</div>
							<div>{language.experiencePage.timeline.job6_2}</div>
							<div>{language.experiencePage.timeline.job6_3}</div>
							<div>{language.experiencePage.timeline.job6_4}</div>
						</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>
			<VerticalTimelineElement
				className="vertical-timeline-element--work"
				contentStyle={{ color: "#000", borderBottom: `8px solid ${theme.colors.branding}`, boxShadow: "0px 0px 0px 0px #ccc" }}
				iconStyle={{ background: theme.colors.branding, color: "#fff", boxShadow: `0 0 0 0px ${theme.colors.branding}` }}
				icon={<WorkIcon />}>
				<TimelineContent>
					<h3 style={{ color: theme.colors.backgroundSecondary, backgroundColor: theme.colors.branding, padding: "0 6px 0 6px", borderRadius: "4px" }}>Ene. 2025 - Ago. 2025</h3>
					<BoldText>
						{language.experiencePage.timeline.labelCompany}: <span>OpenCities</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelDep}: <span>Desarrollo</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelPosition}: <span>{language.experiencePage.timeline.job5}</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelFunc}: <span>
							<div>{language.experiencePage.timeline.job5_1}</div>
							<div>{language.experiencePage.timeline.job5_2}</div>
							<div>{language.experiencePage.timeline.job5_3}</div>
							<div>{language.experiencePage.timeline.job5_4}</div>
						</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>

			<VerticalTimelineElement
				className="vertical-timeline-element--work"
				contentStyle={{ color: "#000", borderBottom: `8px solid ${theme.colors.branding}`, boxShadow: "0px 0px 0px 0px #ccc" }}
				iconStyle={{ background: theme.colors.branding, color: "#fff", boxShadow: `0 0 0 0px ${theme.colors.branding}` }}
				icon={<WorkIcon />}>
				<TimelineContent>
					<h3 style={{ color: theme.colors.backgroundSecondary, backgroundColor: theme.colors.branding, padding: "0 6px 0 6px", borderRadius: "4px" }}>Ago. 2023 - Ene. 2025</h3>
					<BoldText>
						{language.experiencePage.timeline.labelCompany}: <span>GoBox</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelDep}: <span>Desarrollo</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelPosition}: <span>{language.experiencePage.timeline.job4}</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelFunc}: <span>
							<div>{language.experiencePage.timeline.job4_1}</div>
							<div>{language.experiencePage.timeline.job4_2}</div>
							<div>{language.experiencePage.timeline.job4_3}</div>
							<div>{language.experiencePage.timeline.job4_4}</div>
						</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>

			<VerticalTimelineElement
				className="vertical-timeline-element--work"
				contentStyle={{ color: "#000", borderBottom: `8px solid ${theme.colors.branding}`, boxShadow: "0px 0px 0px 0px #ccc" }}
				iconStyle={{ background: theme.colors.branding, color: "#fff", boxShadow: `0 0 0 0px ${theme.colors.branding}` }}
				icon={<WorkIcon />}>
				<TimelineContent>
					<h3 style={{ color: theme.colors.backgroundSecondary, backgroundColor: theme.colors.branding, padding: "0 6px 0 6px", borderRadius: "4px" }}>2021 - 2022</h3>
					<BoldText>
						{language.experiencePage.timeline.labelPosition}: <span>{language.experiencePage.timeline.job3}</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelFunc}: <span>
							<div>{language.experiencePage.timeline.job3_1}</div>
							<div>{language.experiencePage.timeline.job3_2}</div>
							<div>{language.experiencePage.timeline.job3_3}</div>
							<div>{language.experiencePage.timeline.job3_4}</div>
						</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>

			<VerticalTimelineElement
				className="vertical-timeline-element--work"
				contentStyle={{ color: "#000", borderBottom: `8px solid ${theme.colors.branding}`, boxShadow: "0px 0px 0px 0px #ccc" }}
				iconStyle={{ background: theme.colors.branding, color: "#fff", boxShadow: `0 0 0 0px ${theme.colors.branding}` }}
				icon={<WorkIcon />}>
				<TimelineContent>
					<h3 style={{ color: theme.colors.backgroundSecondary, backgroundColor: theme.colors.branding, padding: "0 6px 0 6px", borderRadius: "4px" }}>Mar. 2019 - Oct. 2020</h3>
					<BoldText>
						{language.experiencePage.timeline.labelCompany}: <span>Desarrollamelo</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelDep}: <span>Desarrollo</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelPosition}: <span>{language.experiencePage.timeline.job2}</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelFunc}: <span>
							<div>{language.experiencePage.timeline.job2_1}</div>
							<div>{language.experiencePage.timeline.job2_2}</div>
							<div>{language.experiencePage.timeline.job2_3}</div>
							<div>{language.experiencePage.timeline.job2_4}</div>
						</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>

			<VerticalTimelineElement
				className="vertical-timeline-element--work"
				contentStyle={{ color: "#000", borderBottom: `8px solid ${theme.colors.branding}`, boxShadow: "0px 0px 0px 0px #ccc" }}
				iconStyle={{ background: theme.colors.branding, color: "#fff", boxShadow: `0 0 0 0px ${theme.colors.branding}` }}
				icon={<WorkIcon />}>
				<TimelineContent>
					<h3 style={{ color: theme.colors.backgroundSecondary, backgroundColor: theme.colors.branding, padding: "0 6px 0 6px", borderRadius: "4px" }}>2018</h3>
					<BoldText>
						{language.experiencePage.timeline.labelInstitution}: <span>UAGRM</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelDep}: <span>Dirección de Tecnología de la Información y Comunicación {"(DTIC)"}</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelPosition}: <span>{language.experiencePage.timeline.job1}</span>
					</BoldText>
					<BoldText>
						{language.experiencePage.timeline.labelFunc}: <span><div>{language.experiencePage.timeline.job1_1}</div>
					<div>{language.experiencePage.timeline.job1_2}</div><div>{language.experiencePage.timeline.job1_3}</div>
					</span>
					</BoldText>
				</TimelineContent>
			</VerticalTimelineElement>
			{/*<VerticalTimelineElement iconStyle={{ background: "rgb(16, 204, 82)", color: "#fff" }} icon={<LearningAppIcon />} /> */}
		</VerticalTimeline>
	);
}
