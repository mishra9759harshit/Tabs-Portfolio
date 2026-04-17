import React from "react";
import SectionLayout from "../SectionLayout";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";

const papers = [
  { id: 1, title: 'Edge Intelligence: The Next Frontier in AI', journal: 'International Journal of Research and Analytical Reviews (IJRAR)', year: 2025, role: 'FIRST AUTHOR' },
  { id: 2, title: 'An Efficient Energy Aware Routing Scheme Using Artificial Bee Colony Algorithm in WSN', journal: 'International Journal of Advanced Networking and Applications (IJANA)', year: 2017, role: 'SECOND AUTHOR' },
  { id: 3, title: 'Energy Efficient Load Balancing Scheme for WSN in Smart City', journal: 'International Journal on Recent and Innovation Trends in Computing and Communication', year: 2018, role: 'FIRST AUTHOR' },
  { id: 4, title: 'An EEMD Scheme for Wireless Sensor Networks based on Artificial Bee Colony and Glowworm Swarm Optimization', journal: 'International Journal of Advanced Networking and Applications (IJANA)', year: 2021, role: 'SECOND AUTHOR' },
  { id: 5, title: 'Fuzzy-Based Load Balancing and Energy-Efficient Scheme for Wireless Sensor Networks', journal: 'Mathematical Statistician and Engineering Applications', year: 2022, role: 'FIRST AUTHOR' },
  { id: 6, title: 'A QoS aware load balancing scheme using ABC optimization algorithm', journal: 'Materials Today: Proceedings', year: 2021, role: 'FIRST AUTHOR' },
  { id: 7, title: 'Energy-Efficient Mechanism to Enhance QOS Parameters for WSN', journal: 'International Journal of Advanced Trends in Computer Science and Engineering', year: 2020, role: 'SECOND AUTHOR' },
  { id: 8, title: 'Performance Enhancement Using Dual Cluster Heads in Wireless Sensor Networks', journal: 'Smart Trends in Computing and Communications (Springer)', year: 2024, role: 'FIRST AUTHOR' },
  { id: 9, title: 'Edge Intelligece: AI at the Network Edge', journal: 'International Journal of Research and Analytical Reviews', year: 2025, role: 'FIRST AUTHOR' },
  { id: 10, title: 'Role of Artificial Intelligence in Cyber security', journal: 'Bizcraft: Journal of Faculty of Management Science', year: 2026, role: 'SECOND AUTHOR' },
];

const conferences = [
  { id: 1, title: 'A Survey of QoS Provisioning in WSN through Clustering and Routing Schemes', conf: 'IoT-SIU 2017' },
  { id: 2, title: 'Performance Evaluation of Routing Protocols in Wireless Sensor Networks', conf: 'IoT-SIU 2018' },
  { id: 3, title: 'A Review on Clustering Algorithms based on Fuzzy-C-Means in Wireless Sensor Networks', conf: 'EICBI' },
  { id: 4, title: 'Performance Enhancement in WSN through Fuzzy C-Means based Hybrid Clustering', conf: 'ASCIS 2022' },
  { id: 5, title: 'Fuzzy based Hybrid Clustering using Dual Cluster Heads (FHCDCH) for Wireless Sensor Networks', conf: 'ICAICCIT 2023' },
  { id: 6, title: 'Ram Rajya to AI Rajya-Ethical Innovation to Sustainable Governance', conf: 'EICBI 5th Int. Conf.' },
  { id: 7, title: 'Role of Artificial Intelligence in Cyber Security', conf: 'EICBI 5th Int. Conf.' },
];

export default function WritingSection() {
  return (
    <SectionLayout id="writing" backgroundVariant="dotted">
      <h2 className="section-title">Publications<br/><span>Research & Conferences</span></h2>
      <p style={{ textAlign: 'center', marginBottom: '3rem', opacity: 0.8 }}>
        Peer-reviewed research journals and international conference proceedings.
      </p>

      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        <div>
          <h3 style={{ fontSize: '1.8rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Journal Publications</h3>
          <div className="content-grid" style={{ margin: 0 }}>
            {papers.map((paper) => (
              <CardSpotlight key={paper.id} radius={180} className="p-6 relative overflow-hidden">
                <div className="relative z-10">
                  <h4 className="card-title text-lg font-semibold mb-2">{paper.title}</h4>
                  <div className="text-sm opacity-80 mb-4 italic">
                    {paper.journal}
                  </div>
                  <div className="card-meta flex items-center gap-2 text-sm">
                    <span className="font-bold text-indigo-400">{paper.role}</span>
                    <span>•</span>
                    <span>{paper.year}</span>
                  </div>
                </div>
              </CardSpotlight>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1.8rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Conference Papers</h3>
          <div className="content-grid" style={{ margin: 0 }}>
            {conferences.map((conf) => (
              <CardSpotlight key={conf.id} radius={150} className="p-6 h-full flex flex-col justify-between relative overflow-hidden">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <h4 className="card-title text-base font-medium">{conf.title}</h4>
                  <div className="card-meta mt-4 text-sm opacity-70">
                    <span>🎙️ {conf.conf}</span>
                  </div>
                </div>
              </CardSpotlight>
            ))}
          </div>
        </div>

      </div>
    </SectionLayout>
  );
}
