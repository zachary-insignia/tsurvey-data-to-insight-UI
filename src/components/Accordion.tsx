import { type ReactNode } from 'react';
import './Accordion.css';

interface AccordionProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children?: ReactNode;
}

export default function Accordion({ title, isOpen, onToggle, children }: AccordionProps) {
  return (
    <div className={`accordion ${isOpen ? 'accordion--open' : ''}`}>
      <button className="accordion__header" onClick={onToggle}>
        <span className="accordion__title">{title}</span>
        <svg
          className={`accordion__chevron ${isOpen ? 'accordion__chevron--open' : ''}`}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {isOpen && (
        <div className="accordion__content">
          {children}
        </div>
      )}
    </div>
  );
}
