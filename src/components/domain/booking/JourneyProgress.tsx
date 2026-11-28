"use client";

export interface JourneyProgressProps {
  ariaLabel: string;
  currentStep: number;
  labels: [string, string];
}

/**
 * A small, non-interactive progress indicator for the two-stage request flow.
 * The active step is announced with aria-current; completed steps remain
 * visually distinct without implying that the request has been submitted.
 */
export function JourneyProgress({ ariaLabel, currentStep, labels }: JourneyProgressProps) {
  return (
    <nav className="booking-journey-progress" aria-label={ariaLabel}>
      <ol className="contents">
        {labels.map((label, index) => {
          const state = index < currentStep ? "complete" : index === currentStep ? "current" : "upcoming";
          return (
            <li
              className="booking-journey-step"
              data-state={state}
              aria-current={index === currentStep ? "step" : undefined}
              key={label}
            >
              <span className="booking-journey-step-number" aria-hidden="true">
                {index < currentStep ? "✓" : String(index + 1).padStart(2, "0")}
              </span>
              <span className="booking-journey-step-label">{label}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
