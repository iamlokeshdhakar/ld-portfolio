import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SharePicture } from './share-picture';

export const alt = 'Labshelf. Open a lab. Take software apart.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const font = (file) => readFile(join(process.cwd(), 'app/labs/fonts', file));

export default async function LabsOpenGraphImage() {
  const [manrope500, manrope800, dmSans500] = await Promise.all([font('manrope-latin-500-normal.woff'), font('manrope-latin-800-normal.woff'), font('dm-sans-latin-500-normal.woff')]);
  return new ImageResponse(<SharePicture />, {
    ...size,
    fonts: [
      { name: 'Manrope', data: manrope500, weight: 500, style: 'normal' },
      { name: 'Manrope', data: manrope800, weight: 800, style: 'normal' },
      { name: 'DM Sans', data: dmSans500, weight: 500, style: 'normal' },
    ],
  });
}
