import { useState } from 'react';
import './PitchDeckModal.css';

interface PitchDeckModalProps {
  totalSlides: number;
  surveyTitle: string;
  onClose: () => void;
  onDownload: () => void;
}

const slideContents = [
  { heading: 'Halo, Saya', highlight: 'Andi', subtitle: 'STRATEGIST | ANALYST | VISIONARY' },
  { heading: 'Survey', highlight: 'Overview', subtitle: 'Methodology & Key Metrics' },
  { heading: 'Demographic', highlight: 'Profile', subtitle: 'Respondent Analysis' },
  { heading: 'Key', highlight: 'Findings', subtitle: 'Data-Driven Insights' },
  { heading: 'Behavioral', highlight: 'Patterns', subtitle: 'Concert Attendance Analysis' },
  { heading: 'Genre', highlight: 'Preferences', subtitle: 'Music Taste Distribution' },
  { heading: 'Spending', highlight: 'Analysis', subtitle: 'Budget & Purchase Behavior' },
  { heading: 'Thematic', highlight: 'Insights', subtitle: 'Cross-cutting Themes' },
  { heading: 'Marketing', highlight: 'Strategy', subtitle: 'Recommended Approaches' },
  { heading: 'Target', highlight: 'Segments', subtitle: 'Audience Segmentation' },
  { heading: 'Digital', highlight: 'Presence', subtitle: 'Online Engagement Metrics' },
  { heading: 'Conclusions &', highlight: 'Recommendations', subtitle: 'Strategic Next Steps' },
  { heading: 'Thank', highlight: 'You', subtitle: 'Questions & Discussion' },
];

export default function PitchDeckModal({ totalSlides, surveyTitle, onClose, onDownload }: PitchDeckModalProps) {
  const [currentSlide, setCurrentSlide] = useState(1);

  const goToPrev = () => {
    setCurrentSlide((prev) => Math.max(1, prev - 1));
  };

  const goToNext = () => {
    setCurrentSlide((prev) => Math.min(totalSlides, prev + 1));
  };

  const slide = slideContents[(currentSlide - 1) % slideContents.length];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <div className="modal__header-left">
            <h2 className="modal__title">Pitch Deck</h2>
            <p className="modal__subtitle">{surveyTitle}</p>
          </div>
          <div className="modal__header-right">
            <button className="modal__download-btn" onClick={onDownload}>
              Download
            </button>
            <button className="modal__close-btn" onClick={onClose} aria-label="Close modal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="modal__nav">
          <span className="modal__slide-counter">Slide {currentSlide} of {totalSlides}</span>
          <div className="modal__nav-buttons">
            <button
              className="modal__nav-btn"
              onClick={goToPrev}
              disabled={currentSlide === 1}
              aria-label="Previous slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              className="modal__nav-btn"
              onClick={goToNext}
              disabled={currentSlide === totalSlides}
              aria-label="Next slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 6 15 12 9 18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="modal__slide">
          <div className="slide">
            <div className="slide__accent-top" />
            <div className="slide__content">
              <h2 className="slide__heading">
                {slide.heading} <span className="slide__highlight">{slide.highlight}</span>
              </h2>
              <p className="slide__subtitle">{slide.subtitle}</p>
              <div className="slide__divider" />
            </div>
            <div className="slide__accent-bottom" />
          </div>
        </div>
      </div>
    </div>
  );
}
