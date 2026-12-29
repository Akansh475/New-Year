import { useEffect, useId, useState } from 'react';
import type { CinemaArtworkId, CinemaSceneFrame } from '../types/museum';
import './CinemaArtwork.css';

const failedImageUrls = new Set<string>();

interface VintageFilmReelProps {
  spinning?: boolean;
  className?: string;
}

export function VintageFilmReel({
  spinning = false,
  className = '',
}: VintageFilmReelProps) {
  const uid = useId();
  const metalGrad = `${uid}-metal`;
  const centerGrad = `${uid}-center`;

  return (
    <svg
      className={`film-reel${spinning ? ' film-reel--spinning' : ''}${
        className ? ` ${className}` : ''
      }`}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={metalGrad} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#F5DCAA" />
          <stop offset="48%" stopColor="#C99244" />
          <stop offset="86%" stopColor="#6D471B" />
          <stop offset="100%" stopColor="#3B240C" />
        </radialGradient>
        <radialGradient id={centerGrad} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FBF2E1" />
          <stop offset="55%" stopColor="#D9A04B" />
          <stop offset="100%" stopColor="#5C3B14" />
        </radialGradient>
      </defs>

      <circle cx="60" cy="60" r="55" stroke={`url(#${metalGrad})`} strokeWidth="4" fill="#1A1008" />
      <circle cx="60" cy="60" r="46" stroke="rgba(247, 222, 176, 0.25)" strokeWidth="1" fill="#120B05" />

      {/* 5 classic film reel cutouts */}
      <circle cx="60" cy="28" r="11" fill="#2A190B" stroke={`url(#${metalGrad})`} strokeWidth="2" />
      <circle cx="90.4" cy="50.1" r="11" fill="#2A190B" stroke={`url(#${metalGrad})`} strokeWidth="2" />
      <circle cx="78.8" cy="85.9" r="11" fill="#2A190B" stroke={`url(#${metalGrad})`} strokeWidth="2" />
      <circle cx="41.2" cy="85.9" r="11" fill="#2A190B" stroke={`url(#${metalGrad})`} strokeWidth="2" />
      <circle cx="29.6" cy="50.1" r="11" fill="#2A190B" stroke={`url(#${metalGrad})`} strokeWidth="2" />

      {/* Hub */}
      <circle cx="60" cy="60" r="13" fill={`url(#${centerGrad})`} />
      <circle cx="60" cy="60" r="4.5" fill="#170E07" />
      <rect x="58.5" y="49.5" width="3" height="6" rx="1" fill="#170E07" />
    </svg>
  );
}

interface CinemaArtworkProps {
  artworkId: CinemaArtworkId;
  frame?: CinemaSceneFrame;
  onImageStatusChange?: (hasRealImage: boolean) => void;
}

export function CinemaArtwork({
  artworkId,
  frame,
  onImageStatusChange,
}: CinemaArtworkProps) {
  const uid = useId();
  const imageSrc = frame?.imageSrc;
  const [hasRealImage, setHasRealImage] = useState<boolean>(() =>
    imageSrc ? !failedImageUrls.has(imageSrc) : false
  );

  useEffect(() => {
    if (!imageSrc) {
      setHasRealImage(false);
      onImageStatusChange?.(false);
      return;
    }

    const available = !failedImageUrls.has(imageSrc);
    setHasRealImage(available);
    onImageStatusChange?.(available);
  }, [imageSrc, onImageStatusChange]);

  if (hasRealImage && frame) {
    const isHero = frame.reelNumber === '01';
    const isContain = frame.imageFit === 'contain';
    return (
      <div
        className={`cinema-art cinema-art--photo${
          isContain ? ' cinema-art--photo-contain' : ''
        }`}
      >
        {isContain && (
          <img
            src={frame.imageSrc}
            alt=""
            aria-hidden="true"
            className="cinema-art__backdrop"
            loading={isHero ? 'eager' : 'lazy'}
            decoding="async"
          />
        )}
        <img
          src={frame.imageSrc}
          alt={frame.imageAlt}
          className={`cinema-art__img${
            isContain ? ' cinema-art__img--contain' : ''
          }`}
          style={{ objectPosition: frame.objectPosition ?? 'center 25%' }}
          loading={isHero ? 'eager' : 'lazy'}
          fetchPriority={isHero ? 'high' : 'auto'}
          decoding="async"
          onError={() => {
            failedImageUrls.add(frame.imageSrc);
            setHasRealImage(false);
            onImageStatusChange?.(false);
          }}
        />
        <div className="cinema-art__vignette" aria-hidden="true" />
      </div>
    );
  }

  if (artworkId === 'mustard-fields') {
    return (
      <div className="cinema-art cinema-art--mustard" role="img" aria-label="Original illustration of golden mustard fields at sunset">
        <svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" className="cinema-art__svg">
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B2314" />
              <stop offset="28%" stopColor="#8C4B1F" />
              <stop offset="56%" stopColor="#D98B2B" />
              <stop offset="82%" stopColor="#F5C663" />
              <stop offset="100%" stopColor="#FCE19A" />
            </linearGradient>
            <radialGradient id={`${uid}-sun`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF7DE" stopOpacity="1" />
              <stop offset="28%" stopColor="#FBD57C" stopOpacity="0.88" />
              <stop offset="65%" stopColor="#E4962E" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#E4962E" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-hill-back`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B87A19" />
              <stop offset="100%" stopColor="#7C5312" />
            </linearGradient>
            <linearGradient id={`${uid}-hill-mid`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E0B02A" />
              <stop offset="100%" stopColor="#A67414" />
            </linearGradient>
            <linearGradient id={`${uid}-hill-front`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F2CE47" />
              <stop offset="48%" stopColor="#D39D1E" />
              <stop offset="100%" stopColor="#6D4B0C" />
            </linearGradient>
          </defs>

          <rect width="960" height="540" fill={`url(#${uid}-sky)`} />

          {/* Sun glow & gentle diagonal dusk beams */}
          <circle cx="520" cy="240" r="190" fill={`url(#${uid}-sun)`} />
          <circle cx="520" cy="240" r="46" fill="#FFF7DE" opacity="0.92" />
          <g opacity="0.14" fill="#FFF4D1">
            <polygon points="520,240 160,540 310,540" />
            <polygon points="520,240 590,540 760,540" />
            <polygon points="520,240 820,420 960,360 960,470" />
          </g>

          {/* Soft sunset cloud wisps */}
          <g fill="#F8C87A" opacity="0.16">
            <ellipse cx="220" cy="128" rx="110" ry="14" />
            <ellipse cx="280" cy="122" rx="72" ry="10" />
            <ellipse cx="760" cy="148" rx="128" ry="16" />
            <ellipse cx="700" cy="140" rx="78" ry="11" />
          </g>

          {/* Soft distant birds */}
          <g stroke="#5A2F12" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.58">
            <path d="M350 165 Q358 158 366 165 Q374 158 382 165" />
            <path d="M398 150 Q404 144 410 150 Q416 144 422 150" />
            <path d="M620 182 Q626 176 632 182 Q638 176 644 182" />
          </g>

          {/* Far horizon ridge */}
          <path d="M0 305 Q170 278 340 296 T710 286 T960 300 L960 540 L0 540 Z" fill="#8D5618" opacity="0.65" />

          {/* Distant lone tree silhouettes */}
          <g fill="#4F2F0E" opacity="0.82">
            <ellipse cx="215" cy="285" rx="34" ry="22" />
            <ellipse cx="195" cy="292" rx="22" ry="16" />
            <ellipse cx="238" cy="291" rx="24" ry="17" />
            <rect x="212" y="294" width="6" height="30" rx="2" />

            <ellipse cx="770" cy="279" rx="26" ry="17" />
            <ellipse cx="790" cy="285" rx="18" ry="13" />
            <rect x="774" y="286" width="5" height="24" rx="2" />
          </g>

          {/* Rolling golden mustard fields */}
          <path d="M0 326 Q240 298 480 322 T960 310 L960 540 L0 540 Z" fill={`url(#${uid}-hill-back)`} />
          <path d="M0 368 Q220 336 470 360 T960 344 L960 540 L0 540 Z" fill={`url(#${uid}-hill-mid)`} />
          <path d="M0 415 Q260 382 540 410 T960 392 L960 540 L0 540 Z" fill={`url(#${uid}-hill-front)`} />

          {/* Organic mustard blossom drifts & foreground wildflower clusters */}
          <g className="cinema-art__sway">
            <g fill="#D8A71B" opacity="0.58">
              <ellipse cx="140" cy="410" rx="68" ry="10" />
              <ellipse cx="380" cy="422" rx="84" ry="12" />
              <ellipse cx="640" cy="408" rx="76" ry="11" />
              <ellipse cx="860" cy="418" rx="64" ry="10" />
            </g>
            <g fill="#FFE66D" opacity="0.82">
              <circle cx="48" cy="442" r="5" /><circle cx="62" cy="436" r="4" /><circle cx="74" cy="445" r="6" />
              <circle cx="118" cy="458" r="5.5" /><circle cx="132" cy="449" r="6.5" /><circle cx="148" cy="456" r="4.5" /><circle cx="162" cy="448" r="5" />
              <circle cx="226" cy="438" r="5" /><circle cx="238" cy="431" r="6" /><circle cx="254" cy="439" r="4.5" />
              <circle cx="318" cy="454" r="6" /><circle cx="334" cy="446" r="7" /><circle cx="350" cy="458" r="5" /><circle cx="366" cy="448" r="5.5" />
              <circle cx="436" cy="440" r="5.5" /><circle cx="452" cy="434" r="6" /><circle cx="468" cy="444" r="5" />
              <circle cx="542" cy="462" r="6.5" /><circle cx="558" cy="453" r="5.5" /><circle cx="574" cy="464" r="6" />
              <circle cx="638" cy="444" r="5.5" /><circle cx="654" cy="436" r="6.5" /><circle cx="670" cy="447" r="5" />
              <circle cx="742" cy="452" r="6" /><circle cx="758" cy="442" r="7" /><circle cx="776" cy="454" r="5" />
              <circle cx="842" cy="442" r="5.5" /><circle cx="858" cy="435" r="6.5" /><circle cx="876" cy="446" r="5" /><circle cx="912" cy="458" r="6" />
            </g>
            <g fill="#FFF5B5" opacity="0.68">
              <circle cx="82" cy="482" r="6" /><circle cx="96" cy="476" r="5" /><circle cx="192" cy="494" r="7" /><circle cx="208" cy="486" r="5.5" />
              <circle cx="294" cy="486" r="6" /><circle cx="412" cy="492" r="7" /><circle cx="428" cy="483" r="5" />
              <circle cx="508" cy="498" r="6.5" /><circle cx="614" cy="488" r="6" /><circle cx="694" cy="496" r="7" />
              <circle cx="798" cy="488" r="6.5" /><circle cx="892" cy="496" r="7" />
            </g>
          </g>

          {/* Warm cinema vignette */}
          <rect width="960" height="540" fill="none" stroke="rgba(25, 12, 4, 0.45)" strokeWidth="48" />
        </svg>
      </div>
    );
  }

  if (artworkId === 'train-station') {
    return (
      <div className="cinema-art cinema-art--station" role="img" aria-label="Original illustration of a vintage twilight railway station platform">
        <svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" className="cinema-art__svg">
          <defs>
            <linearGradient id={`${uid}-dusk`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#121118" />
              <stop offset="34%" stopColor="#2B1C1B" />
              <stop offset="62%" stopColor="#7C4320" />
              <stop offset="86%" stopColor="#C87E32" />
              <stop offset="100%" stopColor="#26160C" />
            </linearGradient>
            <radialGradient id={`${uid}-lamp`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF6DB" stopOpacity="1" />
              <stop offset="22%" stopColor="#F5C76B" stopOpacity="0.72" />
              <stop offset="58%" stopColor="#D4842E" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#D4842E" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-plat`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2D1D14" />
              <stop offset="100%" stopColor="#0E0805" />
            </linearGradient>
          </defs>

          <rect width="960" height="540" fill={`url(#${uid}-dusk)`} />

          {/* Faint dusk stars */}
          <g fill="#FBF2E1" opacity="0.55">
            <circle cx="145" cy="74" r="1.4" />
            <circle cx="290" cy="52" r="1.2" />
            <circle cx="468" cy="64" r="1.6" />
            <circle cx="715" cy="58" r="1.3" />
            <circle cx="835" cy="96" r="1.5" />
          </g>

          {/* Distant vintage train silhouette & warm glowing carriage windows */}
          <g opacity="0.92">
            {/* Soft drifting steam */}
            <ellipse cx="642" cy="240" rx="54" ry="22" fill="#E8C99E" opacity="0.16" />
            <ellipse cx="696" cy="222" rx="70" ry="28" fill="#E8C99E" opacity="0.12" />
            <ellipse cx="595" cy="260" rx="34" ry="15" fill="#F2D7AF" opacity="0.2" />

            {/* Train carriages & vintage roof detail */}
            <rect x="470" y="294" width="380" height="62" rx="6" fill="#1C120D" />
            <rect x="462" y="286" width="398" height="10" rx="3" fill="#291A12" />
            <rect x="580" y="282" width="12" height="6" rx="1" fill="#1C120D" />
            <rect x="704" y="282" width="12" height="6" rx="1" fill="#1C120D" />
            <rect x="486" y="352" width="348" height="5" fill="#0F0906" />
            {/* Bogie wheel silhouettes */}
            <g fill="#0E0805">
              <circle cx="515" cy="358" r="7" /><circle cx="536" cy="358" r="7" />
              <circle cx="640" cy="358" r="7" /><circle cx="661" cy="358" r="7" />
              <circle cx="775" cy="358" r="7" /><circle cx="796" cy="358" r="7" />
            </g>
            {/* Glowing warm windows */}
            <g fill="#F6CA70" opacity="0.88">
              <rect x="492" y="310" width="26" height="22" rx="2" />
              <rect x="528" y="310" width="26" height="22" rx="2" />
              <rect x="564" y="310" width="26" height="22" rx="2" />
              <rect x="612" y="310" width="26" height="22" rx="2" />
              <rect x="648" y="310" width="26" height="22" rx="2" />
              <rect x="684" y="310" width="26" height="22" rx="2" />
              <rect x="734" y="310" width="26" height="22" rx="2" />
              <rect x="770" y="310" width="26" height="22" rx="2" />
              <rect x="806" y="310" width="26" height="22" rx="2" />
            </g>
            {/* Locomotive headlamp glow on horizon */}
            <circle cx="472" cy="336" r="24" fill={`url(#${uid}-lamp)`} />
            <circle cx="472" cy="336" r="4" fill="#FFF7DE" />
          </g>

          {/* Perspective railway tracks */}
          <g stroke="#5C3B24" strokeWidth="3" opacity="0.72">
            <line x1="480" y1="358" x2="960" y2="496" />
            <line x1="440" y1="358" x2="820" y2="540" />
            <line x1="480" y1="358" x2="480" y2="540" strokeWidth="1" opacity="0.18" />
          </g>
          <g stroke="#3A2315" strokeWidth="4" opacity="0.65">
            <line x1="470" y1="382" x2="590" y2="382" />
            <line x1="505" y1="412" x2="682" y2="412" />
            <line x1="548" y1="448" x2="788" y2="448" />
            <line x1="598" y1="490" x2="915" y2="490" />
          </g>

          {/* Station platform */}
          <polygon points="0,358 430,358 700,540 0,540" fill={`url(#${uid}-plat)`} />
          <line x1="0" y1="360" x2="430" y2="360" stroke="#C99244" strokeWidth="2" opacity="0.45" />
          <line x1="430" y1="360" x2="700" y2="540" stroke="#E0B05C" strokeWidth="3" opacity="0.38" />

          {/* Arched station canopy & iron pillars */}
          <g fill="#120B07" stroke="#3F2819" strokeWidth="1.5">
            <polygon points="0,48 440,178 440,206 0,98" />
            <rect x="64" y="102" width="16" height="318" />
            <rect x="218" y="140" width="12" height="252" />
            <rect x="342" y="168" width="9" height="202" />
            {/* Decorative iron arch brackets */}
            <path d="M80 180 Q135 128 218 175" fill="none" stroke="#4D321E" strokeWidth="3" />
            <path d="M230 198 Q282 158 342 194" fill="none" stroke="#4D321E" strokeWidth="2.4" />
          </g>

          {/* Warm glowing vintage platform lamps */}
          <circle cx="152" cy="186" r="95" fill={`url(#${uid}-lamp)`} />
          <circle cx="294" cy="212" r="68" fill={`url(#${uid}-lamp)`} />
          <g fill="#FFF5D6">
            <circle cx="152" cy="186" r="6" />
            <circle cx="294" cy="212" r="4.5" />
          </g>
          {/* Warm amber puddle reflection on platform */}
          <ellipse cx="165" cy="438" rx="92" ry="18" fill="#E6A445" opacity="0.16" />
          <ellipse cx="315" cy="402" rx="64" ry="12" fill="#E6A445" opacity="0.12" />

          {/* Subtle vintage platform bench */}
          <g fill="#1F130C" stroke="#5A391E" strokeWidth="1.2">
            <rect x="98" y="346" width="84" height="8" rx="2" />
            <rect x="98" y="362" width="84" height="6" rx="2" />
            <line x1="108" y1="346" x2="108" y2="390" strokeWidth="3" />
            <line x1="172" y1="346" x2="172" y2="390" strokeWidth="3" />
          </g>

          <rect width="960" height="540" fill="none" stroke="rgba(18, 10, 5, 0.5)" strokeWidth="48" />
        </svg>
      </div>
    );
  }

  if (artworkId === 'raj-simran-promo') {
    return (
      <div className="cinema-art cinema-art--poster" role="img" aria-label="Fallback card for the Raj and Simran featured photograph">
        <div className="poster-tribute__sunburst" aria-hidden="true" />
        <div className="poster-tribute__frame">
          <div className="poster-tribute__strip" aria-hidden="true" />
          <div className="poster-tribute__inner">
            <p className="poster-tribute__eyebrow">Private Screening · No. 07</p>
            <div className="poster-tribute__reel-wrap">
              <VintageFilmReel className="poster-tribute__reel" />
            </div>
            <h4 className="poster-tribute__title">
              <span>Raj &amp; Simran</span>
            </h4>
            <div className="poster-tribute__rule" aria-hidden="true" />
            <p className="poster-tribute__tagline">
              A timeless favourite — presented exclusively for Tinni
            </p>
            <span className="poster-tribute__stub">
              PUBLIC/IMAGES/DDLJ/RAJ-SIMRAN-PROMO.WEBP
            </span>
          </div>
          <div className="poster-tribute__strip" aria-hidden="true" />
        </div>
      </div>
    );
  }

  // park-scene fallback
  return (
    <div className="cinema-art cinema-art--alpine" role="img" aria-label="Original illustration of peaceful mountain valleys at golden dusk">
      <svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" className="cinema-art__svg">
        <defs>
          <linearGradient id={`${uid}-twilight`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#120F17" />
            <stop offset="32%" stopColor="#2F1F24" />
            <stop offset="62%" stopColor="#854D2B" />
            <stop offset="86%" stopColor="#DA9D4C" />
            <stop offset="100%" stopColor="#F0C77B" />
          </linearGradient>
          <radialGradient id={`${uid}-moon`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF5DB" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#F3CE84" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F3CE84" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="960" height="540" fill={`url(#${uid}-twilight)`} />

        {/* Evening stars */}
        <g fill="#FBF2E1" opacity="0.72">
          <circle cx="110" cy="70" r="1.5" />
          <circle cx="245" cy="96" r="1.2" />
          <circle cx="388" cy="54" r="1.7" />
          <circle cx="520" cy="82" r="1.2" />
          <circle cx="670" cy="48" r="1.5" />
          <circle cx="842" cy="88" r="1.4" />
          <circle cx="905" cy="142" r="1.1" />
        </g>

        {/* Warm crescent moon */}
        <circle cx="728" cy="138" r="64" fill={`url(#${uid}-moon)`} />
        <circle cx="728" cy="138" r="24" fill="#FFF3D2" />
        <circle cx="737" cy="132" r="21" fill="#2A1D22" />

        {/* Distant mountain peaks */}
        <polygon points="0,360 165,205 335,342 490,192 668,350 830,222 960,335 960,540 0,540" fill="#2B1C19" />
        <polygon points="165,205 198,258 148,270" fill="#D5A670" opacity="0.24" />
        <polygon points="490,192 528,246 472,262" fill="#E3B375" opacity="0.26" />
        <polygon points="830,222 862,268 808,280" fill="#D8A76E" opacity="0.22" />

        {/* Misty amber valley layer */}
        <path d="M0 374 Q240 318 490 364 T960 338 L960 540 L0 540 Z" fill="#1F1410" />
        <ellipse cx="480" cy="368" rx="440" ry="42" fill="#E8BA73" opacity="0.14" />

        {/* Cozy valley cabin silhouettes with warm amber windows */}
        <g>
          <polygon points="348,412 374,394 400,412" fill="#130B08" />
          <rect x="353" y="412" width="42" height="22" fill="#130B08" />
          <rect x="361" y="418" width="9" height="8" rx="1" fill="#F8CF78" />
          <rect x="378" y="418" width="9" height="8" rx="1" fill="#F8CF78" />

          <polygon points="562,404 584,389 606,404" fill="#130B08" />
          <rect x="566" y="404" width="36" height="18" fill="#130B08" />
          <rect x="574" y="409" width="8" height="7" rx="1" fill="#F8CF78" />
          <rect x="588" y="409" width="6" height="7" rx="1" fill="#F8CF78" />
        </g>

        {/* Foreground meadow hills */}
        <path d="M0 438 Q260 402 520 432 T960 416 L960 540 L0 540 Z" fill="#140C08" />
        <rect width="960" height="540" fill="none" stroke="rgba(14, 8, 4, 0.48)" strokeWidth="48" />
      </svg>
    </div>
  );
}
