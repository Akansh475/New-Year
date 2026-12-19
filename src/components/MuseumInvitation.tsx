import './MuseumInvitation.css';

interface MuseumInvitationProps {
  doorsOpening: boolean;
  onEnterMuseum: () => void;
}

export function MuseumInvitation({
  doorsOpening,
  onEnterMuseum,
}: MuseumInvitationProps) {
  return (
    <section
      className={`invitation-scene${doorsOpening ? ' invitation-scene--opening' : ''}`}
      aria-labelledby="invitation-title"
    >
      <div className="museum-camera">
        {/* Grand symmetrical architectural facade */}
        <div className="museum-facade" aria-hidden="true">
          <div className="museum-wall" />

          {/* Classical cornice & frieze */}
          <div className="museum-entablature">
            <div className="museum-entablature__frieze-rule" />
            <div className="museum-entablature__dentils" />
            <div className="museum-entablature__cornice" />
          </div>

          <div className="museum-architecture">
            {/* Outer left column */}
            <div className="museum-column museum-column--outer-left">
              <div className="museum-column__capital" />
              <div className="museum-column__shaft" />
              <div className="museum-column__base" />
            </div>

            {/* Inner left column */}
            <div className="museum-column museum-column--inner-left">
              <div className="museum-column__capital" />
              <div className="museum-column__shaft" />
              <div className="museum-column__base" />
            </div>

            {/* Central arched portal & double doors */}
            <div className="museum-portal">
              <div className="portal-keystone" />
              <div className="portal-arch-frame">
                <div className="portal-opening">
                  {/* Soft light emanating from inside the museum */}
                  <div className="portal-sanctuary" />

                  {/* Semi-circular silver fanlight */}
                  <div className="portal-fanlight">
                    <svg
                      className="portal-fanlight__svg"
                      viewBox="0 0 400 180"
                      preserveAspectRatio="none"
                      fill="none"
                    >
                      <path
                        d="M20 180 A180 155 0 0 1 380 180"
                        stroke="rgba(227, 234, 244, 0.42)"
                        strokeWidth="2"
                      />
                      <path
                        d="M110 180 A90 78 0 0 1 290 180"
                        stroke="rgba(227, 234, 244, 0.36)"
                        strokeWidth="1.6"
                      />
                      <line x1="200" y1="180" x2="200" y2="12" stroke="rgba(227, 234, 244, 0.32)" strokeWidth="1.5" />
                      <line x1="200" y1="180" x2="108" y2="36" stroke="rgba(227, 234, 244, 0.28)" strokeWidth="1.3" />
                      <line x1="200" y1="180" x2="292" y2="36" stroke="rgba(227, 234, 244, 0.28)" strokeWidth="1.3" />
                      <line x1="200" y1="180" x2="48" y2="96" stroke="rgba(227, 234, 244, 0.24)" strokeWidth="1.2" />
                      <line x1="200" y1="180" x2="352" y2="96" stroke="rgba(227, 234, 244, 0.24)" strokeWidth="1.2" />
                      <circle cx="200" cy="180" r="24" stroke="rgba(244, 246, 250, 0.48)" strokeWidth="1.6" fill="rgba(235, 241, 250, 0.14)" />
                    </svg>
                  </div>

                  {/* Double monumental doors */}
                  <div className="portal-doors">
                    <div className="portal-seam-glow" />

                    <div className="museum-door museum-door--left">
                      <div className="door-panel door-panel--top" />
                      <div className="door-panel door-panel--bottom" />
                      <div className="door-handle">
                        <span className="door-handle__plate" />
                        <span className="door-handle__ring" />
                      </div>
                    </div>

                    <div className="museum-door museum-door--right">
                      <div className="door-panel door-panel--top" />
                      <div className="door-panel door-panel--bottom" />
                      <div className="door-handle">
                        <span className="door-handle__plate" />
                        <span className="door-handle__ring" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Inner right column */}
            <div className="museum-column museum-column--inner-right">
              <div className="museum-column__capital" />
              <div className="museum-column__shaft" />
              <div className="museum-column__base" />
            </div>

            {/* Outer right column */}
            <div className="museum-column museum-column--outer-right">
              <div className="museum-column__capital" />
              <div className="museum-column__shaft" />
              <div className="museum-column__base" />
            </div>
          </div>

          {/* Reflective marble threshold floor */}
          <div className="museum-floor">
            <div className="museum-floor__step" />
            <div className="museum-floor__reflection" />
          </div>
        </div>

        <div className="invitation-scrim" aria-hidden="true" />

        {/* Invitation inscription */}
        <div className="invitation-content">
          <p className="invitation-eyebrow">You Are Invited</p>

          <h1 id="invitation-title" className="invitation-title">
            The Museum of Everything You Love
          </h1>

          <p className="invitation-subtitle">
            An exclusive collection, created for one very special visitor.
          </p>

          <button
            type="button"
            className="invitation-cta"
            onClick={onEnterMuseum}
            disabled={doorsOpening}
          >
            <span>Enter the Museum</span>
            <span className="invitation-cta__arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
