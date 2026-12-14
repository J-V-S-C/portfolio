import type { BlueprintKind } from '@/content/portfolio';

export function SystemBlueprint({ kind, className = '' }: { kind: BlueprintKind; className?: string }) {
  if (kind === 'commerce-copilot') {
    return (
      <svg
        viewBox="0 0 800 450"
        role="img"
        aria-label="Commerce Copilot grounded AI tool-calling and automated quality gates architecture diagram"
        className={`w-full h-full block bg-alabaster ${className}`}
      >
        <defs>
          <pattern id="grid-commerce-light" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E5E0D6" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="450" fill="#F6F1E6" />
        <rect width="800" height="450" fill="url(#grid-commerce-light)" />

        <line x1="32" y1="56" x2="768" y2="56" stroke="#CDC2AC" strokeWidth="1" />
        <text x="32" y="38" fill="#141311" fontSize="11" fontFamily="monospace" fontWeight="600" letterSpacing="1.2">
          ARCHITECTURE // COMMERCE COPILOT: GROUNDED AI &amp; QUALITY GATES
        </text>
        <text x="768" y="38" textAnchor="end" fill="#524C42" fontSize="11" fontFamily="monospace">
          NEXT.JS · EXPRESS 5 · GEMINI · ZOD
        </text>

        {/* Left: Storefront & AI Drawer */}
        <rect x="36" y="88" width="184" height="206" fill="#FDFAF3" stroke="#CDC2AC" />
        <text x="52" y="114" fill="#9C7422" fontSize="10" fontFamily="monospace" fontWeight="600">
          01 STOREFRONT UI
        </text>
        <text x="52" y="135" fill="#141311" fontSize="14" fontFamily="sans-serif" fontWeight="600">
          Catalog &amp; Copilot
        </text>
        {['Hardware Catalog', 'Side-by-Side Compare', 'AI Shopping Drawer', 'Cart & Checkout'].map((item, i) => (
          <g key={item} transform={`translate(52, ${154 + i * 32})`}>
            <rect width="152" height="24" fill="#F6F1E6" stroke="#CDC2AC" />
            <text x="10" y="15.5" fill="#141311" fontSize="10" fontFamily="monospace">
              {item}
            </text>
          </g>
        ))}

        {/* Arrow 1 -> 2 */}
        <line x1="220" y1="190" x2="262" y2="190" stroke="#141311" strokeWidth="1.25" />

        {/* Center: Grounded AI Tool-Calling Boundary */}
        <rect x="262" y="88" width="276" height="206" fill="#FDFAF3" stroke="#141311" strokeWidth="1.5" />
        <text x="280" y="114" fill="#9C7422" fontSize="10" fontFamily="monospace" fontWeight="600">
          02 AI GUARDRAIL BOUNDARY
        </text>
        <text x="280" y="135" fill="#141311" fontSize="14" fontFamily="sans-serif" fontWeight="600">
          Schema-Validated Tool Calling
        </text>

        <rect x="280" y="152" width="240" height="40" fill="#F6F1E6" stroke="#CDC2AC" />
        <text x="294" y="169" fill="#141311" fontSize="10.5" fontFamily="monospace" fontWeight="600">
          Gemini Structured Intent
        </text>
        <text x="294" y="183" fill="#524C42" fontSize="9.5" fontFamily="monospace">
          Zod schema · Controlled search tools
        </text>

        <line x1="400" y1="192" x2="400" y2="206" stroke="#141311" strokeWidth="1.25" />

        <rect x="280" y="206" width="240" height="32" fill="#141311" />
        <text x="400" y="226" textAnchor="middle" fill="#E8CC80" fontSize="10" fontFamily="monospace" fontWeight="600">
          ZERO INVENTED PRICES OR STOCK
        </text>

        <line x1="400" y1="238" x2="400" y2="250" stroke="#141311" strokeWidth="1.25" />

        <rect x="280" y="250" width="240" height="30" fill="#F6F1E6" stroke="#CDC2AC" />
        <text x="400" y="269" textAnchor="middle" fill="#141311" fontSize="10" fontFamily="monospace">
          Verified Tradeoffs &amp; Cart Actions
        </text>

        {/* Arrow 2 -> 3 */}
        <line x1="538" y1="190" x2="580" y2="190" stroke="#141311" strokeWidth="1.25" />

        {/* Right: Backend & Data */}
        <rect x="580" y="88" width="184" height="206" fill="#FDFAF3" stroke="#CDC2AC" />
        <text x="596" y="114" fill="#9C7422" fontSize="10" fontFamily="monospace" fontWeight="600">
          03 CORE BACKEND
        </text>
        <text x="596" y="135" fill="#141311" fontSize="14" fontFamily="sans-serif" fontWeight="600">
          API &amp; PostgreSQL
        </text>
        {['Express + Prisma', 'Verified Stock & Price', 'Argon2 Auth & Admin', 'Vitest & Semgrep Gates'].map((item, i) => (
          <g key={item} transform={`translate(596, ${154 + i * 32})`}>
            <rect width="152" height="24" fill="#F6F1E6" stroke="#CDC2AC" />
            <text x="10" y="15.5" fill="#141311" fontSize="9.5" fontFamily="monospace">
              {item}
            </text>
          </g>
        ))}

        {/* Bottom Band: Automated Quality Gates */}
        <rect x="36" y="316" width="728" height="60" fill="#141311" />
        <text x="56" y="340" fill="#E8CC80" fontSize="10" fontFamily="monospace" fontWeight="600">
          04 AUTOMATED CI &amp; SECURITY QUALITY GATES
        </text>
        <text x="56" y="361" fill="#F6F1E6" fontSize="10.2" fontFamily="monospace">
          Biome Strict · Vitest Coverage · Semgrep SAST · Secret Scan · Actionlint · Shellcheck
        </text>

        <line x1="32" y1="398" x2="768" y2="398" stroke="#CDC2AC" strokeWidth="1" />
        <text x="32" y="422" fill="#524C42" fontSize="10.5" fontFamily="monospace">
          FULL-STACK AI COMMERCE · EXPRESS 5 + NEXT.JS + POSTGRESQL
        </text>
        <text x="768" y="422" textAnchor="end" fill="#141311" fontSize="10.5" fontFamily="monospace" fontWeight="600">
          TESTED · OBSERVABLE · GROUNDED
        </text>
      </svg>
    );
  }

  if (kind === 'nersec') {
    return (
      <svg
        viewBox="0 0 800 450"
        role="img"
        aria-label="NERSEC C++ MQTT and mTLS distributed access controller architecture diagram"
        className={`w-full h-full block bg-alabaster ${className}`}
      >
        <defs>
          <pattern id="grid-nersec-light" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E5E0D6" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="450" fill="#F6F1E6" />
        <rect width="800" height="450" fill="url(#grid-nersec-light)" />

        {/* Header */}
        <line x1="32" y1="56" x2="768" y2="56" stroke="#DDD8CE" strokeWidth="1" />
        <text x="32" y="38" fill="#141311" fontSize="11" fontFamily="monospace" fontWeight="600" letterSpacing="1.2">
          ARCHITECTURE // UFSM (NERSEC) PHYSICAL ACCESS CONTROLLER
        </text>
        <text x="768" y="38" textAnchor="end" fill="#59564E" fontSize="11" fontFamily="monospace">
          C++ · MQTT · mTLS · 100+ ESPs
        </text>

        {/* Left: Edge Fleet */}
        <rect x="36" y="96" width="170" height="256" fill="#FFFFFF" stroke="#DDD8CE" />
        <text x="52" y="122" fill="#141311" fontSize="10" fontFamily="monospace" fontWeight="600">
          01 EDGE DEVICES
        </text>
        <text x="52" y="143" fill="#161614" fontSize="14" fontFamily="sans-serif" fontWeight="600">
          100+ ESP Nodes
        </text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(52, ${166 + i * 42})`}>
            <rect width="138" height="28" fill="#F6F1E6" stroke="#DDD8CE" />
            <rect x="9" y="10" width="7" height="7" fill="#141311" />
            <text x="24" y="18" fill="#161614" fontSize="10" fontFamily="monospace">
              {i < 3 ? `RFID DOOR 0${i + 1}` : 'NODE N (100+)'}
            </text>
          </g>
        ))}

        {/* Connections Edge -> Core */}
        <g stroke="#141311" strokeWidth="1.25">
          <line x1="206" y1="180" x2="262" y2="210" />
          <line x1="206" y1="222" x2="262" y2="224" />
          <line x1="206" y1="264" x2="262" y2="238" />
          <line x1="206" y1="306" x2="262" y2="252" />
        </g>
        <text x="234" y="166" textAnchor="middle" fill="#59564E" fontSize="9.5" fontFamily="monospace">
          MQTT 5
        </text>
        <text x="234" y="179" textAnchor="middle" fill="#141311" fontSize="9.5" fontFamily="monospace" fontWeight="600">
          mTLS
        </text>

        {/* Center: C++ Core */}
        <rect x="262" y="96" width="276" height="256" fill="#FFFFFF" stroke="#141311" strokeWidth="1.5" />
        <text x="280" y="122" fill="#141311" fontSize="10" fontFamily="monospace" fontWeight="600">
          02 C++ RUNTIME
        </text>
        <text x="280" y="143" fill="#161614" fontSize="14" fontFamily="sans-serif" fontWeight="600">
          Producer-Consumer Core
        </text>

        <rect x="280" y="164" width="240" height="44" fill="#F6F1E6" stroke="#DDD8CE" />
        <text x="294" y="183" fill="#161614" fontSize="11" fontFamily="monospace" fontWeight="600">
          MQTT 5 Ingestion Thread
        </text>
        <text x="294" y="198" fill="#59564E" fontSize="10" fontFamily="monospace">
          OpenSSL SHA-256 · Non-blocking
        </text>

        <line x1="400" y1="208" x2="400" y2="226" stroke="#141311" strokeWidth="1.25" />

        <rect x="280" y="226" width="240" height="34" fill="#141311" />
        <text x="400" y="247" textAnchor="middle" fill="#F6F1E6" fontSize="10" fontFamily="monospace">
          BOUNDED WORK QUEUE
        </text>

        <line x1="400" y1="260" x2="400" y2="278" stroke="#141311" strokeWidth="1.25" />

        <rect x="280" y="278" width="240" height="56" fill="#F6F1E6" stroke="#DDD8CE" />
        <text x="294" y="298" fill="#161614" fontSize="11" fontFamily="monospace" fontWeight="600">
          Consumer Worker Pool
        </text>
        <text x="294" y="315" fill="#59564E" fontSize="10" fontFamily="monospace">
          thread_local MySQL C API
        </text>

        {/* Right: OTA + MySQL */}
        <line x1="538" y1="170" x2="590" y2="170" stroke="#141311" strokeWidth="1.25" />
        <line x1="538" y1="302" x2="590" y2="302" stroke="#141311" strokeWidth="1.25" />

        <rect x="590" y="96" width="174" height="120" fill="#FFFFFF" stroke="#DDD8CE" />
        <text x="606" y="122" fill="#141311" fontSize="10" fontFamily="monospace" fontWeight="600">
          03 OPERATIONS
        </text>
        <text x="606" y="144" fill="#161614" fontSize="13.5" fontFamily="sans-serif" fontWeight="600">
          OTA &amp; Docker Lab
        </text>
        <text x="606" y="170" fill="#59564E" fontSize="10.5" fontFamily="monospace">
          Remote OTA updates
        </text>
        <text x="606" y="188" fill="#141311" fontSize="10.5" fontFamily="monospace" fontWeight="600">
          Onboarding: 30m → 10s
        </text>

        <rect x="590" y="232" width="174" height="120" fill="#FFFFFF" stroke="#DDD8CE" />
        <text x="606" y="258" fill="#141311" fontSize="10" fontFamily="monospace" fontWeight="600">
          04 PERSISTENCE
        </text>
        <text x="606" y="280" fill="#161614" fontSize="13.5" fontFamily="sans-serif" fontWeight="600">
          MySQL Access DB
        </text>
        <text x="606" y="306" fill="#59564E" fontSize="10.5" fontFamily="monospace">
          Prepared statements
        </text>
        <text x="606" y="324" fill="#59564E" fontSize="10.5" fontFamily="monospace">
          Container boot &lt;2s
        </text>

        <line x1="32" y1="392" x2="768" y2="392" stroke="#DDD8CE" strokeWidth="1" />
        <text x="32" y="418" fill="#59564E" fontSize="10.5" fontFamily="monospace">
          UFSM · NERSEC RESEARCH LAB · OCT–DEC 2025
        </text>
        <text x="768" y="418" textAnchor="end" fill="#141311" fontSize="10.5" fontFamily="monospace" fontWeight="600">
          HEADLESS DISTRIBUTED ACCESS ENGINE
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 800 450"
      role="img"
      aria-label="CtGrana offline-first React Native, Zod, and SQLite WAL architecture diagram"
      className={`w-full h-full block bg-alabaster ${className}`}
    >
      <defs>
        <pattern id="grid-ctgrana-light" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E5E0D6" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="450" fill="#F6F1E6" />
      <rect width="800" height="450" fill="url(#grid-ctgrana-light)" />

      <line x1="32" y1="56" x2="768" y2="56" stroke="#DDD8CE" strokeWidth="1" />
      <text x="32" y="38" fill="#141311" fontSize="11" fontFamily="monospace" fontWeight="600" letterSpacing="1.2">
        ARCHITECTURE // CTGRANA OFFLINE-FIRST FINANCE APP
      </text>
      <text x="768" y="38" textAnchor="end" fill="#59564E" fontSize="11" fontFamily="monospace">
        REACT NATIVE · SQLITE WAL · ZOD
      </text>

      {/* Layer 1 */}
      <rect x="64" y="88" width="672" height="72" fill="#FFFFFF" stroke="#DDD8CE" />
      <text x="86" y="114" fill="#141311" fontSize="10" fontFamily="monospace" fontWeight="600">
        01 MOBILE INTERFACE · REACT NATIVE / EXPO + TYPESCRIPT
      </text>
      <text x="86" y="139" fill="#161614" fontSize="14" fontFamily="sans-serif" fontWeight="600">
        Bilingual Personal Finance Views (Portuguese pt-BR &amp; English)
      </text>

      <line x1="400" y1="160" x2="400" y2="188" stroke="#141311" strokeWidth="1.25" />

      {/* Layer 2 */}
      <rect x="64" y="188" width="320" height="82" fill="#FFFFFF" stroke="#141311" />
      <text x="86" y="214" fill="#141311" fontSize="10" fontFamily="monospace" fontWeight="600">
        02 INPUT VALIDATION
      </text>
      <text x="86" y="236" fill="#161614" fontSize="14" fontFamily="sans-serif" fontWeight="600">
        Zod Schema Boundaries
      </text>
      <text x="86" y="256" fill="#59564E" fontSize="10.5" fontFamily="monospace">
        Validates every transaction before write
      </text>

      <rect x="416" y="188" width="320" height="82" fill="#FFFFFF" stroke="#141311" />
      <text x="438" y="214" fill="#141311" fontSize="10" fontFamily="monospace" fontWeight="600">
        03 ACCOUNTING MODEL
      </text>
      <text x="438" y="236" fill="#161614" fontSize="14" fontFamily="sans-serif" fontWeight="600">
        Integer-Cent Arithmetic
      </text>
      <text x="438" y="256" fill="#59564E" fontSize="10.5" fontFamily="monospace">
        Eliminates floating-point rounding drift
      </text>

      <line x1="224" y1="270" x2="224" y2="298" stroke="#141311" strokeWidth="1.25" />
      <line x1="576" y1="270" x2="576" y2="298" stroke="#141311" strokeWidth="1.25" />

      {/* Layer 3 */}
      <rect x="64" y="298" width="672" height="70" fill="#141311" />
      <text x="86" y="324" fill="#EFECE4" fontSize="10" fontFamily="monospace">
        04 ON-DEVICE STORAGE
      </text>
      <text x="86" y="349" fill="#FFFFFF" fontSize="14" fontFamily="sans-serif" fontWeight="600">
        SQLite (WAL Mode) · Full Offline Operation With Zero Cloud Dependency
      </text>

      <line x1="32" y1="396" x2="768" y2="396" stroke="#DDD8CE" strokeWidth="1" />
      <text x="32" y="422" fill="#59564E" fontSize="10.5" fontFamily="monospace">
        NATIVE MOBILE BUILD · ANDROID &amp; IOS (EXPO)
      </text>
      <text x="768" y="422" textAnchor="end" fill="#141311" fontSize="10.5" fontFamily="monospace" fontWeight="600">
        LOCAL-FIRST · INTEGER-CENT ACCURACY
      </text>
    </svg>
  );
}
