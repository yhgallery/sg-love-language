import { ResultProfile } from '../data/quizData';
import { getArchetypeStampSvgMarkup } from '../components/svg/LoveLanguageStamps';

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function loadSvgImage(svgMarkup: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const encoded = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = encoded;
  });
}

export async function downloadResultCardPng(profile: ResultProfile): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // Outer warm cream paper background
  ctx.fillStyle = '#F7F2E7';
  ctx.fillRect(0, 0, width, height);

  // Subtle drop shadow under stamp plate
  ctx.fillStyle = '#D9CDB8';
  ctx.beginPath();
  ctx.roundRect(58, 60, width - 104, height - 104, 18);
  ctx.fill();

  // Main specimen card stock
  ctx.fillStyle = '#FCF9F2';
  ctx.strokeStyle = '#231F1A';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(44, 44, width - 88, height - 88, 18);
  ctx.fill();
  ctx.stroke();

  // Perforated stamp notches around card perimeter
  ctx.fillStyle = '#F7F2E7';
  ctx.strokeStyle = '#231F1A';
  ctx.lineWidth = 2;
  for (let x = 86; x <= width - 86; x += 38) {
    ctx.beginPath();
    ctx.arc(x, 44, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, height - 44, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  for (let y = 86; y <= height - 86; y += 38) {
    ctx.beginPath();
    ctx.arc(44, y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(width - 44, y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Inner engraved frame
  ctx.strokeStyle = profile.accentHex;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(76, 76, width - 152, height - 152);

  // Header band
  ctx.fillStyle = profile.accentBgHex;
  ctx.fillRect(78, 78, width - 156, 86);
  ctx.strokeStyle = '#231F1A';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(76, 164);
  ctx.lineTo(width - 76, 164);
  ctx.stroke();

  ctx.fillStyle = '#231F1A';
  ctx.textAlign = 'center';
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillText('SINGAPORE CITY GALLERY — OFFICIAL LOVE LANGUAGE SPECIMEN', width / 2, 118);
  ctx.fillStyle = profile.accentHex;
  ctx.font = '500 18px "IBM Plex Mono", monospace';
  ctx.fillText(profile.specimenCode, width / 2, 148);

  // Draw custom Archetype Stamp SVG
  try {
    const svgMarkup = getArchetypeStampSvgMarkup(profile.id);
    const stampImg = await loadSvgImage(svgMarkup);
    const stampSize = 248;
    ctx.drawImage(stampImg, (width - stampSize) / 2, 196, stampSize, stampSize);
  } catch {
    // Fallback emblem frame if SVG rasterization is unavailable
    ctx.strokeStyle = profile.accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect((width - 220) / 2, 210, 220, 220);
  }

  // Archetype Titles
  ctx.textAlign = 'center';
  ctx.fillStyle = profile.accentHex;
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(profile.language.toUpperCase(), width / 2, 492);

  ctx.fillStyle = '#231F1A';
  ctx.font = '700 54px "Fraunces", Georgia, serif';
  ctx.fillText(profile.archetype, width / 2, 558);

  // Hairline rule
  ctx.strokeStyle = '#D5C8B0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(130, 594);
  ctx.lineTo(width - 130, 594);
  ctx.stroke();

  // Your Vibe section
  ctx.textAlign = 'left';
  const leftX = 128;
  const maxTextWidth = width - 256;

  ctx.fillStyle = profile.accentHex;
  ctx.font = '600 21px "IBM Plex Mono", monospace';
  ctx.fillText('YOUR VIBE', leftX, 646);

  ctx.fillStyle = '#231F1A';
  ctx.font = '400 27px "Plus Jakarta Sans", sans-serif';
  const afterVibeY = wrapText(ctx, profile.vibe, leftX, 690, maxTextWidth, 40);

  // Your Impact section
  const impactHeadingY = Math.max(afterVibeY + 34, 860);
  ctx.fillStyle = profile.accentHex;
  ctx.font = '600 21px "IBM Plex Mono", monospace';
  ctx.fillText('YOUR IMPACT', leftX, impactHeadingY);

  ctx.fillStyle = '#231F1A';
  ctx.font = '400 27px "Plus Jakarta Sans", sans-serif';
  wrapText(ctx, profile.impact, leftX, impactHeadingY + 44, maxTextWidth, 40);

  // Footer watermark strip inside specimen
  ctx.fillStyle = '#231F1A';
  ctx.fillRect(76, height - 146, width - 152, 70);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#F7F2E7';
  ctx.font = '500 21px "IBM Plex Mono", monospace';
  ctx.fillText('ura.gov.sg/get-involved/singapore-city-gallery/', width / 2, height - 104);

  const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) {
    throw new Error('Failed to generate PNG image');
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = profile.archetype.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.href = url;
  link.download = `singapore-love-language-${slug}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
