import React from "react";
import SectionLayout from "../SectionLayout";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";

const dissertations = [
  { id: 1, title: 'Online Course Registrartion', session: '2020-21' },
  { id: 2, title: 'Car Skowroom Management System', session: '2021-22' },
  { id: 3, title: 'Service Provider Web Application', session: '2021-22' },
  { id: 4, title: 'Smart Examination Portal', session: '2021-22' },
  { id: 5, title: 'Online Voting System', session: '2023-24' },
  { id: 6, title: 'Retail Store Management System', session: '2023-24' },
  { id: 7, title: 'Library Management System', session: '2019-20' },
  { id: 8, title: 'The Query project', session: '2019-21' },
  { id: 9, title: 'Trending News Website', session: '2024-25' },
  { id: 10, title: 'E-Learning Platform', session: '2024-25' },
  { id: 11, title: 'Demo Online Examination System', session: '2024-25' },
  { id: 12, title: 'AI Chatbox', session: '2025-26' },
  { id: 13, title: 'AI Agent', session: '2025-26' },
  { id: 14, title: 'Centralized AI Node System', session: '2025-26' },
  { id: 15, title: 'College Marketing Campaign', session: '2025-26' },
  { id: 16, title: 'AI Personal Assistant', session: '2025-26' }
];

export default function ProjectsSection() {
  return (
    <SectionLayout id="projects" backgroundVariant="dotted">
      <h2 className="section-title">Dissertations<br/><span>Supervised Projects</span></h2>
      <p style={{ textAlign: 'center', marginBottom: '3rem', opacity: 0.8 }}>
        A selection of academic and software projects supervised during various academic sessions.
      </p>

      <div className="content-grid">
        {dissertations.map((proj) => (
          <CardSpotlight key={proj.id} radius={180} className="p-6 h-full flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="card-title text-lg font-semibold">{proj.title}</h3>
            </div>
            <div className="card-meta mt-4 opacity-70 text-sm relative z-10">
              <span>🗓 Session: {proj.session}</span>
            </div>
          </CardSpotlight>
        ))}
      </div>
    </SectionLayout>
  );
}
