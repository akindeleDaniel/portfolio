type ServiceKind = 'mvp' | 'web' | 'prototype' | 'mobile' | 'integrations'

// Original code-native artwork. Motion reveals connections, not decorative icons.
export default function ServiceIllustration({ kind }: { kind: ServiceKind }) {
  return (
    <svg
      className={`service-illustration illustration-${kind}`}
      viewBox="0 0 400 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {kind === 'mvp' && (
        <>
          <g className="scene-structure">
            <rect x="22" y="70" width="70" height="60" rx="9" />
            <path d="M40 90h34M40 103h22M40 116h29" />
          </g>
          <path className="scene-connection" d="M92 100h62m0 0-7-6m7 6-7 6" />
          <g className="scene-piece">
            <rect x="158" y="28" width="216" height="144" rx="8" />
            <path d="M158 52h216M176 41h2m8 0h2m8 0h2" />
            <rect className="scene-fill" x="176" y="70" width="66" height="82" rx="4" />
            <path d="M256 76h90m-90 14h58m-58 28h90m-90 14h66" />
            <rect className="scene-accent" x="256" y="144" width="64" height="6" rx="3" />
          </g>
        </>
      )}
      {kind === 'web' && (
        <>
          <g className="scene-structure">
            <rect x="22" y="32" width="226" height="140" rx="8" />
            <path d="M22 57h226M37 44h2m8 0h2m8 0h2" />
            <rect className="scene-fill" x="38" y="74" width="76" height="79" rx="4" />
            <path d="M129 81h92m-92 13h59m-59 18h92m-92 13h70" />
            <rect className="scene-accent" x="129" y="142" width="49" height="8" rx="3" />
          </g>
          <path className="scene-connection" d="M248 92h26v-27h20m-46 65h26v10h20" />
          <g className="scene-piece">
            <rect x="294" y="39" width="84" height="52" rx="6" />
            <rect x="294" y="116" width="84" height="52" rx="6" />
            <path d="M308 55h40m-40 13h54m-54 63h22m-22 13h54" />
            <path className="scene-accent" d="m350 150 6 6 10-13" />
          </g>
        </>
      )}
      {kind === 'prototype' && (
        <>
          <g className="scene-structure">
            <rect x="24" y="39" width="98" height="122" rx="6" strokeDasharray="5 4" />
            <path d="M39 57h66M39 74h42" />
            <rect x="39" y="91" width="66" height="42" rx="3" />
            <path d="m39 91 66 42m0-42-66 42" />
          </g>
          <path className="scene-connection" d="M122 100h29m98 0h29" />
          <g className="scene-piece">
            <rect x="151" y="39" width="98" height="122" rx="6" />
            <path d="M166 57h66M166 74h42" />
            <rect className="scene-fill" x="166" y="91" width="66" height="18" rx="3" />
            <rect className="scene-fill" x="166" y="121" width="66" height="18" rx="3" />
          </g>
          <g className="scene-result">
            <rect x="278" y="39" width="98" height="122" rx="6" />
            <path d="M293 57h66M293 74h42" />
            <rect className="scene-accent" x="293" y="99" width="66" height="18" rx="3" />
            <path className="scene-accent" d="m313 135 7 7 14-16" />
          </g>
        </>
      )}
      {kind === 'mobile' && (
        <>
          <g className="scene-structure">
            <rect x="42" y="29" width="83" height="148" rx="13" />
            <path d="M67 41h33M70 163h27" />
            <circle cx="83" cy="79" r="15" />
            <path d="M60 108h47m-47 12h34" />
            <rect className="scene-fill" x="60" y="136" width="47" height="10" rx="4" />
          </g>
          <path className="scene-connection" d="M125 101h29m88 0h29" />
          <g className="scene-piece">
            <rect x="158" y="18" width="84" height="161" rx="13" />
            <path d="M183 31h33M184 165h31M172 56h36" />
            <rect className="scene-fill" x="172" y="72" width="56" height="18" rx="3" />
            <rect className="scene-fill" x="172" y="99" width="56" height="18" rx="3" />
            <rect className="scene-accent" x="172" y="134" width="56" height="13" rx="4" />
          </g>
          <g className="scene-result">
            <rect x="275" y="29" width="83" height="148" rx="13" />
            <path d="M300 41h33M301 163h30" />
            <circle cx="317" cy="91" r="22" className="scene-fill" />
            <path className="scene-accent" d="m305 91 8 8 16-18" />
            <path d="M294 130h45m-36 10h27" />
          </g>
        </>
      )}
      {kind === 'integrations' && (
        <>
          <g className="scene-structure">
            <rect x="24" y="64" width="86" height="72" rx="7" />
            <path d="M40 85h53m-53 15h33m-33 15h45" />
          </g>
          <path className="scene-connection" d="M110 100h51m78 0h28v-42h23m-51 42h28v42h23" />
          <g className="scene-piece">
            <path d="m200 61 39 39-39 39-39-39z" className="scene-fill" />
            <path className="scene-accent" d="m188 100 8 8 17-18" />
          </g>
          <g className="scene-result">
            <rect x="290" y="35" width="86" height="46" rx="6" />
            <rect x="290" y="119" width="86" height="46" rx="6" />
            <path d="M306 50h53m-53 13h34m-34 70h53m-53 13h34" />
            <circle className="scene-accent" cx="367" cy="77" r="4" />
            <circle className="scene-accent" cx="367" cy="160" r="4" />
          </g>
        </>
      )}
    </svg>
  )
}
