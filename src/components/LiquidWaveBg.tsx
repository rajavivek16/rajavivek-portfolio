import { motion } from 'framer-motion';

interface LiquidWaveBgProps {
  variant: 'process' | 'cta';
}

export default function LiquidWaveBg({ variant }: LiquidWaveBgProps) {
  if (variant === 'process') {
    const crest1 =
      'M0,44 C260,115 480,10 760,36 C1040,62 1260,12 1440,42 L1440,680 C1180,645 920,715 620,686 C320,656 140,708 0,680 Z';
    const crest2 =
      'M0,28 C290,-8 520,106 810,44 C1080,-12 1270,82 1440,30 L1440,695 C1200,722 940,642 640,694 C340,728 160,654 0,692 Z';
    const crest3 =
      'M0,48 C220,92 490,26 780,58 C1050,88 1280,14 1440,46 L1440,676 C1150,702 880,648 590,688 C310,724 140,672 0,686 Z';

    const back1 =
      'M0,22 C280,96 540,-4 820,48 C1100,98 1280,10 1440,28 L1440,706 C1140,664 890,726 580,676 C280,636 120,716 0,698 Z';
    const back2 =
      'M0,50 C250,4 560,96 840,32 C1100,-16 1290,72 1440,48 L1440,692 C1160,724 910,654 610,706 C300,736 110,664 0,684 Z';

    return (
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
      >
        {/* Translucent secondary liquid ripple */}
        <motion.path
          fill="#857bff"
          fillOpacity={0.45}
          initial={{ d: back1 }}
          animate={{ d: [back1, back2, back1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Primary Figma #6e63ff liquid wave */}
        <motion.path
          fill="#6e63ff"
          initial={{ d: crest1 }}
          animate={{ d: [crest1, crest2, crest3, crest1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  // CTA Wave variant
  const cta1 =
    'M0,40 C240,118 490,4 780,38 C1080,72 1280,12 1440,36 L1440,672 C1190,716 960,640 680,678 C400,716 180,650 0,684 Z';
  const cta2 =
    'M0,26 C280,-8 540,104 830,40 C1100,-12 1280,76 1440,48 L1440,688 C1170,646 930,722 650,670 C360,624 170,712 0,668 Z';
  const cta3 =
    'M0,54 C220,96 510,18 800,56 C1060,90 1270,8 1440,30 L1440,668 C1210,708 950,656 670,692 C390,724 160,660 0,690 Z';

  const ctaBack1 =
    'M0,20 C270,96 520,0 810,46 C1090,90 1290,14 1440,44 L1440,696 C1160,654 910,724 630,666 C340,618 140,708 0,676 Z';
  const ctaBack2 =
    'M0,48 C250,4 540,94 820,28 C1110,-14 1270,68 1440,26 L1440,680 C1180,722 930,648 640,698 C350,728 150,658 0,694 Z';

  return (
    <svg
      viewBox="0 0 1440 720"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    >
      <motion.path
        fill="#857bff"
        fillOpacity={0.45}
        initial={{ d: ctaBack1 }}
        animate={{ d: [ctaBack1, ctaBack2, ctaBack1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        fill="#6e63ff"
        initial={{ d: cta1 }}
        animate={{ d: [cta1, cta2, cta3, cta1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}
