import { ResultProfile } from '../data/quizData';
import { getArchetypeStampSvgMarkup } from '../components/svg/LoveLanguageStamps';

function wrapTextLeft(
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

function wrapTextCentered(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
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
      ctx.fillText(line, centerX, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, centerX, currentY);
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

export interface GeneratedResultCard {
  blob: Blob;
  file: File;
  filename: string;
}

/**
 * Renders the Result Card at an exact 4:3 aspect ratio (1600 x 1200)
 * suitable for both sharing as an attachment and downloading as PNG.
 */
export async function generateResultCardFile(profile: ResultProfile): Promise<GeneratedResultCard> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  // Exact 4:3 aspect ratio
  const width = 1600;
  const height = 1200;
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
  ctx.roundRect(58, 58, width - 100, height - 100, 20);
  ctx.fill();

  // Main specimen card stock
  ctx.fillStyle = '#FCF9F2';
  ctx.strokeStyle = '#231F1A';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(44, 44, width - 88, height - 88, 20);
  ctx.fill();
  ctx.stroke();

  // Perforated stamp notches around card perimeter
  ctx.fillStyle = '#F7F2E7';
  ctx.strokeStyle = '#231F1A';
  ctx.lineWidth = 2;
  for (let x = 92; x <= width - 92; x += 44) {
    ctx.beginPath();
    ctx.arc(x, 44, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, height - 44, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  for (let y = 92; y <= height - 92; y += 44) {
    ctx.beginPath();
    ctx.arc(44, y, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(width - 44, y, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Inner engraved frame
  ctx.strokeStyle = profile.accentHex;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(76, 76, width - 152, height - 152);

  // Top Header Band
  ctx.fillStyle = profile.accentBgHex;
  ctx.fillRect(78, 78, width - 156, 92);
  ctx.strokeStyle = '#231F1A';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(76, 170);
  ctx.lineTo(width - 76, 170);
  ctx.stroke();

  ctx.fillStyle = '#231F1A';
  ctx.textAlign = 'center';
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillText('SINGAPORE CITY GALLERY — OFFICIAL LOVE LANGUAGE SPECIMEN', width / 2, 118);
  ctx.fillStyle = profile.accentHex;
  ctx.font = '500 18px "IBM Plex Mono", monospace';
  ctx.fillText(profile.specimenCode, width / 2, 148);

  // Left Column: Archetype Stamp + Title (x center = 350)
  const leftCenterX = 350;
  try {
    const svgMarkup = getArchetypeStampSvgMarkup(profile.id);
    const stampImg = await loadSvgImage(svgMarkup);
    const stampSize = 310;
    ctx.drawImage(stampImg, leftCenterX - stampSize / 2, 245, stampSize, stampSize);
  } catch {
    ctx.strokeStyle = profile.accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(leftCenterX - 130, 260, 260, 260);
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = profile.accentHex;
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(profile.language.toUpperCase(), leftCenterX, 628);

  ctx.fillStyle = '#231F1A';
  ctx.font = '700 48px "Fraunces", Georgia, serif';
  wrapTextCentered(ctx, profile.archetype, leftCenterX, 696, 460, 58);

  // Vertical Hairline Divider between Stamp & Prose
  ctx.strokeStyle = '#D5C8B0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(618, 224);
  ctx.lineTo(618, 1004);
  ctx.stroke();

  // Right Column: Your Vibe & Your Impact
  ctx.textAlign = 'left';
  const rightX = 674;
  const maxTextWidth = width - 124 - rightX;

  ctx.fillStyle = profile.accentHex;
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillText('YOUR VIBE', rightX, 274);

  ctx.fillStyle = '#231F1A';
  ctx.font = '400 30px "Plus Jakarta Sans", sans-serif';
  const afterVibeY = wrapTextLeft(ctx, profile.vibe, rightX, 326, maxTextWidth, 45);

  const dividerY = Math.max(afterVibeY + 26, 560);
  ctx.strokeStyle = '#E4DAC7';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rightX, dividerY);
  ctx.lineTo(width - 124, dividerY);
  ctx.stroke();

  const impactHeadingY = dividerY + 56;
  ctx.fillStyle = profile.accentHex;
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillText('YOUR IMPACT', rightX, impactHeadingY);

  ctx.fillStyle = '#231F1A';
  ctx.font = '400 30px "Plus Jakarta Sans", sans-serif';
  wrapTextLeft(ctx, profile.impact, rightX, impactHeadingY + 52, maxTextWidth, 45);

  // Footer watermark strip inside specimen
  ctx.fillStyle = '#231F1A';
  ctx.fillRect(76, height - 146, width - 152, 70);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#F7F2E7';
  ctx.font = '500 22px "IBM Plex Mono", monospace';
  ctx.fillText('ura.gov.sg/get-involved/singapore-city-gallery/', width / 2, height - 103);

  const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) {
    throw new Error('Failed to generate PNG image');
  }

  const slug = profile.archetype.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const filename = `singapore-love-language-${slug}.png`;
  const file = new File([blob], filename, { type: 'image/png' });

  return { blob, file, filename };
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadResultCardPng(profile: ResultProfile): Promise<void> {
  const { blob, filename } = await generateResultCardFile(profile);
  triggerBlobDownload(blob, filename);
}
