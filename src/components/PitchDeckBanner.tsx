import './PitchDeckBanner.css';

export type BannerState = 'generate' | 'loading' | 'ready';

interface PitchDeckBannerProps {
  state: BannerState;
  onGenerate: () => void;
  onViewDeck: () => void;
}

function AiIcon() {
  return (
    <div className="banner__ai-icon">
      <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" fill="#c41e56" />
        <text x="24" y="28" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="sans-serif">AI</text>
        <path d="M12 18 Q24 8 36 18" stroke="white" strokeWidth="2" fill="none" opacity="0.5"/>
        <path d="M12 30 Q24 40 36 30" stroke="white" strokeWidth="2" fill="none" opacity="0.5"/>
      </svg>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="banner__loading-icon">
      <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" fill="#c41e56" />
        <g className="spinner-dots">
          <circle cx="16" cy="24" r="2.5" fill="white" opacity="0.4">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="1.2s" repeatCount="indefinite" begin="0s"/>
          </circle>
          <circle cx="24" cy="24" r="2.5" fill="white" opacity="0.4">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="1.2s" repeatCount="indefinite" begin="0.2s"/>
          </circle>
          <circle cx="32" cy="24" r="2.5" fill="white" opacity="0.4">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="1.2s" repeatCount="indefinite" begin="0.4s"/>
          </circle>
        </g>
      </svg>
    </div>
  );
}

export default function PitchDeckBanner({ state, onGenerate, onViewDeck }: PitchDeckBannerProps) {
  return (
    <div className={`banner banner--${state}`}>
      <div className="banner__left">
        {state === 'loading' ? <LoadingSpinner /> : <AiIcon />}
        <div className="banner__text">
          {state === 'generate' && (
            <>
              <span className="banner__title">Generate Pitch Deck</span>
              <span className="banner__subtitle">You can generate a PPT deck once the insights are ready. (only 1x Attempt)</span>
            </>
          )}
          {state === 'loading' && (
            <span className="banner__title">Please Wait Generate Insight ....</span>
          )}
          {state === 'ready' && (
            <>
              <span className="banner__title">
                <span className="banner__check">&#9989;</span> Pitch Deck Ready
              </span>
              <span className="banner__subtitle">View Professional presentation slides with charts and visualizations with content based on insight</span>
            </>
          )}
        </div>
      </div>
      <div className="banner__right">
        {state === 'generate' && (
          <button className="banner__btn banner__btn--generate" onClick={onGenerate}>
            Generate
          </button>
        )}
        {state === 'ready' && (
          <button className="banner__btn banner__btn--view" onClick={onViewDeck}>
            View Deck
          </button>
        )}
      </div>
    </div>
  );
}
