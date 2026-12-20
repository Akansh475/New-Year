import './MidnightSkyline.css';

export function MidnightSkyline() {
  return (
    <div className="midnight-skyline" aria-hidden="true">
      <div className="midnight-skyline__glow" />

      <svg
        className="midnight-skyline__svg"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* Distant layered city silhouette */}
        <path
          d="M0 160V118H54V92H88V122H128V74H154V160H170V104H208V82H244V112H290V64H324V102H362V86H408V120H454V58H476V46H496V120H542V96H590V70H626V118H676V48H704V32H728V118H764V88H804V62H838V114H886V76H920V116H968V60H1004V100H1054V82H1094V116H1134V52H1164V108H1210V84H1256V118H1300V72H1338V112H1388V94H1440V160Z"
          fill="#050D1A"
        />

        {/* Subtle twinkling distant windows */}
        <g fill="#E8D8BC" opacity="0.62">
          <rect x="136" y="88" width="3" height="3" />
          <rect x="144" y="96" width="3" height="3" />
          <rect x="298" y="76" width="3" height="3" />
          <rect x="308" y="86" width="3" height="3" />
          <rect x="462" y="68" width="3" height="3" />
          <rect x="480" y="78" width="3" height="3" />
          <rect x="688" y="60" width="3" height="3" />
          <rect x="708" y="50" width="3" height="3" />
          <rect x="716" y="70" width="3" height="3" />
          <rect x="814" y="76" width="3" height="3" />
          <rect x="978" y="74" width="3" height="3" />
          <rect x="990" y="88" width="3" height="3" />
          <rect x="1142" y="66" width="3" height="3" />
          <rect x="1152" y="80" width="3" height="3" />
          <rect x="1312" y="86" width="3" height="3" />
        </g>

        <g fill="#C5CEDA" opacity="0.54">
          <rect x="218" y="94" width="3" height="3" />
          <rect x="372" y="98" width="3" height="3" />
          <rect x="602" y="84" width="3" height="3" />
          <rect x="700" y="84" width="3" height="3" />
          <rect x="896" y="90" width="3" height="3" />
          <rect x="1064" y="94" width="3" height="3" />
          <rect x="1220" y="96" width="3" height="3" />
        </g>
      </svg>

      <div className="midnight-skyline__water" />
    </div>
  );
}
