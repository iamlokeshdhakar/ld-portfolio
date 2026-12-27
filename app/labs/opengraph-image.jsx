import { ImageResponse } from 'next/og';
import { shareFonts } from '../../lib/share-fonts.mjs';
import { SharePicture } from './share-picture';

export const alt = 'Labshelf. Open a lab. Take software apart.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function LabsOpenGraphImage() {
  return new ImageResponse(<SharePicture />, { ...size, fonts: await shareFonts() });
}
