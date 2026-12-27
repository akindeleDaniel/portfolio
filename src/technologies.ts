// Local brand artwork and presentation rules. See public/technology/sources.json.
// Coloured SVGs use brand hues; neutral marks invert for dark UI.
// Resend uses its official black symbol on a white disc.
export const technologyLogos = {
  React: { file: 'react.svg', invert: false },
  'React Native': { file: 'react.svg', invert: false },
  Expo: { file: 'expo.svg', invert: true },
  'Expo Router': { file: 'expo.svg', invert: true },
  Jest: { file: 'jest.svg', invert: true },
  'React Native Testing Library': { file: 'testinglibrary.svg', invert: true },
  TypeScript: { file: 'typescript.svg', invert: false },
  Vite: { file: 'vite.svg', invert: false },
  'Node.js': { file: 'nodedotjs.svg', invert: false },
  Express: { file: 'express.svg', invert: true },
  Prisma: { file: 'prisma.svg', invert: true },
  PostgreSQL: { file: 'postgresql.svg', invert: false },
  Cloudflare: { file: 'cloudflare.svg', invert: false },
  Render: { file: 'render.svg', invert: true },
  'Next.js': { file: 'nextdotjs.svg', invert: true },
  'Tailwind CSS': { file: 'tailwindcss.svg', invert: false },
  Zod: { file: 'zod.svg', invert: false },
  Cloudinary: { file: 'cloudinary.svg', invert: false },
  Resend: { file: 'resend.svg', invert: false, disc: true },
} as const

export type TechnologyName = keyof typeof technologyLogos
