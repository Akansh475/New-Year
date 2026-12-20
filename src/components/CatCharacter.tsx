import { useEffect, useId, useRef, useState } from 'react';
import './CatCharacter.css';

interface CatCharacterProps {
  activated: boolean;
  onActivate: () => void;
  disabled?: boolean;
  label?: string;
  describedBy?: string;
}

export function CatCharacter({
  activated,
  onActivate,
  disabled = false,
  label = 'Tap the little cat to begin',
  describedBy,
}: CatCharacterProps) {
  const uid = useId();
  const [isBlinking, setIsBlinking] = useState(false);
  const [isPetting, setIsPetting] = useState(false);
  const petTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(petTimerRef.current);
  }, []);

  // Natural organic eye blinking on randomized intervals
  useEffect(() => {
    let blinkTimeout: number | undefined;
    let reopenTimeout: number | undefined;

    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 3600;
      blinkTimeout = window.setTimeout(() => {
        setIsBlinking(true);
        const blinkDuration = 140 + Math.random() * 55;
        reopenTimeout = window.setTimeout(() => {
          setIsBlinking(false);
          // Occasional soft double-blink
          if (Math.random() < 0.24) {
            blinkTimeout = window.setTimeout(() => {
              setIsBlinking(true);
              reopenTimeout = window.setTimeout(() => {
                setIsBlinking(false);
                scheduleBlink();
              }, 130);
            }, 120);
          } else {
            scheduleBlink();
          }
        }, blinkDuration);
      }, delay);
    };

    scheduleBlink();
    return () => {
      window.clearTimeout(blinkTimeout);
      window.clearTimeout(reopenTimeout);
    };
  }, []);

  const handlePointerEnter = () => {
    if (!activated && !disabled) {
      window.clearTimeout(petTimerRef.current);
      setIsPetting(true);
      petTimerRef.current = window.setTimeout(() => setIsPetting(false), 480);
    }
  };

  const coatGradId = `${uid}-coat`;
  const headGradId = `${uid}-head`;
  const earInnerId = `${uid}-ear-inner`;
  const chestGradId = `${uid}-chest`;
  const tailGradId = `${uid}-tail`;
  const eyeGradId = `${uid}-eye`;
  const rimGradId = `${uid}-rim`;
  const charmGradId = `${uid}-charm`;

  return (
    <div
      className={`cat-stage${activated ? ' cat-stage--activated' : ''}${
        isPetting ? ' cat-stage--petting' : ''
      }`}
    >
      <div className="cat-ripple" aria-hidden="true" />

      <div className="cat-sparkles" aria-hidden="true">
        <svg className="cat-sparkle cat-sparkle--1" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
        </svg>
        <svg className="cat-sparkle cat-sparkle--2" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
        </svg>
        <svg className="cat-sparkle cat-sparkle--3" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
        </svg>
        <svg className="cat-sparkle cat-sparkle--4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
        </svg>
      </div>

      <button
        type="button"
        className="cat-button"
        onClick={onActivate}
        onPointerEnter={handlePointerEnter}
        disabled={disabled}
        aria-label={label}
        aria-describedby={describedBy}
      >
        <span className="cat-halo" aria-hidden="true" />
        <span className="cat-shadow" aria-hidden="true" />

        <svg
          className="cat-svg"
          viewBox="0 0 240 230"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            {/* Sculpted porcelain-silver moonlight coat */}
            <radialGradient id={coatGradId} cx="46%" cy="22%" r="76%">
              <stop offset="0%" stopColor="#EFF3F9" />
              <stop offset="42%" stopColor="#C8D2E0" />
              <stop offset="82%" stopColor="#7F91AA" />
              <stop offset="100%" stopColor="#566882" />
            </radialGradient>

            <radialGradient id={headGradId} cx="48%" cy="24%" r="74%">
              <stop offset="0%" stopColor="#F5F7FB" />
              <stop offset="46%" stopColor="#CFD8E5" />
              <stop offset="86%" stopColor="#8597B0" />
              <stop offset="100%" stopColor="#60728B" />
            </radialGradient>

            <linearGradient id={earInnerId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DFC6D0" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#B8A4B3" stopOpacity="0.58" />
            </linearGradient>

            <radialGradient id={chestGradId} cx="50%" cy="25%" r="70%">
              <stop offset="0%" stopColor="#FAFBFD" />
              <stop offset="68%" stopColor="#E1E7F0" />
              <stop offset="100%" stopColor="#B5C1D2" />
            </radialGradient>

            <linearGradient id={tailGradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D7DFE9" />
              <stop offset="55%" stopColor="#8FA0B8" />
              <stop offset="100%" stopColor="#5F718B" />
            </linearGradient>

            <radialGradient id={eyeGradId} cx="50%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#1B355B" />
              <stop offset="58%" stopColor="#0E2039" />
              <stop offset="100%" stopColor="#06101F" />
            </radialGradient>

            <linearGradient id={rimGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#DCE5F2" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#DCE5F2" stopOpacity="0" />
            </linearGradient>

            <linearGradient id={charmGradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#D2DCE8" />
              <stop offset="100%" stopColor="#8A9BB2" />
            </linearGradient>
          </defs>

          {/* Softly curled tail behind right flank */}
          <g className="cat-tail">
            <path
              d="M148 176C174 176 196 158 193 132C191 116 177 109 167 115C160 119 160 128 166 132C171 135 176 133 176 141C176 152 164 162 146 164"
              stroke={`url(#${tailGradId})`}
              strokeWidth="17"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M167 115C177 109 191 116 193 132"
              stroke="#F4F6FA"
              strokeOpacity="0.38"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Breathing torso + head */}
          <g className="cat-body-group">
            {/* Sitting body silhouette */}
            <path
              d="M84 134C71 148 65 168 69 183C72 194 86 199 120 199C154 199 168 194 171 183C175 168 169 148 156 134C147 125 134 122 120 122C106 122 93 125 84 134Z"
              fill={`url(#${coatGradId})`}
            />

            {/* Soft plush chest ruff */}
            <path
              d="M101 128C105 142 103 160 110 168C115 173 125 173 130 168C137 160 135 142 139 128C133 126 107 126 101 128Z"
              fill={`url(#${chestGradId})`}
              opacity="0.9"
            />

            {/* Delicate midnight collar ribbon */}
            <path
              d="M95 131C106 138 134 138 145 131"
              stroke="#122746"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d="M96 130C106 136 134 136 144 130"
              stroke="#C5CEDA"
              strokeOpacity="0.45"
              strokeWidth="1"
              strokeLinecap="round"
            />

            {/* Tiny brushed-silver star charm */}
            <circle cx="120" cy="138" r="2.2" fill="#9AAABC" />
            <path
              d="M120 138.5L121.8 143.2L126.5 145L121.8 146.8L120 151.5L118.2 146.8L113.5 145L118.2 143.2Z"
              fill={`url(#${charmGradId})`}
            />

            {/* Subtle thigh curves */}
            <path
              d="M72 174C75 162 85 156 93 160"
              stroke="#5A6C86"
              strokeOpacity="0.28"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M168 174C165 162 155 156 147 160"
              stroke="#5A6C86"
              strokeOpacity="0.28"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Front legs & tucked paws */}
            <path
              d="M101 163C99 175 97 187 98 193"
              stroke="#97A7BD"
              strokeOpacity="0.34"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M139 163C141 175 143 187 142 193"
              stroke="#97A7BD"
              strokeOpacity="0.34"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Left paw */}
            <ellipse cx="104" cy="194.5" rx="13.5" ry="7.8" fill="#E8EDF5" />
            <path
              d="M99 197.5C99.5 194.5 100.5 193 100.5 193M106 198.2C106 195 106.4 193.2 106.4 193.2"
              stroke="#7A8CA5"
              strokeOpacity="0.52"
              strokeWidth="1.15"
              strokeLinecap="round"
            />

            {/* Right paw */}
            <ellipse cx="136" cy="194.5" rx="13.5" ry="7.8" fill="#DCE3EE" />
            <path
              d="M134 198.2C134 195 133.6 193.2 133.6 193.2M141 197.5C140.5 194.5 139.5 193 139.5 193"
              stroke="#6F819B"
              strokeOpacity="0.52"
              strokeWidth="1.15"
              strokeLinecap="round"
            />

            {/* Left ear */}
            <g className="cat-ear-left">
              <path
                d="M78 88L73 46C72.6 42.5 76.2 40.3 79.1 42.2L108 61.5Z"
                fill={`url(#${headGradId})`}
              />
              <path
                d="M81.5 82L78.4 51.5L101 66.5Z"
                fill={`url(#${earInnerId})`}
              />
              <path
                d="M74.5 47.5L78.5 83"
                stroke="#FFFFFF"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>

            {/* Right ear */}
            <g className="cat-ear-right">
              <path
                d="M162 88L167 46C167.4 42.5 163.8 40.3 160.9 42.2L132 61.5Z"
                fill={`url(#${headGradId})`}
              />
              <path
                d="M158.5 82L161.6 51.5L139 66.5Z"
                fill={`url(#${earInnerId})`}
              />
              <path
                d="M165.5 47.5L161.5 83"
                stroke="#E8EEF7"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>

            {/* Head */}
            <path
              d="M120 58C89 58 69 78 69 101C69 124 91 135 120 135C149 135 171 124 171 101C171 78 151 58 120 58Z"
              fill={`url(#${headGradId})`}
            />

            {/* Moonlight rim highlight across crown */}
            <path
              d="M83 78C92 65 106 60 120 60C134 60 148 65 157 78"
              stroke={`url(#${rimGradId})`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Subtle forehead tabby moon-markings */}
            <path
              d="M113 69.5C114.5 73 116 74.5 116 76M120 68V75.5M127 69.5C125.5 73 124 74.5 124 76"
              stroke="#7A8DA7"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Soft cheek blush */}
            <ellipse cx="86" cy="112" rx="8.5" ry="4.5" fill="#DFC3CF" opacity="0.28" />
            <ellipse cx="154" cy="112" rx="8.5" ry="4.5" fill="#DFC3CF" opacity="0.28" />

            {/* Open luminous eyes with natural blink lids */}
            <g className={`cat-eyes-open${isBlinking ? ' cat-eyes-open--blinking' : ''}`}>
              {/* Left eye */}
              <g>
                <ellipse cx="99" cy="100" rx="8.4" ry="9.4" fill={`url(#${eyeGradId})`} />
                <circle cx="96" cy="96.3" r="3" fill="#F4F6FA" />
                <circle cx="101.8" cy="103" r="1.3" fill="#C5CEDA" opacity="0.82" />
                <ellipse
                  className="cat-eyelid"
                  cx="99"
                  cy="100"
                  rx="8.9"
                  ry="9.9"
                  fill="#C4CEDC"
                />
              </g>
              {/* Right eye */}
              <g>
                <ellipse cx="141" cy="100" rx="8.4" ry="9.4" fill={`url(#${eyeGradId})`} />
                <circle cx="138" cy="96.3" r="3" fill="#F4F6FA" />
                <circle cx="143.8" cy="103" r="1.3" fill="#C5CEDA" opacity="0.82" />
                <ellipse
                  className="cat-eyelid"
                  cx="141"
                  cy="100"
                  rx="8.9"
                  ry="9.9"
                  fill="#C4CEDC"
                />
              </g>
            </g>

            {/* Happy crescent eyes when tapped / hovered */}
            <g className="cat-eyes-happy" stroke="#10233F" strokeWidth="2.6" strokeLinecap="round">
              <path d="M91.5 102C94.5 95 103.5 95 106.5 102" fill="none" />
              <path d="M133.5 102C136.5 95 145.5 95 148.5 102" fill="none" />
            </g>

            {/* Tiny nose & serene smile */}
            <path
              d="M116.5 109.5C116.5 108.2 123.5 108.2 123.5 109.5C123.5 111.1 121.2 113.2 120 113.2C118.8 113.2 116.5 111.1 116.5 109.5Z"
              fill="#6C6679"
            />
            <path
              d="M120 113.2C119.5 116.2 116.6 118.2 113.6 117.3M120 113.2C120.5 116.2 123.4 118.2 126.4 117.3"
              stroke="#465872"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Delicate silver whiskers */}
            <g className="cat-whiskers-left" stroke="#EEF3F9" strokeOpacity="0.62" strokeWidth="1.05" strokeLinecap="round">
              <path d="M84 110L56 105.5" />
              <path d="M83 114.5L54 115" />
              <path d="M85 118.5L58 124.5" />
            </g>
            <g className="cat-whiskers-right" stroke="#EEF3F9" strokeOpacity="0.62" strokeWidth="1.05" strokeLinecap="round">
              <path d="M156 110L184 105.5" />
              <path d="M157 114.5L186 115" />
              <path d="M155 118.5L182 124.5" />
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}
