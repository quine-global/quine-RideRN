// Learn more https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// The app config (app.config.ts) is baked into transformed modules, but Metro's cache
// doesn't notice APP_VARIANT changing. Key the cache by variant so switching between the
// rider and driver apps never serves the other app's config.
config.cacheVersion = `${config.cacheVersion ?? ''}:app-variant=${process.env.APP_VARIANT === 'driver' ? 'driver' : 'rider'}`;

// Fewer transform workers where memory is tight: CI's job containers get 2 GB, and
// Metro's default (one worker per core) plus Cypress's browser doesn't fit.
if (process.env.METRO_MAX_WORKERS) config.maxWorkers = Number(process.env.METRO_MAX_WORKERS);

module.exports = config;
