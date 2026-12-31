export default {
  worker: {
    name: 'tsand-links',
    entrypoint: './worker.mjs',
    compatibilityDate: '2026-09-01',
    domains: ['go.theisensanders.com'],
    workersDev: false,
    previewUrls: false,
    observability: { enabled: false },
    env: { CLICKS: { type: 'analytics-engine-dataset', name: 'tsand_links' } },
  },
};
