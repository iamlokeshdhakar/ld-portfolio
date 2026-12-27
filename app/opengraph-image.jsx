import { ImageResponse } from 'next/og';
import { shareFonts } from '../lib/share-fonts.mjs';
import { socialImage } from '../lib/seo.mjs';
import { SharePicture } from './share-picture';

export const alt = socialImage.alt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  return new ImageResponse(<SharePicture />, { ...size, fonts: await shareFonts() });
}
