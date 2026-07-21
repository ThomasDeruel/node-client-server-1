import { builtinModules } from 'node:module';
import { defineConfig } from 'rolldown';
import copy from 'rollup-plugin-copy';

export default defineConfig({
    input: 'src/index.ts',
    output: {
        file: 'dist/bundle.js',
        sourcemap: true,
        minify: true,
    },
    external: [...builtinModules, ...builtinModules.map((m) => `node:${m}`)],
    platform: 'node',
    plugins: [
        copy({
            targets: [{ src: 'src/public', dest: 'dist' }],
        }),
    ],
});
