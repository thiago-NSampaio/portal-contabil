import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = new URL(VITE_SITE_URL || 'https://portalcontabil-manaus.netlify.app');

  if (siteUrl.protocol !== 'https:' || siteUrl.href !== `${siteUrl.origin}/`) {
    throw new Error('VITE_SITE_URL deve ser a origem HTTPS do site, sem caminho, parâmetros ou fragmento.');
  }

  return {
    define: {
      'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl.origin),
    },
  };
});
