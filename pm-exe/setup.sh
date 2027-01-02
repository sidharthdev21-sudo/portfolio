#!/bin/bash
# Installs everything needed to make a video. Needs Node, Python 3 and ffmpeg.
set -e
cd "$(dirname "$0")"
npm install
npx playwright install chromium || echo "Could not download Chromium; using the one already installed, if any."
pip install -r requirements.txt
# Kokoro voice model (Apache-2.0), about 160 MB
mkdir -p models/weights models/voices models/tmp
npm pack kokoro-fp16-shards@1.0.4 --pack-destination models/tmp
npm pack kokoro-js@1.2.1 --pack-destination models/tmp
tar xzf models/tmp/kokoro-fp16-shards-*.tgz -C models/weights
tar xzf models/tmp/kokoro-js-*.tgz -C models/voices
pip download kokoro-onnx==0.7.0 --no-deps -d models/tmp
python3 -c "import zipfile,glob;open('models/config.json','wb').write(zipfile.ZipFile(glob.glob('models/tmp/*.whl')[0]).read('kokoro_onnx/config.json'))"
rm -rf models/tmp
echo "Ready. Try: ./make.sh ep04"
