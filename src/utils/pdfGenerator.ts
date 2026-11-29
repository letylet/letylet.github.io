import { jsPDF } from 'jspdf';
import { getBotanicalSvgMarkup } from '../components/BotanicalPlate';
import { ASSETS, CHARACTERS, PLANTS, STAGES, UI_TEXT } from '../data/experienceContent';
import type { Language, PlantIllustrationId } from '../types/game';

interface GenerateJourneyPdfOptions {
  language: Language;
  completionDateFormatted: string;
  completionCode: string;
  selectedCharacterId: string | null;
  unlockedPlantIds: PlantIllustrationId[];
}

const PAGE_W = 1240;
const PAGE_H = 1754;

function drawParchmentPageChrome(ctx: CanvasRenderingContext2D, pageNumber: number, totalPages: number) {
  // Warm parchment base
  ctx.fillStyle = '#F6F1E7';
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  // Subtle top/bottom warm wash
  const grad = ctx.createLinearGradient(0, 0, 0, PAGE_H);
  grad.addColorStop(0, 'rgba(237, 229, 213, 0.45)');
  grad.addColorStop(0.5, 'rgba(251, 248, 242, 0.25)');
  grad.addColorStop(1, 'rgba(237, 229, 213, 0.45)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  // Outer olive border
  ctx.strokeStyle = '#354A34';
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, PAGE_W - 84, PAGE_H - 84);

  // Inner hairline stone border
  ctx.strokeStyle = '#B9AD98';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(56, 56, PAGE_W - 112, PAGE_H - 112);

  // Footer page marker
  ctx.fillStyle = '#5A5247';
  ctx.font = '500 20px "Manrope", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${pageNumber} / ${totalPages}`, PAGE_W / 2, PAGE_H - 72);
  ctx.textAlign = 'left';
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) {
    lines.push(currentLine);
  }
  return lines;
}

function loadImageUrl(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function loadSvgAsImage(svgMarkup: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

export async function generateJourneyPdf({
  language,
  completionDateFormatted,
  completionCode,
  selectedCharacterId,
  unlockedPlantIds,
}: GenerateJourneyPdfOptions): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }

  const plantList = unlockedPlantIds
    .map((id) => PLANTS[id])
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const totalPages = plantList.length > 0 ? 2 : 1;

  // --- PAGE 1: CERTIFICATE & LOCATIONS ---
  const canvas1 = document.createElement('canvas');
  canvas1.width = PAGE_W;
  canvas1.height = PAGE_H;
  const ctx1 = canvas1.getContext('2d');
  if (!ctx1) throw new Error('Canvas 2D context unavailable');

  drawParchmentPageChrome(ctx1, 1, totalPages);

  // Header Eyebrow
  ctx1.fillStyle = '#A14A3B';
  ctx1.font = '600 20px "Manrope", sans-serif';
  ctx1.textAlign = 'center';
  ctx1.fillText(
    language === 'el'
      ? 'ΠΙΣΤΟΠΟΙΗΤΙΚΟ ΑΝΑΚΑΛΥΨΗΣ · ΛΑΡΙΣΑ, ΕΛΛΑΔΑ'
      : 'CERTIFICATE OF DISCOVERY · LARISSA, GREECE',
    PAGE_W / 2,
    126
  );

  // Main Title
  ctx1.fillStyle = '#1F1B16';
  ctx1.font = '600 58px "EB Garamond", Georgia, serif';
  ctx1.fillText(UI_TEXT.brandTitle[language], PAGE_W / 2, 196);

  // Subtitle / Completion Date + Code + 3+ km Walk Milestone
  const selectedChar = CHARACTERS.find((c) => c.id === selectedCharacterId);
  const metaLine = selectedChar
    ? `${UI_TEXT.completionDateLabel[language]}: ${completionDateFormatted}   ·   ${selectedChar.name[language]}   ·   ${completionCode}`
    : `${UI_TEXT.completionDateLabel[language]}: ${completionDateFormatted}   ·   ${completionCode}`;

  ctx1.fillStyle = '#5A5247';
  ctx1.font = '500 22px "Manrope", sans-serif';
  ctx1.fillText(metaLine, PAGE_W / 2, 240);

  ctx1.fillStyle = '#354A34';
  ctx1.font = '600 20px "Manrope", sans-serif';
  ctx1.fillText(UI_TEXT.walkMilestoneBadge[language], PAGE_W / 2, 272);

  // Divider Rule
  ctx1.strokeStyle = '#D8CEBC';
  ctx1.lineWidth = 2;
  ctx1.beginPath();
  ctx1.moveTo(100, 296);
  ctx1.lineTo(PAGE_W - 100, 296);
  ctx1.stroke();

  // Summary Paragraph
  ctx1.textAlign = 'left';
  ctx1.fillStyle = '#3D362D';
  ctx1.font = 'italic 26px "EB Garamond", Georgia, serif';
  const summaryLines = wrapTextLines(
    ctx1,
    UI_TEXT.congratulationsSummary[language],
    PAGE_W - 200
  );
  let y = 340;
  for (const line of summaryLines) {
    ctx1.fillText(line, 100, y);
    y += 35;
  }

  y += 22;
  ctx1.fillStyle = '#354A34';
  ctx1.font = '600 24px "Manrope", sans-serif';
  ctx1.fillText(
    language === 'el'
      ? 'ΟΛΟΚΛΗΡΩΜΕΝΑ ΣΤΑΔΙΑ & ΙΣΤΟΡΙΚΕΣ ΑΝΑΚΑΛΥΨΕΙΣ'
      : 'COMPLETED LOCATIONS & HISTORICAL DISCOVERIES',
    100,
    y
  );
  y += 26;

  // 6 Stage Cards
  for (const stage of STAGES) {
    const factLines = wrapTextLines(ctx1, stage.historicalFact[language], PAGE_W - 260);
    const boxHeight = 68 + factLines.length * 30;

    ctx1.fillStyle = '#FBF8F2';
    ctx1.strokeStyle = '#D8CEBC';
    ctx1.lineWidth = 1.5;
    ctx1.beginPath();
    ctx1.roundRect(100, y, PAGE_W - 200, boxHeight, 12);
    ctx1.fill();
    ctx1.stroke();

    // Stage badge circle
    ctx1.fillStyle = '#354A34';
    ctx1.beginPath();
    ctx1.arc(136, y + 36, 18, 0, Math.PI * 2);
    ctx1.fill();

    ctx1.fillStyle = '#FBF8F2';
    ctx1.font = '700 18px "Manrope", sans-serif';
    ctx1.textAlign = 'center';
    ctx1.fillText(String(stage.id), 136, y + 42);
    ctx1.textAlign = 'left';

    // Location name
    ctx1.fillStyle = '#1F1B16';
    ctx1.font = '600 28px "EB Garamond", Georgia, serif';
    ctx1.fillText(stage.locationName[language], 172, y + 44);

    // Historical fact
    ctx1.fillStyle = '#3D362D';
    ctx1.font = '400 21px "Manrope", sans-serif';
    let fy = y + 80;
    for (const fl of factLines) {
      ctx1.fillText(fl, 172, fy);
      fy += 30;
    }

    y += boxHeight + 18;
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });
  const pdfW = pdf.internal.pageSize.getWidth();
  const pdfH = pdf.internal.pageSize.getHeight();
  pdf.addImage(canvas1.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, pdfW, pdfH);

  // --- PAGE 2: COLLECTED BOTANICAL HERBARIUM ---
  if (plantList.length > 0) {
    const canvas2 = document.createElement('canvas');
    canvas2.width = PAGE_W;
    canvas2.height = PAGE_H;
    const ctx2 = canvas2.getContext('2d');
    if (ctx2) {
      drawParchmentPageChrome(ctx2, 2, totalPages);

      ctx2.textAlign = 'center';
      ctx2.fillStyle = '#A14A3B';
      ctx2.font = '600 20px "Manrope", sans-serif';
      ctx2.fillText(
        language === 'el' ? 'ΒΟΤΑΝΙΚΟ ΠΑΡΑΡΤΗΜΑ' : 'BOTANICAL FIELD HERBARIUM',
        PAGE_W / 2,
        122
      );

      ctx2.fillStyle = '#1F1B16';
      ctx2.font = '600 48px "EB Garamond", Georgia, serif';
      ctx2.fillText(UI_TEXT.collectionTitle[language], PAGE_W / 2, 182);

      ctx2.textAlign = 'left';

      // Render 2-column grid of collected plants (up to 6)
      const colW = 500;
      const rowH = 445;
      const startX = 100;
      const gapX = 40;
      const startY = 230;
      const gapY = 26;

      for (let i = 0; i < plantList.length; i++) {
        const plant = plantList[i];
        const col = i % 2;
        const row = Math.floor(i / 2);
        const cardX = startX + col * (colW + gapX);
        const cardY = startY + row * (rowH + gapY);

        ctx2.fillStyle = '#FBF8F2';
        ctx2.strokeStyle = '#D8CEBC';
        ctx2.lineWidth = 1.5;
        ctx2.beginPath();
        ctx2.roundRect(cardX, cardY, colW, rowH, 14);
        ctx2.fill();
        ctx2.stroke();

        // Draw realistic botanical specimen image (fallback to SVG plate)
        try {
          const plantImg = await loadImageUrl(ASSETS.plantImages[plant.id]);
          ctx2.save();
          ctx2.globalCompositeOperation = 'multiply';
          ctx2.drawImage(plantImg, cardX + 20, cardY + 22, 152, 152);
          ctx2.restore();
        } catch {
          try {
            const svgImg = await loadSvgAsImage(getBotanicalSvgMarkup(plant.id));
            ctx2.drawImage(svgImg, cardX + 20, cardY + 22, 150, 164);
          } catch {
            // Graceful text-only fallback if rasterization is unavailable
          }
        }

        // Plant title & Latin name
        ctx2.fillStyle = '#A14A3B';
        ctx2.font = 'italic 20px "EB Garamond", Georgia, serif';
        ctx2.fillText(plant.botanicalName, cardX + 188, cardY + 54);

        ctx2.fillStyle = '#1F1B16';
        ctx2.font = '600 28px "EB Garamond", Georgia, serif';
        const nameLines = wrapTextLines(ctx2, plant.name[language], colW - 210);
        let ny = cardY + 90;
        for (const nl of nameLines) {
          ctx2.fillText(nl, cardX + 188, ny);
          ny += 32;
        }

        // Short description next to image or below
        ctx2.fillStyle = '#3D362D';
        ctx2.font = '400 18px "Manrope", sans-serif';
        const descLines = wrapTextLines(ctx2, plant.shortDescription[language], colW - 44);
        let dy = cardY + 220;
        for (const dl of descLines.slice(0, 3)) {
          ctx2.fillText(dl, cardX + 22, dy);
          dy += 25;
        }

        // Uses
        ctx2.fillStyle = '#354A34';
        ctx2.font = '600 16px "Manrope", sans-serif';
        ctx2.fillText(UI_TEXT.traditionalUsesLabel[language].toUpperCase(), cardX + 22, dy + 14);

        ctx2.fillStyle = '#5A5247';
        ctx2.font = '400 17px "Manrope", sans-serif';
        const useLines = wrapTextLines(ctx2, plant.traditionalUses[language], colW - 44);
        let uy = dy + 40;
        for (const ul of useLines.slice(0, 4)) {
          ctx2.fillText(ul, cardX + 22, uy);
          uy += 23;
        }
      }

      pdf.addPage();
      pdf.addImage(canvas2.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, pdfW, pdfH);
    }
  }

  pdf.save('hippocrates-experience-larissa.pdf');
}
