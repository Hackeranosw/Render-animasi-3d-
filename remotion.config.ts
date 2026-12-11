import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setPixelFormat('yuv420p');
Config.setCodec('h264');
Config.setCrf(18);
// Default 'swangle' (SwiftShader) agar WebGL Three.js berjalan stabil di GitHub Codespaces tanpa GPU
Config.setChromiumOpenGlRenderer('swangle');
Config.setConcurrency(2);
Config.setDelayRenderTimeoutInMilliseconds(180000);
