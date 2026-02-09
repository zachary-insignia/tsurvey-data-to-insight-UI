import { useState } from 'react';
import Header from './components/Header';
import PitchDeckBanner, { type BannerState } from './components/PitchDeckBanner';
import Accordion from './components/Accordion';
import DemographicInsight from './components/DemographicInsight';
import PitchDeckModal from './components/PitchDeckModal';
import './App.css';

const SURVEY_TITLE = 'Preferensi dan Perilaku Penggemar Musik dalam Menghadiri Konser 2025 Survey Insights & Summary';

function App() {
  const [bannerState, setBannerState] = useState<BannerState>('generate');
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleGenerate = () => {
    setBannerState('loading');
    setTimeout(() => {
      setBannerState('ready');
    }, 3000);
  };

  const handleViewDeck = () => {
    setShowModal(true);
  };

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const accordionSections = [
    { key: 'demographic', title: 'Demographic & Behavavior Insight', hasContent: true },
    { key: 'thematic', title: 'Thematic  Insight', hasContent: false },
    { key: 'conclusions', title: 'Conclusions', hasContent: false },
    { key: 'methodology', title: 'Methodology & Technical Notes', hasContent: false },
  ];

  return (
    <div className="app">
      <Header onClose={() => {}} />

      <PitchDeckBanner
        state={bannerState}
        onGenerate={handleGenerate}
        onViewDeck={handleViewDeck}
      />

      <main className="content">
        <div className="survey-card">
          <div className="survey-meta">
            <span>Survey Created on : <strong>20 Jan 26</strong></span>
            <span className="survey-meta__divider">|</span>
            <span>Total Question : <strong>13</strong></span>
            <span className="survey-meta__divider">|</span>
            <span>Total Respondent: <strong>13</strong></span>
          </div>

          <h2 className="survey-title">{SURVEY_TITLE}</h2>

          <div className="accordion-list">
            {accordionSections.map((section) => (
              <Accordion
                key={section.key}
                title={section.title}
                isOpen={openAccordion === section.key}
                onToggle={() => toggleAccordion(section.key)}
              >
                {section.hasContent ? (
                  <DemographicInsight />
                ) : (
                  <div className="accordion-placeholder">
                    <p>Content for {section.title} will appear here once generated.</p>
                  </div>
                )}
              </Accordion>
            ))}
          </div>
        </div>
      </main>

      {showModal && (
        <PitchDeckModal
          totalSlides={13}
          surveyTitle={SURVEY_TITLE}
          onClose={() => setShowModal(false)}
          onDownload={() => {}}
        />
      )}
    </div>
  );
}

export default App;
