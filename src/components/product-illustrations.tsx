type IllustrationProps = { className?: string };

export function SmartphoneIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      <rect x="38" y="10" width="44" height="100" rx="10" fill="white" fillOpacity="0.14" stroke="white" strokeOpacity="0.75" strokeWidth="2.5" />
      <rect x="43" y="19" width="34" height="72" rx="2" fill="white" fillOpacity="0.16" />
      <circle cx="60" cy="14.5" r="1.8" fill="white" fillOpacity="0.6" />
      <rect x="52" y="97" width="16" height="2.6" rx="1.3" fill="white" fillOpacity="0.55" />
      <circle cx="55" cy="30" r="4" fill="white" fillOpacity="0.22" />
      <rect x="49" y="42" width="22" height="3" rx="1.5" fill="white" fillOpacity="0.18" />
      <rect x="49" y="50" width="16" height="3" rx="1.5" fill="white" fillOpacity="0.14" />
    </svg>
  );
}

export function LaptopIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      <rect x="28" y="18" width="64" height="46" rx="4" fill="white" fillOpacity="0.14" stroke="white" strokeOpacity="0.75" strokeWidth="2.5" />
      <rect x="34" y="24" width="52" height="34" rx="2" fill="white" fillOpacity="0.16" />
      <path d="M14 88 L28 68 H92 L106 88 Z" fill="white" fillOpacity="0.14" stroke="white" strokeOpacity="0.7" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="49" y="76" width="22" height="3" rx="1.5" fill="white" fillOpacity="0.4" />
    </svg>
  );
}

export function PhoneAccessoryIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      <rect x="34" y="8" width="40" height="86" rx="10" fill="white" fillOpacity="0.1" stroke="white" strokeOpacity="0.55" strokeWidth="2" />
      <rect x="39" y="16" width="30" height="60" rx="2" fill="white" fillOpacity="0.14" />
      <path
        d="M78 30 C 100 30, 108 55, 96 72 C 90 80, 82 84, 76 86"
        stroke="white"
        strokeOpacity="0.75"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="70" y="83" width="14" height="9" rx="2" fill="white" fillOpacity="0.22" stroke="white" strokeOpacity="0.7" strokeWidth="2" />
    </svg>
  );
}

export function PcAccessoryIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      <path
        d="M46 24 C46 20 50 18 56 18 H64 C70 18 74 20 74 24 V70 C74 82 66 90 60 90 C54 90 46 82 46 70 Z"
        fill="white"
        fillOpacity="0.14"
        stroke="white"
        strokeOpacity="0.75"
        strokeWidth="2.5"
      />
      <line x1="60" y1="18" x2="60" y2="42" stroke="white" strokeOpacity="0.5" strokeWidth="2" />
      <rect x="57" y="26" width="6" height="12" rx="3" fill="white" fillOpacity="0.35" />
      <rect x="18" y="76" width="84" height="20" rx="4" fill="white" fillOpacity="0.12" stroke="white" strokeOpacity="0.6" strokeWidth="2" />
      <rect x="26" y="82" width="8" height="8" rx="1.5" fill="white" fillOpacity="0.3" />
      <rect x="38" y="82" width="8" height="8" rx="1.5" fill="white" fillOpacity="0.3" />
      <rect x="50" y="82" width="8" height="8" rx="1.5" fill="white" fillOpacity="0.3" />
      <rect x="62" y="82" width="8" height="8" rx="1.5" fill="white" fillOpacity="0.3" />
      <rect x="74" y="82" width="8" height="8" rx="1.5" fill="white" fillOpacity="0.3" />
      <rect x="86" y="82" width="8" height="8" rx="1.5" fill="white" fillOpacity="0.3" />
    </svg>
  );
}

export function AudioIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      <path
        d="M28 62 V50 C28 28 42 14 60 14 C78 14 92 28 92 50 V62"
        stroke="white"
        strokeOpacity="0.75"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="16" y="58" width="20" height="34" rx="9" fill="white" fillOpacity="0.16" stroke="white" strokeOpacity="0.75" strokeWidth="2.5" />
      <rect x="84" y="58" width="20" height="34" rx="9" fill="white" fillOpacity="0.16" stroke="white" strokeOpacity="0.75" strokeWidth="2.5" />
      <circle cx="60" cy="46" r="12" fill="white" fillOpacity="0.08" stroke="white" strokeOpacity="0.35" strokeWidth="1.5" />
    </svg>
  );
}

export function SmartHomeIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      <path
        d="M22 56 L60 24 L98 56"
        stroke="white"
        strokeOpacity="0.75"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M32 50 V92 H88 V50" fill="white" fillOpacity="0.12" stroke="white" strokeOpacity="0.7" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="52" y="68" width="16" height="24" rx="2" fill="white" fillOpacity="0.2" />
      <path d="M46 42 a12 12 0 0 1 28 0" stroke="white" strokeOpacity="0.55" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="60" cy="42" r="3" fill="white" fillOpacity="0.6" />
    </svg>
  );
}

export function GamesIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      <path
        d="M32 42 H88 C100 42 108 52 106 66 L102 82 C100 90 90 92 86 84 L80 74 H40 L34 84 C30 92 20 90 18 82 L14 66 C12 52 20 42 32 42 Z"
        fill="white"
        fillOpacity="0.14"
        stroke="white"
        strokeOpacity="0.75"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <line x1="32" y1="60" x2="32" y2="72" stroke="white" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
      <line x1="26" y1="66" x2="38" y2="66" stroke="white" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
      <circle cx="80" cy="60" r="3.5" fill="white" fillOpacity="0.45" />
      <circle cx="90" cy="68" r="3.5" fill="white" fillOpacity="0.45" />
    </svg>
  );
}

export const CATEGORY_ILLUSTRATIONS: Record<string, (props: IllustrationProps) => React.ReactElement> = {
  smartphones: SmartphoneIllustration,
  notebooks: LaptopIllustration,
  "acessorios-celular": PhoneAccessoryIllustration,
  "acessorios-pc": PcAccessoryIllustration,
  audio: AudioIllustration,
  "smart-home": SmartHomeIllustration,
  games: GamesIllustration,
};
