import {defineConfig} from 'vite';export default defineConfig({base:'./',build:{rollupOptions:{input:['index.html','game/2d.html','game/3d.html','motion/index.html']}}});
