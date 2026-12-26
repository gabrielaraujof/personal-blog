import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import { allPosts } from '../../posts';
import { site } from '../../site';

// Social preview images, drawn at build time: one per article and one for the site.
export async function getStaticPaths() {
  const posts = (await allPosts()).map(({ id, data }) => ({ params: { id }, props: { title: data.title } }));
  return [{ params: { id: 'site' }, props: { title: 'I help engineering teams adopt generative AI.' } }, ...posts];
}

const resolve = createRequire(`${process.cwd()}/package.json`).resolve;
const font = (weight: number) =>
  readFile(resolve(`@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-${weight}-normal.woff2`));

export const GET: APIRoute<{ title: string }> = async ({ props }) => {
  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          width: 1200,
          height: 630,
          padding: 72,
          background: '#ffffff',
          color: '#15171c',
          fontFamily: 'Schibsted Grotesk',
        },
        children: [
          {
            type: 'div',
            props: {
              style: { display: 'flex', fontSize: props.title.length > 60 ? 68 : 88, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 },
              children: props.title,
            },
          },
          {
            type: 'div',
            props: {
              style: { display: 'flex', alignSelf: 'flex-start', fontSize: 34, fontWeight: 600, background: '#ffd84a', padding: '8px 18px' },
              children: site.name,
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Schibsted Grotesk', data: await font(600), weight: 600, style: 'normal' },
        { name: 'Schibsted Grotesk', data: await font(700), weight: 700, style: 'normal' },
      ],
    },
  );
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
