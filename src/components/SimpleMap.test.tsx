import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { test, expect, vi } from 'vitest';
import SimpleMap from './SimpleMap';

test('contacts provide the original location even without Google billing', () => {
    vi.stubEnv('VITE_MAPS_PROVIDER', 'osm');
    try {
        const html = ReactDOMServer.renderToStaticMarkup(<SimpleMap />);
        expect(html).toContain('www.openstreetmap.org/export/embed.html');
        expect(html).toContain('marker=53.902227%2C27.561807');
        expect(html).toContain('www.google.com/maps/search/');
    } finally { vi.unstubAllEnvs(); }
});
