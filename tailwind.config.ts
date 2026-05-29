import type { Config } from 'tailwindcss';
const config: Config = { content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'], theme:{extend:{fontFamily:{serifDisplay:['var(--font-display)'], sans:['var(--font-sans)'], mono:['var(--font-mono)']}}}, plugins:[] };
export default config;
