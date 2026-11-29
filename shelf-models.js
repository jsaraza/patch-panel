// Isometric project specimens, drawn in a shared 148 × 100 view box.
// Each model has a fixed chassis and one movable part.
(() => {
  const models = {
    soc: `<path fill="var(--shadow)" stroke="none" d="M60 48.1 127 74.9 76 95.3 9 68.5Z"/>
      <path fill="var(--top)" d="M64 33.7 126 58.5 85 74.9 23 50.1Z"/>
      <path fill="var(--shell)" d="M23 59.6 85 84.4 85 74.9 23 50.1Z"/>
      <path fill="var(--side)" d="M126 68 85 84.4 85 74.9 126 58.5Z"/>
      <path fill="none" stroke-width="1" d="M27 58.6 51.2 68.3"/>
      <path fill="none" stroke-width="1" d="M27 55.9 51.2 65.5"/>
      <path fill="var(--copper)" d="M75 77.8 78 79 78 77.3 75 76.1Z"/>
      <path fill="var(--top)" d="M64 22.6 126 47.4 85 63.8 23 39Z"/>
      <path fill="var(--shell)" d="M23 48.4 85 73.2 85 63.8 23 39Z"/>
      <path fill="var(--side)" d="M126 56.8 85 73.2 85 63.8 126 47.4Z"/>
      <path fill="none" stroke-width="1" d="M27 47.4 51.2 57.1"/>
      <path fill="none" stroke-width="1" d="M27 44.7 51.2 54.4"/>
      <path fill="var(--copper)" d="M75 66.6 78 67.8 78 66.1 75 64.9Z"/>
      <path fill="var(--top)" d="M64 11.4 126 36.2 85 52.6 23 27.8Z"/>
      <path fill="var(--shell)" d="M23 37.2 85 62 85 52.6 23 27.8Z"/>
      <path fill="var(--side)" d="M126 45.6 85 62 85 52.6 126 36.2Z"/>
      <path fill="none" stroke-width="1" d="M27 36.3 51.2 45.9"/>
      <path fill="none" stroke-width="1" d="M27 33.5 51.2 43.2"/>
      <path fill="var(--copper)" d="M75 55.5 78 56.7 78 54.9 75 53.7Z"/>
      <path fill="none" stroke-width="1.2" d="M67 21.4 57 25.4"/>
      <path fill="none" stroke-width="1.2" d="M73 23.8 63 27.8"/>
      <path fill="none" stroke-width="1.2" d="M79 26.2 69 30.2"/>
      <path fill="none" stroke-width="1.2" d="M85 28.6 75 32.6"/>
      <path fill="none" stroke-width="1.2" d="M91 31 81 35"/>
      <g class="model-part">
        <path fill="var(--copper)" d="M57 52.6 81 62.2 77 63.8 53 54.2Z"/>
        <path fill="var(--copper)" d="M53 60.2 77 69.8 77 63.8 53 54.2Z"/>
        <path fill="var(--side)" d="M81 68.2 77 69.8 77 63.8 81 62.2Z"/>
        <path fill="none" stroke-width="1.4" d="M57 58.4 71 64"/>
      </g>`,
    ad: `<path fill="var(--shadow)" stroke="none" d="M56 46.5 127 74.9 81 93.3 10 64.9Z"/>
      <path fill="none" stroke="var(--copper)" stroke-width="2.7" d="M51 64.3 35 69.9 57 78.7 74 72.7"/>
      <path fill="var(--top)" d="M54 7.9 79 17.9 53 28.3 28 18.3Z"/>
      <path fill="var(--shell)" d="M28 54.4 53 64.4 53 28.3 28 18.3Z"/>
      <path fill="var(--side)" d="M79 54 53 64.4 53 28.3 79 17.9Z"/>
      <path fill="none" stroke-width="1" d="M31 32.4 48 39.2"/>
      <path fill="none" stroke-width="1" d="M31 29.6 48 36.4"/>
      <path fill="none" stroke-width="1" d="M31 26.9 48 33.7"/>
      <path fill="var(--screen)" d="M32 50 49 56.8 49 48.2 32 41.4Z"/>
      <path fill="var(--copper)" d="M33 53.8 36 55 36 53.3 33 52.1Z"/>
      <path fill="var(--shell)" d="M83 60.2 108 70.2 90 77.4 65 67.4Z"/>
      <path fill="var(--side)" d="M65 70 90 80 90 77.4 65 67.4Z"/>
      <path fill="var(--screen)" d="M108 72.8 90 80 90 77.4 108 70.2Z"/>
      <path fill="var(--shell)" d="M86 56.8 94 60 87 62.8 79 59.6Z"/>
      <path fill="var(--side)" d="M79 68.2 87 71.4 87 62.8 79 59.6Z"/>
      <path fill="var(--screen)" d="M94 68.6 87 71.4 87 62.8 94 60Z"/>
      <path fill="var(--top)" d="M81 26.9 116 40.9 108 44.1 73 30.1Z"/>
      <path fill="var(--shell)" d="M73 53.3 108 67.3 108 44.1 73 30.1Z"/>
      <path fill="var(--side)" d="M116 64.1 108 67.3 108 44.1 116 40.9Z"/>
      <path fill="var(--screen)" d="M76 51.9 105 63.5 105 45.4 76 33.8Z"/>
      <path fill="var(--top)" d="M67 68.3 96 79.9 87 83.5 58 71.9Z"/>
      <path fill="var(--shell)" d="M58 73.6 87 85.2 87 83.5 58 71.9Z"/>
      <path fill="var(--side)" d="M96 81.6 87 85.2 87 83.5 96 79.9Z"/>
      <path fill="none" stroke-width="0.75" d="M68 70.3 89 78.7"/>
      <path fill="none" stroke-width="0.75" d="M66 71.1 87 79.5"/>
      <path fill="none" stroke-width="0.75" d="M64 71.9 85 80.3"/>
      <g class="model-part">
        <path fill="none" stroke="var(--trace)" stroke-width="1.7" d="M80 43.2 84 47.4 80 48.3"/>
        <path fill="none" stroke="var(--trace)" stroke-width="2" d="M87 52 94 54.8"/>
      </g>`,
    tickets: `<path fill="var(--shadow)" stroke="none" d="M60 48.1 122 72.9 76 91.3 14 66.5Z"/>
      <path fill="var(--top)" d="M62 41.3 117 63.3 77 79.3 22 57.3Z"/>
      <path fill="var(--shell)" d="M22 61.6 77 83.6 77 79.3 22 57.3Z"/>
      <path fill="var(--side)" d="M117 67.6 77 83.6 77 79.3 117 63.3Z"/>
      <path fill="var(--top)" d="M62 31 65 32.2 25 48.2 22 47Z"/>
      <path fill="var(--shell)" d="M22 57.3 25 58.5 25 48.2 22 47Z"/>
      <path fill="var(--side)" d="M65 42.5 25 58.5 25 48.2 65 32.2Z"/>
      <path fill="var(--top)" d="M65 32.2 117 53 114 54.2 62 33.4Z"/>
      <path fill="var(--shell)" d="M62 43.7 114 64.5 114 54.2 62 33.4Z"/>
      <path fill="var(--side)" d="M117 63.3 114 64.5 114 54.2 117 53Z"/>
      <path fill="var(--top)" d="M63 43.1 107 60.7 77 72.7 33 55.1Z"/>
      <path fill="var(--shell)" d="M33 56.8 77 74.4 77 72.7 33 55.1Z"/>
      <path fill="var(--side)" d="M107 62.4 77 74.4 77 72.7 107 60.7Z"/>
      <path fill="var(--top)" d="M63 39.7 107 57.3 77 69.3 33 51.7Z"/>
      <path fill="var(--shell)" d="M33 53.4 77 71 77 69.3 33 51.7Z"/>
      <path fill="var(--side)" d="M107 59 77 71 77 69.3 107 57.3Z"/>
      <path fill="var(--top)" d="M113 54 117 55.6 77 71.6 73 70Z"/>
      <path fill="var(--shell)" d="M73 78.6 77 80.2 77 71.6 73 70Z"/>
      <path fill="var(--side)" d="M117 64.2 77 80.2 77 71.6 117 55.6Z"/>
      <path fill="var(--copper)" d="M22 59 77 81 77 75.9 22 53.9Z"/>
      <g class="model-part">
        <path fill="var(--top)" d="M65 32.1 110 50.1 80 62.1 35 44.1Z"/>
        <path fill="var(--shell)" d="M35 45.8 80 63.8 80 62.1 35 44.1Z"/>
        <path fill="var(--side)" d="M110 51.8 80 63.8 80 62.1 110 50.1Z"/>
        <path fill="var(--copper)" d="M65 35.3 74 38.9 68 41.3 59 37.7Z"/>
        <path fill="none" stroke-width="1.1" d="M76 41.3 94 48.5"/>
        <path fill="none" stroke-width="1.1" d="M56 40.5 88 53.3"/>
        <path fill="none" stroke-width="1.1" d="M51 42.5 75 52.1"/>
      </g>`,
    grc: `<path fill="var(--shadow)" stroke="none" d="M69 46.9 123 68.5 67 90.9 13 69.3Z"/>
      <path fill="var(--board)" d="M70 37.2 121 57.6 71 77.6 20 57.2Z"/>
      <path fill="var(--screen)" d="M20 62.4 71 82.8 71 77.6 20 57.2Z"/>
      <path fill="var(--side)" d="M121 62.8 71 82.8 71 77.6 121 57.6Z"/>
      <path fill="var(--top)" d="M72 37 115 54.2 71 71.8 28 54.6Z"/>
      <path fill="var(--shell)" d="M28 57.2 71 74.4 71 71.8 28 54.6Z"/>
      <path fill="var(--side)" d="M115 56.8 71 74.4 71 71.8 115 54.2Z"/>
      <path fill="var(--board)" d="M70 32.9 76 35.3 26 55.3 20 52.9Z"/>
      <path fill="var(--screen)" d="M20 55.5 26 57.9 26 55.3 20 52.9Z"/>
      <path fill="var(--side)" d="M76 37.9 26 57.9 26 55.3 76 35.3Z"/>
      <g class="model-part">
        <path fill="var(--top)" d="M75 36.1 117 52.9 76 69.3 34 52.5Z"/>
        <path fill="var(--shell)" d="M34 53.7 76 70.5 76 69.3 34 52.5Z"/>
        <path fill="var(--side)" d="M117 54.1 76 70.5 76 69.3 117 52.9Z"/>
        <path fill="var(--top)" d="M70 42.1 75 44.1 70 46.1 65 44.1Z"/>
        <path fill="none" stroke="var(--screen)" stroke-width="1.4" d="M68 42.9 68 44.5 78 43.7"/>
        <path fill="none" stroke-width="1" d="M78 46.9 96 54.1"/>
        <path fill="var(--top)" d="M59 46.5 64 48.5 59 50.5 54 48.5Z"/>
        <path fill="none" stroke="var(--screen)" stroke-width="1.4" d="M57 47.3 57 48.9 67 48.1"/>
        <path fill="none" stroke-width="1" d="M67 51.3 85 58.5"/>
        <path fill="var(--top)" d="M48 50.9 53 52.9 48 54.9 43 52.9Z"/>
        <path fill="none" stroke="var(--screen)" stroke-width="1.4" d="M46 51.7 46 53.3 56 52.5"/>
        <path fill="none" stroke-width="1" d="M56 55.7 74 62.9"/>
        <path fill="none" stroke="var(--model-ink)" stroke-width="2" d="M64 38.6 65 33 69 32 73 36.2 73 39.2"/>
        <path fill="none" stroke="var(--model-ink)" stroke-width="2" d="M36 49.8 37 44.2 41 43.2 45 47.4 45 50.4"/>
      </g>`,
    lambda: `<path fill="var(--shadow)" stroke="none" d="M65 48.5 123 71.7 75 90.9 17 67.7Z"/>
      <path fill="var(--shell)" d="M33 58.6 36 59.8 26 63.8 23 62.6Z"/>
      <path fill="var(--side)" d="M23 65.1 26 66.3 26 63.8 23 62.6Z"/>
      <path fill="var(--screen)" d="M36 62.3 26 66.3 26 63.8 36 59.8Z"/>
      <path fill="var(--shell)" d="M115 63.4 124 67 121 68.2 112 64.6Z"/>
      <path fill="var(--side)" d="M112 67.1 121 70.7 121 68.2 112 64.6Z"/>
      <path fill="var(--screen)" d="M124 69.5 121 70.7 121 68.2 124 67Z"/>
      <path fill="var(--shell)" d="M41 61.8 44 63 34 67 31 65.8Z"/>
      <path fill="var(--side)" d="M31 68.3 34 69.5 34 67 31 65.8Z"/>
      <path fill="var(--screen)" d="M44 65.5 34 69.5 34 67 44 63Z"/>
      <path fill="var(--shell)" d="M108 66.2 117 69.8 114 71 105 67.4Z"/>
      <path fill="var(--side)" d="M105 69.9 114 73.5 114 71 105 67.4Z"/>
      <path fill="var(--screen)" d="M117 72.3 114 73.5 114 71 117 69.8Z"/>
      <path fill="var(--shell)" d="M49 65 52 66.2 42 70.2 39 69Z"/>
      <path fill="var(--side)" d="M39 71.5 42 72.7 42 70.2 39 69Z"/>
      <path fill="var(--screen)" d="M52 68.7 42 72.7 42 70.2 52 66.2Z"/>
      <path fill="var(--shell)" d="M101 69 110 72.6 107 73.8 98 70.2Z"/>
      <path fill="var(--side)" d="M98 72.7 107 76.3 107 73.8 98 70.2Z"/>
      <path fill="var(--screen)" d="M110 75.1 107 76.3 107 73.8 110 72.6Z"/>
      <path fill="var(--shell)" d="M57 68.2 60 69.4 50 73.4 47 72.2Z"/>
      <path fill="var(--side)" d="M47 74.7 50 75.9 50 73.4 47 72.2Z"/>
      <path fill="var(--screen)" d="M60 71.9 50 75.9 50 73.4 60 69.4Z"/>
      <path fill="var(--shell)" d="M94 71.8 103 75.4 100 76.6 91 73Z"/>
      <path fill="var(--side)" d="M91 75.5 100 79.1 100 76.6 91 73Z"/>
      <path fill="var(--screen)" d="M103 77.9 100 79.1 100 76.6 103 75.4Z"/>
      <path fill="var(--shell)" d="M65 71.4 68 72.6 58 76.6 55 75.4Z"/>
      <path fill="var(--side)" d="M55 77.9 58 79.1 58 76.6 55 75.4Z"/>
      <path fill="var(--screen)" d="M68 75.1 58 79.1 58 76.6 68 72.6Z"/>
      <path fill="var(--shell)" d="M87 74.6 96 78.2 93 79.4 84 75.8Z"/>
      <path fill="var(--side)" d="M84 78.3 93 81.9 93 79.4 84 75.8Z"/>
      <path fill="var(--screen)" d="M96 80.7 93 81.9 93 79.4 96 78.2Z"/>
      <path fill="var(--shell)" d="M73 74.6 76 75.8 66 79.8 63 78.6Z"/>
      <path fill="var(--side)" d="M63 81.1 66 82.3 66 79.8 63 78.6Z"/>
      <path fill="var(--screen)" d="M76 78.3 66 82.3 66 79.8 76 75.8Z"/>
      <path fill="var(--shell)" d="M80 77.4 89 81 86 82.2 77 78.6Z"/>
      <path fill="var(--side)" d="M77 81.1 86 84.7 86 82.2 77 78.6Z"/>
      <path fill="var(--screen)" d="M89 83.5 86 84.7 86 82.2 89 81Z"/>
      <path fill="var(--board)" d="M67 31.6 123 54 80 71.2 24 48.8Z"/>
      <path fill="var(--screen)" d="M24 57.4 80 79.8 80 71.2 24 48.8Z"/>
      <path fill="var(--side)" d="M123 62.6 80 79.8 80 71.2 123 54Z"/>
      <path fill="var(--shell)" d="M69 34.5 104 48.5 78 58.9 43 44.9Z"/>
      <path fill="var(--side)" d="M43 49.2 78 63.2 78 58.9 43 44.9Z"/>
      <path fill="var(--screen)" d="M104 52.8 78 63.2 78 58.9 104 48.5Z"/>
      <g class="model-part">
        <path fill="var(--copper)" d="M70 30.4 99 42 76 51.2 47 39.6Z"/>
        <path fill="var(--copper)" d="M47 43.1 76 54.7 76 51.2 47 39.6Z"/>
        <path fill="var(--side)" d="M99 45.5 76 54.7 76 51.2 99 42Z"/>
        <path fill="none" stroke="var(--model-ink)" stroke-width="2.4" d="M72 34.4 77 36.4 69 44.4 73 46"/>
        <path fill="none" stroke="var(--model-ink)" stroke-width="2.4" d="M73 40.4 59 41.2"/>
      </g>`,
    cloudtrail: `<path fill="var(--shadow)" stroke="none" d="M68 48.1 124 70.5 72 91.3 16 68.9Z"/>
      <path fill="var(--top)" d="M66 43 114 62.2 73 78.6 25 59.4Z"/>
      <path fill="var(--shell)" d="M25 61.1 73 80.3 73 78.6 25 59.4Z"/>
      <path fill="var(--side)" d="M114 63.9 73 80.3 73 78.6 114 62.2Z"/>
      <path fill="var(--top)" d="M70 38.7 118 57.9 77 74.3 29 55.1Z"/>
      <path fill="var(--shell)" d="M29 56.8 77 76 77 74.3 29 55.1Z"/>
      <path fill="var(--side)" d="M118 59.6 77 76 77 74.3 118 57.9Z"/>
      <path fill="var(--top)" d="M69 32.4 117 51.6 76 68 28 48.8Z"/>
      <path fill="var(--shell)" d="M28 50.5 76 69.7 76 68 28 48.8Z"/>
      <path fill="var(--side)" d="M117 53.3 76 69.7 76 68 117 51.6Z"/>
      <path fill="var(--copper)" d="M69 37.2 80 41.6 75 43.6 64 39.2Z"/>
      <path fill="none" stroke-width="1" d="M59 41.2 91 54"/>
      <path fill="none" stroke-width="1" d="M53 43.6 85 56.4"/>
      <path fill="none" stroke-width="1" d="M47 46 79 58.8"/>
      <path fill="none" stroke-width="1" d="M41 48.4 73 61.2"/>
      <g class="model-part">
        <path fill="var(--side)" d="M106 54.9 101.3 56.2 95.9 56.9 90.1 56.9 84.7 56.2 80 54.9 76.6 53 74.8 50.8 74.8 48.5 76.6 46.3 80 44.5 84.7 43.1 90.1 42.4 95.9 42.4 101.3 43.1 106 44.5 109.4 46.3 111.2 48.5 111.2 50.8 109.4 53Z"/>
        <path fill="var(--copper)" d="M106 52.3 101.3 53.6 95.9 54.3 90.1 54.3 84.7 53.6 80 52.3 76.6 50.4 74.8 48.2 74.8 45.9 76.6 43.7 80 41.9 84.7 40.5 90.1 39.8 95.9 39.8 101.3 40.5 106 41.9 109.4 43.7 111.2 45.9 111.2 48.2 109.4 50.4Z"/>
        <path fill="var(--board)" d="M102 50.7 98.8 51.6 95 52.1 91 52.1 87.2 51.6 84 50.7 81.7 49.4 80.4 47.9 80.4 46.3 81.7 44.8 84 43.5 87.2 42.5 91 42.1 95 42.1 98.8 42.5 102 43.5 104.3 44.8 105.6 46.3 105.6 47.9 104.3 49.4Z"/>
        <path fill="none" stroke="var(--trace)" stroke-width="1.5" d="M88 45.1 98 45.1"/>
        <path fill="none" stroke="var(--model-ink)" stroke-width="4" d="M99 55.2 103 62.4"/>
      </g>`,
    hardware: `<path fill="var(--shadow)" stroke="none" d="M57 46.9 125 74.1 88 88.9 20 61.7Z"/>
      <path fill="var(--board)" d="M55 38.1 121 64.5 89 77.3 23 50.9Z"/>
      <path fill="var(--screen)" d="M23 53 89 79.4 89 77.3 23 50.9Z"/>
      <path fill="var(--side)" d="M121 66.6 89 79.4 89 77.3 121 64.5Z"/>
      <path fill="var(--shell)" d="M33 52.8 35 53.6 30 55.6 28 54.8Z"/>
      <path fill="var(--side)" d="M28 60.9 30 61.7 30 55.6 28 54.8Z"/>
      <path fill="var(--screen)" d="M35 59.7 30 61.7 30 55.6 35 53.6Z"/>
      <path fill="var(--copper)" d="M61 42.1 63.8 43.2 61 44.3 58.2 43.2Z"/>
      <path fill="var(--shell)" d="M40 55.6 42 56.4 37 58.4 35 57.6Z"/>
      <path fill="var(--side)" d="M35 63.7 37 64.5 37 58.4 35 57.6Z"/>
      <path fill="var(--screen)" d="M42 62.5 37 64.5 37 58.4 42 56.4Z"/>
      <path fill="var(--copper)" d="M68 44.9 70.8 46 68 47.1 65.2 46Z"/>
      <path fill="var(--shell)" d="M47 58.4 49 59.2 44 61.2 42 60.4Z"/>
      <path fill="var(--side)" d="M42 66.5 44 67.3 44 61.2 42 60.4Z"/>
      <path fill="var(--screen)" d="M49 65.3 44 67.3 44 61.2 49 59.2Z"/>
      <path fill="var(--copper)" d="M75 47.7 77.8 48.8 75 49.9 72.2 48.8Z"/>
      <path fill="var(--shell)" d="M54 61.2 56 62 51 64 49 63.2Z"/>
      <path fill="var(--side)" d="M49 69.3 51 70.1 51 64 49 63.2Z"/>
      <path fill="var(--screen)" d="M56 68.1 51 70.1 51 64 56 62Z"/>
      <path fill="var(--copper)" d="M82 50.5 84.8 51.6 82 52.7 79.2 51.6Z"/>
      <path fill="var(--shell)" d="M61 64 63 64.8 58 66.8 56 66Z"/>
      <path fill="var(--side)" d="M56 72.1 58 72.9 58 66.8 56 66Z"/>
      <path fill="var(--screen)" d="M63 70.9 58 72.9 58 66.8 63 64.8Z"/>
      <path fill="var(--copper)" d="M89 53.3 91.8 54.4 89 55.5 86.2 54.4Z"/>
      <path fill="var(--shell)" d="M68 66.8 70 67.6 65 69.6 63 68.8Z"/>
      <path fill="var(--side)" d="M63 74.9 65 75.7 65 69.6 63 68.8Z"/>
      <path fill="var(--screen)" d="M70 73.7 65 75.7 65 69.6 70 67.6Z"/>
      <path fill="var(--copper)" d="M96 56.1 98.8 57.2 96 58.3 93.2 57.2Z"/>
      <path fill="var(--shell)" d="M75 69.6 77 70.4 72 72.4 70 71.6Z"/>
      <path fill="var(--side)" d="M70 77.7 72 78.5 72 72.4 70 71.6Z"/>
      <path fill="var(--screen)" d="M77 76.5 72 78.5 72 72.4 77 70.4Z"/>
      <path fill="var(--copper)" d="M103 58.9 105.8 60 103 61.1 100.2 60Z"/>
      <path fill="var(--shell)" d="M82 72.4 84 73.2 79 75.2 77 74.4Z"/>
      <path fill="var(--side)" d="M77 80.5 79 81.3 79 75.2 77 74.4Z"/>
      <path fill="var(--screen)" d="M84 79.3 79 81.3 79 75.2 84 73.2Z"/>
      <path fill="var(--copper)" d="M110 61.7 112.8 62.8 110 63.9 107.2 62.8Z"/>
      <path fill="var(--shell)" d="M104 58 118 63.7 104 69.2 90 63.7Z"/>
      <path fill="var(--side)" d="M90 69.7 104 75.3 104 69.2 90 63.7Z"/>
      <path fill="var(--screen)" d="M118 69.7 104 75.3 104 69.2 118 63.7Z"/>
      <path fill="var(--screen)" d="M91 68.8 101 72.8 101 70.2 91 66.2Z"/>
      <path fill="var(--screen)" d="M49 42.9 65 49.3 48 56.1 32 49.7Z"/>
      <path fill="none" stroke="var(--copper)" stroke-width="1.4" d="M48 44.9 51 46.1 40 50.5 44 52.1 55 47.7 59 49.3"/>
      <g class="model-part">
        <path fill="var(--top)" d="M70 43.2 96 53.6 79 60.4 53 50Z"/>
        <path fill="var(--shell)" d="M53 53.4 79 63.8 79 60.4 53 50Z"/>
        <path fill="var(--side)" d="M96 57 79 63.8 79 60.4 96 53.6Z"/>
        <path fill="var(--side)" d="M73 46.8 86 52 84 52.8 71 47.6Z"/>
      </g>`,
    pi: `<path fill="var(--shadow)" stroke="none" d="M53 46.1 125 74.9 82 92.1 10 63.3Z"/>
      <path fill="var(--board)" d="M59 37.3 127 64.5 89 79.7 21 52.5Z"/>
      <path fill="var(--screen)" d="M21 54.6 89 81.8 89 79.7 21 52.5Z"/>
      <path fill="var(--side)" d="M127 66.6 89 81.8 89 79.7 127 64.5Z"/>
      <path fill="var(--shell)" d="M63 37 65 37.8 60 39.8 58 39Z"/>
      <path fill="var(--side)" d="M58 42.5 60 43.3 60 39.8 58 39Z"/>
      <path fill="var(--screen)" d="M65 41.3 60 43.3 60 39.8 65 37.8Z"/>
      <path fill="var(--shell)" d="M67 38.6 69 39.4 64 41.4 62 40.6Z"/>
      <path fill="var(--side)" d="M62 44.1 64 44.9 64 41.4 62 40.6Z"/>
      <path fill="var(--screen)" d="M69 42.9 64 44.9 64 41.4 69 39.4Z"/>
      <path fill="var(--shell)" d="M71 40.2 73 41 68 43 66 42.2Z"/>
      <path fill="var(--side)" d="M66 45.7 68 46.5 68 43 66 42.2Z"/>
      <path fill="var(--screen)" d="M73 44.5 68 46.5 68 43 73 41Z"/>
      <path fill="var(--shell)" d="M75 41.8 77 42.6 72 44.6 70 43.8Z"/>
      <path fill="var(--side)" d="M70 47.3 72 48.1 72 44.6 70 43.8Z"/>
      <path fill="var(--screen)" d="M77 46.1 72 48.1 72 44.6 77 42.6Z"/>
      <path fill="var(--shell)" d="M79 43.4 81 44.2 76 46.2 74 45.4Z"/>
      <path fill="var(--side)" d="M74 48.9 76 49.7 76 46.2 74 45.4Z"/>
      <path fill="var(--screen)" d="M81 47.7 76 49.7 76 46.2 81 44.2Z"/>
      <path fill="var(--shell)" d="M83 45 85 45.8 80 47.8 78 47Z"/>
      <path fill="var(--side)" d="M78 50.5 80 51.3 80 47.8 78 47Z"/>
      <path fill="var(--screen)" d="M85 49.3 80 51.3 80 47.8 85 45.8Z"/>
      <path fill="var(--shell)" d="M87 46.6 89 47.4 84 49.4 82 48.6Z"/>
      <path fill="var(--side)" d="M82 52.1 84 52.9 84 49.4 82 48.6Z"/>
      <path fill="var(--screen)" d="M89 50.9 84 52.9 84 49.4 89 47.4Z"/>
      <path fill="var(--shell)" d="M91 48.2 93 49 88 51 86 50.2Z"/>
      <path fill="var(--side)" d="M86 53.7 88 54.5 88 51 86 50.2Z"/>
      <path fill="var(--screen)" d="M93 52.5 88 54.5 88 51 93 49Z"/>
      <path fill="var(--shell)" d="M95 49.8 97 50.6 92 52.6 90 51.8Z"/>
      <path fill="var(--side)" d="M90 55.3 92 56.1 92 52.6 90 51.8Z"/>
      <path fill="var(--screen)" d="M97 54.1 92 56.1 92 52.6 97 50.6Z"/>
      <path fill="var(--top)" d="M111 51 125 56.5 115 60.5 101 55Z"/>
      <path fill="var(--shell)" d="M101 65.3 115 70.9 115 60.5 101 55Z"/>
      <path fill="var(--side)" d="M125 66.9 115 70.9 115 60.5 125 56.5Z"/>
      <path fill="var(--screen)" d="M103 63.9 113 67.9 113 63.6 103 59.6Z"/>
      <path fill="var(--top)" d="M98 56.2 112 61.8 102 65.8 88 60.2Z"/>
      <path fill="var(--shell)" d="M88 70.5 102 76.1 102 65.8 88 60.2Z"/>
      <path fill="var(--side)" d="M112 72.1 102 76.1 102 65.8 112 61.8Z"/>
      <path fill="var(--screen)" d="M90 69.1 100 73.1 100 68.8 90 64.8Z"/>
      <path fill="var(--top)" d="M81 59.8 99 67 87 71.8 69 64.6Z"/>
      <path fill="var(--shell)" d="M69 74.1 87 81.3 87 71.8 69 64.6Z"/>
      <path fill="var(--side)" d="M99 76.5 87 81.3 87 71.8 99 67Z"/>
      <path fill="var(--screen)" d="M71 72.7 84 77.9 84 72.8 71 67.6Z"/>
      <path fill="var(--copper)" d="M40 49.7 51 54.1 43 57.3 32 52.9Z"/>
      <path fill="var(--shell)" d="M50 58.3 63 63.5 56 66.3 43 61.1Z"/>
      <path fill="var(--side)" d="M43 63.7 56 68.9 56 66.3 43 61.1Z"/>
      <path fill="var(--screen)" d="M63 66.1 56 68.9 56 66.3 63 63.5Z"/>
      <g class="model-part">
        <path fill="var(--screen)" d="M70 44 88 51.2 73 57.2 55 50Z"/>
        <path fill="var(--side)" d="M55 54.3 73 61.5 73 57.2 55 50Z"/>
        <path fill="var(--screen)" d="M88 55.5 73 61.5 73 57.2 88 51.2Z"/>
        <path fill="none" stroke="var(--trace)" stroke-width="0.8" d="M69 46.8 80 51.2"/>
        <path fill="none" stroke="var(--trace)" stroke-width="0.8" d="M66 48 77 52.4"/>
        <path fill="none" stroke="var(--trace)" stroke-width="0.8" d="M63 49.2 74 53.6"/>
      </g>`,
    monitor: `<path fill="var(--shadow)" stroke="none" d="M53 46.1 131 77.3 86 95.3 8 64.1Z"/>
      <path fill="var(--top)" d="M53 30 127 59.6 92 73.6 18 44Z"/>
      <path fill="var(--shell)" d="M18 56 92 85.6 92 73.6 18 44Z"/>
      <path fill="var(--side)" d="M127 71.6 92 85.6 92 73.6 127 59.6Z"/>
      <path fill="var(--screen)" d="M22 54.2 30 57.4 30 52.2 22 49Z"/>
      <path fill="var(--screen)" d="M33 58.6 41 61.8 41 56.6 33 53.4Z"/>
      <path fill="var(--screen)" d="M44 63 52 66.2 52 61 44 57.8Z"/>
      <path fill="var(--screen)" d="M55 67.4 63 70.6 63 65.4 55 62.2Z"/>
      <path fill="var(--screen)" d="M66 71.8 74 75 74 69.8 66 66.6Z"/>
      <path fill="var(--screen)" d="M77 76.2 85 79.4 85 74.2 77 71Z"/>
      <path fill="none" stroke-width="1" d="M54 36.8 47 39.6"/>
      <path fill="none" stroke-width="1" d="M59 38.8 52 41.6"/>
      <path fill="none" stroke-width="1" d="M64 40.8 57 43.6"/>
      <path fill="none" stroke-width="1" d="M69 42.8 62 45.6"/>
      <path fill="none" stroke-width="1" d="M74 44.8 67 47.6"/>
      <path fill="none" stroke="var(--copper)" stroke-width="2.8" d="M69 76 61 81.8 78 90.3 102 91.1 115 85.9"/>
      <g class="model-part">
        <path fill="var(--copper)" d="M75 69.4 84 73 74 77 65 73.4Z"/>
        <path fill="var(--copper)" d="M65 78.6 74 82.2 74 77 65 73.4Z"/>
        <path fill="var(--side)" d="M84 78.2 74 82.2 74 77 84 73Z"/>
        <path fill="var(--top)" d="M74 71.4 78 73 73 75 69 73.4Z"/>
      </g>`,
    server: `<path fill="var(--shadow)" stroke="none" d="M75 51.7 122 70.5 77 88.5 30 69.7Z"/>
      <path fill="var(--top)" d="M71 -1.5 106 12.5 66 28.5 31 14.5Z"/>
      <path fill="var(--shell)" d="M31 64.4 66 78.4 66 28.5 31 14.5Z"/>
      <path fill="var(--side)" d="M106 62.4 66 78.4 66 28.5 106 12.5Z"/>
      <path fill="none" stroke-width="1.3" d="M98 54.4 98 30.3"/>
      <path fill="none" stroke-width="1.3" d="M93 56.4 93 32.3"/>
      <path fill="none" stroke-width="1.3" d="M88 58.4 88 34.3"/>
      <path fill="none" stroke-width="1.3" d="M83 60.4 83 36.3"/>
      <path fill="none" stroke-width="1.3" d="M78 62.4 78 38.3"/>
      <path fill="var(--side)" d="M35 33.3 62 44.1 62 39.8 35 29Z"/>
      <path fill="var(--side)" d="M35 26.4 62 37.2 62 32.9 35 22.1Z"/>
      <path fill="var(--screen)" d="M36 60.4 59 69.6 59 54.1 36 44.9Z"/>
      <path fill="none" stroke-width="1" d="M39 57.3 56 64.1"/>
      <path fill="none" stroke-width="1" d="M39 54.5 56 61.3"/>
      <path fill="none" stroke-width="1" d="M39 51.8 56 58.6"/>
      <path fill="var(--copper)" d="M35 40.2 38 41.4 38 39.7 35 38.5Z"/>
      <g class="model-part">
        <path fill="var(--top)" d="M38 28.6 63 38.6 57 41 32 31Z"/>
        <path fill="var(--copper)" d="M32 35.3 57 45.3 57 41 32 31Z"/>
        <path fill="var(--side)" d="M63 42.9 57 45.3 57 41 63 38.6Z"/>
        <path fill="none" stroke-width="1" d="M37 35.6 50 40.8"/>
      </g>`,
  };
  drawShelfModels = list => {
    for (const svg of list.querySelectorAll("svg[data-model]")) {
      svg.innerHTML = models[svg.dataset.model] || models.tickets;
    }
  };
  drawShelfModels(document.getElementById("project-list"));
})();
