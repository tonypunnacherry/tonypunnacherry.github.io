import { AnimatePresence, motion } from "motion/react";
import type { Season } from "@/lib/season";

interface SideGraphicsProps {
  season: Season;
}

export function SideGraphics({ season }: SideGraphicsProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden lg:block"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={season}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 flex items-end justify-between"
        >
          {/* Left Corner — flush to left-0, bleeds past bottom */}
          <div className="w-60 xl:w-76">
            {season === "spring" && <SpringLeft />}
            {season === "summer" && <SummerLeft />}
            {season === "autumn" && <AutumnLeft />}
            {season === "winter" && <WinterLeft />}
          </div>

          {/* Right Corner — flush to right-0, bleeds past bottom */}
          <div className="w-60 xl:w-76">
            {season === "spring" && <SpringRight />}
            {season === "summer" && <SummerRight />}
            {season === "autumn" && <AutumnRight />}
            {season === "winter" && <WinterRight />}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ==================== SPRING ==================== */
function SpringLeft() {
  return (
    <svg
      viewBox="0 0 260 250"
      className="block h-auto w-full overflow-visible opacity-80"
    >
      <defs>
        <linearGradient id="springLeftGround" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
          <stop offset="75%" stopColor="#10b981" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Seamless ground contour extending below fold */}
      <path
        d="M-10 250 L-10 205 Q85 182 220 225 L220 250 Z"
        fill="url(#springLeftGround)"
      />

      {/* Blossom tree */}
      <path
        d="M58 232 C56 182 68 150 82 118 M72 162 C52 146 38 140 24 143 M78 140 C98 122 116 120 132 126"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        className="text-stone-600/50 dark:text-stone-400/40"
      />
      <circle cx="82" cy="105" r="34" className="fill-pink-400/25" />
      <circle cx="52" cy="122" r="26" className="fill-pink-300/30" />
      <circle cx="114" cy="118" r="28" className="fill-rose-400/20" />
      <circle cx="76" cy="84" r="22" className="fill-pink-200/35" />
      <circle cx="136" cy="212" r="3.5" className="fill-pink-400/50" />
      <circle cx="154" cy="217" r="3" className="fill-amber-300/60" />
    </svg>
  );
}

function SpringRight() {
  return (
    <svg
      viewBox="0 0 260 250"
      className="block h-auto w-full overflow-visible opacity-80"
    >
      <defs>
        <linearGradient id="springRightGround" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
          <stop offset="75%" stopColor="#10b981" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M40 250 Q165 186 270 205 L270 250 Z"
        fill="url(#springRightGround)"
      />

      <path
        d="M175 234 Q168 172 182 128 M173 182 Q150 166 142 150 M176 160 Q198 146 206 132"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        className="text-emerald-600/45"
      />
      <circle cx="182" cy="125" r="8" className="fill-pink-400/40" />
      <circle cx="140" cy="148" r="6" className="fill-pink-300/45" />
      <circle cx="208" cy="130" r="7" className="fill-rose-400/35" />
      <path
        d="M218 232 Q222 192 214 166"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        className="text-emerald-600/40"
      />
      <circle cx="214" cy="163" r="5.5" className="fill-amber-300/50" />
    </svg>
  );
}

/* ==================== SUMMER ==================== */
function SummerLeft() {
  return (
    <svg
      viewBox="0 0 260 250"
      className="block h-auto w-full overflow-visible opacity-90"
    >
      <defs>
        <radialGradient id="summerSunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.45" />
          <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="summerSandLeft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
          <stop offset="78%" stopColor="#fde68a" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="summerWaterLeft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
          <stop offset="85%" stopColor="#38bdf8" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="54" cy="68" r="56" fill="url(#summerSunGlow)" />
      <circle cx="54" cy="68" r="18" className="fill-amber-400/70" />

      {/* Ocean band & shoreline */}
      <path
        d="M-10 176 Q75 166 155 182 Q205 192 250 184 L250 206 Q180 212 95 196 Q40 188 -10 194 Z"
        fill="url(#summerWaterLeft)"
      />
      {/* Sand extending past bottom */}
      <path
        d="M-10 192 Q85 182 175 202 Q215 212 250 206 L250 250 L-10 250 Z"
        fill="url(#summerSandLeft)"
      />

      {/* Curved palm trunk anchored into sand */}
      <path
        d="M68 218 Q76 156 108 108"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        className="text-amber-800/65 dark:text-amber-200/45"
      />
      <path
        d="M72 184 L80 185 M78 160 L86 162 M87 139 L95 142 M97 121 L105 125"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-amber-950/35 dark:text-amber-100/25"
      />

      {/* Palm fronds */}
      <path
        d="M108 108 Q78 84 50 98"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
        className="text-emerald-600/80 dark:text-emerald-400/70"
      />
      <path
        d="M108 108 Q86 70 62 66"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        className="text-emerald-500/75 dark:text-emerald-300/65"
      />
      <path
        d="M108 108 Q116 70 138 60"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        className="text-emerald-600/75 dark:text-emerald-400/65"
      />
      <path
        d="M108 108 Q136 82 162 94"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
        className="text-emerald-500/80 dark:text-emerald-300/70"
      />
      <path
        d="M108 108 Q128 98 146 118"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        className="text-emerald-700/70 dark:text-emerald-500/60"
      />
    </svg>
  );
}

function SummerRight() {
  return (
    <svg
      viewBox="0 0 260 250"
      className="block h-auto w-full overflow-visible opacity-90"
    >
      <defs>
        <linearGradient id="summerSandRight" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
          <stop offset="78%" stopColor="#fde68a" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="summerGrassRight" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
          <stop offset="85%" stopColor="#10b981" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sand & orchard grass bleeding past bottom */}
      <path
        d="M10 204 Q85 190 165 196 Q215 200 270 188 L270 250 L10 250 Z"
        fill="url(#summerSandRight)"
      />
      <path
        d="M90 250 Q175 186 270 206 L270 250 Z"
        fill="url(#summerGrassRight)"
      />

      {/* Apple tree */}
      <path
        d="M188 235 L188 130 M188 160 L164 140 M188 148 L212 130"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
        fill="none"
        className="text-amber-900/65 dark:text-stone-300/50"
      />
      <circle cx="188" cy="108" r="36" className="fill-emerald-500/35" />
      <circle cx="158" cy="124" r="26" className="fill-emerald-600/30" />
      <circle cx="218" cy="122" r="26" className="fill-emerald-500/30" />
      <circle cx="188" cy="84" r="24" className="fill-lime-500/25" />

      {/* Apples */}
      <circle cx="170" cy="110" r="4.5" className="fill-red-500/85" />
      <circle cx="204" cy="104" r="4.5" className="fill-red-500/85" />
      <circle cx="188" cy="124" r="4.5" className="fill-rose-500/85" />
      <circle cx="216" cy="126" r="4" className="fill-red-500/80" />
      <circle cx="156" cy="130" r="4" className="fill-red-500/80" />

      <circle cx="136" cy="214" r="4" className="fill-red-500/75" />
      <ellipse cx="96" cy="216" rx="5" ry="3" className="fill-orange-200/90" />
      <ellipse cx="116" cy="221" rx="4" ry="2.5" className="fill-rose-200/85" />
    </svg>
  );
}

/* ==================== AUTUMN ==================== */
function AutumnLeft() {
  return (
    <svg
      viewBox="0 0 260 250"
      className="block h-auto w-full overflow-visible opacity-85"
    >
      <defs>
        <linearGradient id="autumnLeftGround" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ea580c" stopOpacity="0.24" />
          <stop offset="78%" stopColor="#d97706" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M-10 250 L-10 202 Q95 182 225 224 L225 250 Z"
        fill="url(#autumnLeftGround)"
      />
      <path
        d="M68 234 L68 124 M68 158 L42 136 M68 144 L96 122"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        className="text-stone-700/50 dark:text-stone-400/40"
      />
      <circle cx="68" cy="102" r="36" className="fill-orange-500/25" />
      <circle cx="40" cy="122" r="26" className="fill-amber-500/25" />
      <circle cx="98" cy="118" r="28" className="fill-red-600/20" />
      <circle cx="68" cy="80" r="22" className="fill-amber-400/25" />
      <ellipse cx="132" cy="212" rx="5" ry="2.5" className="fill-orange-500/45" />
      <ellipse cx="152" cy="218" rx="4.5" ry="2" className="fill-red-500/40" />
    </svg>
  );
}

function AutumnRight() {
  return (
    <svg
      viewBox="0 0 260 250"
      className="block h-auto w-full overflow-visible opacity-85"
    >
      <defs>
        <linearGradient id="autumnRightGround" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#d97706" stopOpacity="0.24" />
          <stop offset="78%" stopColor="#ea580c" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M35 250 Q165 184 270 204 L270 250 Z"
        fill="url(#autumnRightGround)"
      />
      <path
        d="M192 234 L192 138 M192 164 L170 146 M192 154 L214 138"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        className="text-stone-700/50 dark:text-stone-400/40"
      />
      <circle cx="192" cy="118" r="30" className="fill-amber-500/25" />
      <circle cx="168" cy="132" r="22" className="fill-orange-600/20" />
      <circle cx="215" cy="130" r="22" className="fill-red-500/20" />
    </svg>
  );
}

/* ==================== WINTER ==================== */
function WinterLeft() {
  return (
    <svg
      viewBox="0 0 260 250"
      className="block h-auto w-full overflow-visible opacity-90"
    >
      <defs>
        <linearGradient id="winterSnowLeft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.92" />
          <stop offset="75%" stopColor="#e0f2fe" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M-10 250 L-10 190 Q105 178 235 224 L235 250 Z"
        fill="url(#winterSnowLeft)"
      />

      {/* Pine behind snowman */}
      <polygon
        points="48,104 22,162 74,162"
        className="fill-slate-600/35 dark:fill-slate-300/20"
      />
      <polygon
        points="48,80 26,130 70,130"
        className="fill-slate-700/40 dark:fill-slate-200/25"
      />
      <path
        d="M48 80 L36 105 Q48 100 60 105 Z"
        className="fill-white/80 dark:fill-sky-100/50"
      />

      {/* Snowman */}
      <circle
        cx="116"
        cy="188"
        r="24"
        className="fill-white stroke-slate-300 dark:fill-slate-100 dark:stroke-slate-400"
        strokeWidth="1.5"
      />
      <circle
        cx="116"
        cy="152"
        r="18"
        className="fill-white stroke-slate-300 dark:fill-slate-100 dark:stroke-slate-400"
        strokeWidth="1.5"
      />
      <path
        d="M98 150 L75 134 M83 139 L77 127 M134 150 L158 135 M150 140 L157 129"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="text-amber-950/55 dark:text-stone-300/60"
      />
      <path
        d="M102 135 Q116 140 130 135 L130 141 Q116 146 102 141 Z"
        className="fill-sky-500"
      />
      <path
        d="M121 140 L121 157 Q124 159 127 157 L127 140 Z"
        className="fill-sky-500"
      />
      <circle
        cx="116"
        cy="122"
        r="13.5"
        className="fill-white stroke-slate-300 dark:fill-slate-100 dark:stroke-slate-400"
        strokeWidth="1.5"
      />
      <circle cx="111.5" cy="119.5" r="1.6" className="fill-slate-800" />
      <circle cx="120.5" cy="119.5" r="1.6" className="fill-slate-800" />
      <polygon points="116,122.5 127,124.5 116,126.5" className="fill-orange-500" />
      <path
        d="M112 128.5 Q116 131.5 120 128.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        className="text-slate-700"
      />
      <circle cx="116" cy="149" r="1.8" className="fill-slate-700" />
      <circle cx="116" cy="158" r="1.8" className="fill-slate-700" />
      <rect x="101" y="108" width="30" height="3.5" rx="1.75" className="fill-slate-800" />
      <rect x="106" y="93" width="20" height="15" rx="2" className="fill-slate-800" />
      <rect x="106" y="104" width="20" height="3.5" className="fill-sky-500" />
    </svg>
  );
}

function WinterRight() {
  return (
    <svg
      viewBox="0 0 260 250"
      className="block h-auto w-full overflow-visible opacity-90"
    >
      <defs>
        <linearGradient id="winterSnowRight" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.92" />
          <stop offset="75%" stopColor="#e0f2fe" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M25 250 Q155 178 270 190 L270 250 Z"
        fill="url(#winterSnowRight)"
      />

      <polygon
        points="196,126 162,196 230,196"
        className="fill-slate-600/35 dark:fill-slate-300/20"
      />
      <polygon
        points="196,96 168,156 224,156"
        className="fill-slate-700/40 dark:fill-slate-200/25"
      />
      <polygon
        points="196,68 174,118 218,118"
        className="fill-slate-600/45 dark:fill-slate-300/30"
      />
      <path
        d="M196 68 L183 96 Q196 90 209 96 Z"
        className="fill-white/85 dark:fill-sky-100/55"
      />
      <path
        d="M196 96 L180 128 Q196 121 212 128 Z"
        className="fill-white/75 dark:fill-sky-100/45"
      />

      <polygon
        points="146,136 124,196 168,196"
        className="fill-slate-600/30 dark:fill-slate-300/15"
      />
      <polygon
        points="146,110 128,160 164,160"
        className="fill-slate-700/35 dark:fill-slate-200/20"
      />
      <path
        d="M146 110 L136 132 Q146 127 156 132 Z"
        className="fill-white/80 dark:fill-sky-100/50"
      />
    </svg>
  );
}