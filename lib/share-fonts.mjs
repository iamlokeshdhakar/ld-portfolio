import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const load = (file) => readFile(join(process.cwd(), 'app/labs/fonts', file));

/** The site's typefaces for the share pictures. Without them ImageResponse falls back to a typeface that isn't the site's. */
export async function shareFonts() {
  const [manrope500, manrope800, dmSans500] = await Promise.all([load('manrope-latin-500-normal.woff'), load('manrope-latin-800-normal.woff'), load('dm-sans-latin-500-normal.woff')]);
  return [
    { name: 'Manrope', data: manrope500, weight: 500, style: 'normal' },
    { name: 'Manrope', data: manrope800, weight: 800, style: 'normal' },
    { name: 'DM Sans', data: dmSans500, weight: 500, style: 'normal' },
  ];
}
