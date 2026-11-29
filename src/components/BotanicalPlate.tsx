import { useEffect, useState } from 'react';
import { ASSETS } from '../data/experienceContent';
import type { PlantIllustrationId } from '../types/game';

interface BotanicalPlateProps {
  plantId: PlantIllustrationId;
  className?: string;
}

export function getBotanicalSvgMarkup(plantId: PlantIllustrationId): string {
  const header = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 240" width="220" height="240" fill="none">`;

  let body = '';
  switch (plantId) {
    case 'olive':
      body = `
        <path d="M110 205 C109 162, 114 118, 122 54" stroke="#4D4234" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M112 152 C92 140, 74 126, 58 106" stroke="#4D4234" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M115 118 C134 106, 152 92, 168 74" stroke="#4D4234" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M120 74 C102 64, 86 52, 74 36" stroke="#4D4234" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M78 124 C56 122, 42 106, 48 92 C64 94, 78 108, 78 124 Z" fill="#5D7356" stroke="#2D3B29" stroke-width="1.3"/>
        <path d="M98 142 C78 148, 60 140, 62 126 C78 122, 92 130, 98 142 Z" fill="#718969" stroke="#2D3B29" stroke-width="1.3"/>
        <path d="M138 104 C158 102, 174 88, 168 74 C152 76, 140 88, 138 104 Z" fill="#5D7356" stroke="#2D3B29" stroke-width="1.3"/>
        <path d="M148 118 C166 124, 180 112, 174 98 C158 98, 148 106, 148 118 Z" fill="#7D9373" stroke="#2D3B29" stroke-width="1.3"/>
        <path d="M96 58 C78 54, 66 40, 74 28 C90 32, 98 44, 96 58 Z" fill="#637A5C" stroke="#2D3B29" stroke-width="1.3"/>
        <path d="M122 54 C124 38, 136 28, 148 34 C146 48, 134 56, 122 54 Z" fill="#6E8666" stroke="#2D3B29" stroke-width="1.3"/>
        <ellipse cx="92" cy="166" rx="9" ry="12" transform="rotate(-18 92 166)" fill="#4D663D" stroke="#2D3B29" stroke-width="1.3"/>
        <ellipse cx="136" cy="144" rx="8.5" ry="11.5" transform="rotate(20 136 144)" fill="#6B7F48" stroke="#2D3B29" stroke-width="1.3"/>
        <ellipse cx="128" cy="172" rx="9" ry="12" transform="rotate(12 128 172)" fill="#4D663D" stroke="#2D3B29" stroke-width="1.3"/>
        <circle cx="89" cy="162" r="2.2" fill="#A5B88E"/>
        <circle cx="133" cy="140" r="2" fill="#B5C597"/>
      `;
      break;
    case 'sage':
      body = `
        <path d="M110 206 C110 156, 108 112, 110 56" stroke="#4D4234" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M109 165 C84 152, 64 136, 52 114" stroke="#4D4234" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M110 148 C134 136, 156 122, 168 102" stroke="#4D4234" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M84 150 C62 152, 46 138, 52 122 C68 122, 82 134, 84 150 Z" fill="#6D846D" stroke="#2D3B29" stroke-width="1.3"/>
        <path d="M132 136 C154 140, 172 126, 166 108 C148 110, 134 122, 132 136 Z" fill="#7D947B" stroke="#2D3B29" stroke-width="1.3"/>
        <path d="M108 120 C84 114, 68 98, 76 84 C92 88, 104 102, 108 120 Z" fill="#6D846D" stroke="#2D3B29" stroke-width="1.3"/>
        <path d="M110 108 C134 104, 150 90, 144 74 C128 78, 114 90, 110 108 Z" fill="#81977F" stroke="#2D3B29" stroke-width="1.3"/>
        <ellipse cx="102" cy="78" rx="7" ry="11" transform="rotate(-24 102 78)" fill="#7A658E" stroke="#3D2F4C" stroke-width="1.2"/>
        <ellipse cx="118" cy="74" rx="7" ry="11" transform="rotate(24 118 74)" fill="#8B759F" stroke="#3D2F4C" stroke-width="1.2"/>
        <ellipse cx="103" cy="58" rx="6" ry="10" transform="rotate(-18 103 58)" fill="#8B759F" stroke="#3D2F4C" stroke-width="1.2"/>
        <ellipse cx="117" cy="54" rx="6" ry="10" transform="rotate(18 117 54)" fill="#7A658E" stroke="#3D2F4C" stroke-width="1.2"/>
        <ellipse cx="110" cy="40" rx="5.5" ry="9.5" fill="#9581A8" stroke="#3D2F4C" stroke-width="1.2"/>
      `;
      break;
    case 'oregano':
      body = `
        <path d="M110 206 C108 160, 112 118, 110 65" stroke="#524332" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M110 162 C92 148, 76 132, 60 110 M110 138 C128 126, 146 112, 162 92 M110 106 C92 94, 78 80, 66 62" stroke="#524332" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M68 116 C58 116, 52 108, 58 100 C68 100, 74 108, 68 116 Z" fill="#6B825E" stroke="#2D3B29" stroke-width="1.2"/>
        <path d="M152 96 C162 96, 168 88, 162 80 C152 80, 146 88, 152 96 Z" fill="#7D9370" stroke="#2D3B29" stroke-width="1.2"/>
        <path d="M72 68 C62 68, 56 60, 62 52 C72 52, 78 60, 72 68 Z" fill="#6B825E" stroke="#2D3B29" stroke-width="1.2"/>
        <path d="M136 118 C146 118, 152 110, 146 102 C136 102, 130 110, 136 118 Z" fill="#7D9370" stroke="#2D3B29" stroke-width="1.2"/>
        <g transform="translate(110 56)">
          <circle cx="0" cy="-8" r="4" fill="#FDFBFA" stroke="#A88C95" stroke-width="1"/>
          <circle cx="8" cy="-2" r="4" fill="#F7E6EB" stroke="#A88C95" stroke-width="1"/>
          <circle cx="-8" cy="-2" r="4" fill="#F7E6EB" stroke="#A88C95" stroke-width="1"/>
          <circle cx="5" cy="6" r="4" fill="#FDFBFA" stroke="#A88C95" stroke-width="1"/>
          <circle cx="-5" cy="6" r="4" fill="#FDFBFA" stroke="#A88C95" stroke-width="1"/>
        </g>
        <g transform="translate(62 58) scale(0.7)">
          <circle cx="0" cy="-8" r="4" fill="#FDFBFA" stroke="#A88C95" stroke-width="1"/>
          <circle cx="7" cy="2" r="4" fill="#F7E6EB" stroke="#A88C95" stroke-width="1"/>
          <circle cx="-7" cy="2" r="4" fill="#FDFBFA" stroke="#A88C95" stroke-width="1"/>
        </g>
        <g transform="translate(158 88) scale(0.7)">
          <circle cx="0" cy="-8" r="4" fill="#FDFBFA" stroke="#A88C95" stroke-width="1"/>
          <circle cx="7" cy="2" r="4" fill="#F7E6EB" stroke="#A88C95" stroke-width="1"/>
          <circle cx="-7" cy="2" r="4" fill="#FDFBFA" stroke="#A88C95" stroke-width="1"/>
        </g>
      `;
      break;
    case 'stjohnswort':
      body = `
        <path d="M110 206 L110 74" stroke="#4D5A36" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M110 140 L74 96 M110 128 L146 86 M110 100 L86 64" stroke="#4D5A36" stroke-width="1.5" stroke-linecap="round"/>
        <ellipse cx="96" cy="166" rx="12" ry="6" transform="rotate(-24 96 166)" fill="#6E8251" stroke="#2D3B29" stroke-width="1.2"/>
        <ellipse cx="124" cy="160" rx="12" ry="6" transform="rotate(24 124 160)" fill="#6E8251" stroke="#2D3B29" stroke-width="1.2"/>
        <ellipse cx="94" cy="134" rx="11" ry="5.5" transform="rotate(-20 94 134)" fill="#7E925F" stroke="#2D3B29" stroke-width="1.2"/>
        <ellipse cx="126" cy="126" rx="11" ry="5.5" transform="rotate(20 126 126)" fill="#7E925F" stroke="#2D3B29" stroke-width="1.2"/>
        <g transform="translate(110 64)">
          <path d="M0 0 L-8 -22 L8 -22 Z" fill="#DFAD32" stroke="#7A5614" stroke-width="1.1"/>
          <path d="M0 0 L20 -12 L16 4 Z" fill="#E8BA42" stroke="#7A5614" stroke-width="1.1"/>
          <path d="M0 0 L14 18 L-2 20 Z" fill="#DFAD32" stroke="#7A5614" stroke-width="1.1"/>
          <path d="M0 0 L-16 16 L-20 0 Z" fill="#E8BA42" stroke="#7A5614" stroke-width="1.1"/>
          <path d="M0 0 L-20 -10 L-8 -20 Z" fill="#DFAD32" stroke="#7A5614" stroke-width="1.1"/>
          <circle cx="0" cy="0" r="5" fill="#A14A3B"/>
        </g>
        <g transform="translate(72 90) scale(0.75)">
          <circle cx="0" cy="-12" r="7" fill="#E5B43B" stroke="#7A5614" stroke-width="1.2"/>
          <circle cx="11" cy="-3" r="7" fill="#E5B43B" stroke="#7A5614" stroke-width="1.2"/>
          <circle cx="7" cy="10" r="7" fill="#E5B43B" stroke="#7A5614" stroke-width="1.2"/>
          <circle cx="-7" cy="10" r="7" fill="#E5B43B" stroke="#7A5614" stroke-width="1.2"/>
          <circle cx="-11" cy="-3" r="7" fill="#E5B43B" stroke="#7A5614" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="4.5" fill="#A14A3B"/>
        </g>
        <g transform="translate(148 82) scale(0.75)">
          <circle cx="0" cy="-12" r="7" fill="#E5B43B" stroke="#7A5614" stroke-width="1.2"/>
          <circle cx="11" cy="-3" r="7" fill="#E5B43B" stroke="#7A5614" stroke-width="1.2"/>
          <circle cx="7" cy="10" r="7" fill="#E5B43B" stroke="#7A5614" stroke-width="1.2"/>
          <circle cx="-7" cy="10" r="7" fill="#E5B43B" stroke="#7A5614" stroke-width="1.2"/>
          <circle cx="-11" cy="-3" r="7" fill="#E5B43B" stroke="#7A5614" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="4.5" fill="#A14A3B"/>
        </g>
      `;
      break;
    case 'thyme':
      body = `
        <path d="M110 205 C110 174, 102 150, 88 122 C78 100, 74 78, 76 58" stroke="#594333" stroke-width="2" stroke-linecap="round"/>
        <path d="M110 184 C118 156, 134 128, 146 72" stroke="#594333" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M110 170 C112 130, 112 96, 110 48" stroke="#594333" stroke-width="2" stroke-linecap="round"/>
        <circle cx="98" cy="144" r="4.5" fill="#5D7452" stroke="#2D3B29" stroke-width="1"/>
        <circle cx="122" cy="138" r="4.5" fill="#5D7452" stroke="#2D3B29" stroke-width="1"/>
        <circle cx="96" cy="120" r="4.5" fill="#6F8663" stroke="#2D3B29" stroke-width="1"/>
        <circle cx="122" cy="112" r="4.5" fill="#6F8663" stroke="#2D3B29" stroke-width="1"/>
        <circle cx="78" cy="106" r="4" fill="#5D7452" stroke="#2D3B29" stroke-width="1"/>
        <circle cx="136" cy="104" r="4" fill="#5D7452" stroke="#2D3B29" stroke-width="1"/>
        <circle cx="100" cy="96" r="4" fill="#5D7452" stroke="#2D3B29" stroke-width="1"/>
        <circle cx="120" cy="88" r="4" fill="#5D7452" stroke="#2D3B29" stroke-width="1"/>
        <circle cx="110" cy="52" r="14" fill="#9D7AA1" stroke="#4D3551" stroke-width="1.2"/>
        <circle cx="104" cy="44" r="7" fill="#B593B8" stroke="#4D3551" stroke-width="1"/>
        <circle cx="117" cy="46" r="7" fill="#B593B8" stroke="#4D3551" stroke-width="1"/>
        <circle cx="76" cy="64" r="11" fill="#9D7AA1" stroke="#4D3551" stroke-width="1.2"/>
        <circle cx="144" cy="72" r="11" fill="#9D7AA1" stroke="#4D3551" stroke-width="1.2"/>
      `;
      break;
    case 'lemonbalm':
      body = `
        <path d="M110 206 L110 54" stroke="#4A5D3A" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M110 156 C86 150, 62 138, 56 118 C72 106, 98 118, 110 144 Z" fill="#6D8D5A" stroke="#2B3D24" stroke-width="1.3"/>
        <path d="M110 156 C134 150, 158 138, 164 118 C148 106, 122 118, 110 144 Z" fill="#7D9D68" stroke="#2B3D24" stroke-width="1.3"/>
        <path d="M110 116 C88 110, 66 98, 62 80 C78 70, 100 82, 110 104 Z" fill="#7D9D68" stroke="#2B3D24" stroke-width="1.3"/>
        <path d="M110 116 C132 110, 154 98, 158 80 C142 70, 120 82, 110 104 Z" fill="#6D8D5A" stroke="#2B3D24" stroke-width="1.3"/>
        <path d="M110 74 C94 64, 92 42, 110 34 C128 42, 126 64, 110 74 Z" fill="#89A974" stroke="#2B3D24" stroke-width="1.3"/>
        <path d="M110 144 L70 122 M110 144 L150 122 M110 104 L74 84 M110 104 L146 84" stroke="#3B4F30" stroke-width="0.9" opacity="0.65"/>
        <circle cx="104" cy="84" r="3" fill="#F2EAD3" stroke="#7A6D53" stroke-width="0.9"/>
        <circle cx="116" cy="84" r="3" fill="#F2EAD3" stroke="#7A6D53" stroke-width="0.9"/>
      `;
      break;
  }

  return `${header}${body}</svg>`;
}

export function BotanicalPlate({ plantId, className = '' }: BotanicalPlateProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [plantId]);

  if (hasError) {
    const svgMarkup = getBotanicalSvgMarkup(plantId);
    return (
      <div
        className={`inline-flex items-center justify-center [&>svg]:w-full [&>svg]:h-auto [&>svg]:block ${className}`}
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
        aria-hidden="true"
      />
    );
  }

  return (
    <img
      src={ASSETS.plantImages[plantId]}
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`aspect-square w-full h-auto block object-cover bg-transparent mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_74%,transparent_99%)] ${className}`}
    />
  );
}
