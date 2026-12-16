import { Config } from '@remotion/cli/config';
import fs from 'fs';

Config.setEntryPoint('src/index.ts');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
// Use a locally installed headless Chrome when one exists (cloud sandbox); otherwise Remotion downloads its own.
const localChrome = '/opt/pw-browsers/chromium_headless_shell';
if (fs.existsSync(localChrome)) Config.setBrowserExecutable(localChrome);
