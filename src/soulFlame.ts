export type SoulFlameSource = 'webcam' | 'sample'

/** The effect cannot be stopped, so it gets a page of its own that ends with the iframe holding it. */
export const soulFlameDocument = (source: SoulFlameSource) => `<!doctype html>
<style>
  html, body { height: 100%; margin: 0; overflow: hidden; background: #000; }
  canvas { display: block; width: 100%; height: 100%; object-fit: contain; scale: -1 1; }
  /* Some browsers stop decoding a video with display: none */
  video { position: absolute; width: 1px; height: 1px; opacity: 0; }
</style>
<canvas></canvas>
<video playsinline muted loop></video>
<script type="module">
  const onStatus = (text, isError = false) => parent.postMessage({ text, isError }, window.origin);
  const video = document.querySelector('video');

  try {
    if (${source === 'webcam'}) {
      onStatus('Waiting for the webcam...');
      video.srcObject = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 800 }, height: { ideal: 600 } },
      }).catch(error => {
        throw new Error('No webcam (' + error.message + '). Try the sample video.');
      });
    } else {
      onStatus('Loading the sample video...');
      video.src = '/soul-flame-cv/sampleVideo.webm';
    }
    const { createSoulFlame } = await import('/soul-flame-cv/soul-flame.js');
    const effect = createSoulFlame({ canvas: document.querySelector('canvas'), video, onStatus });
    await video.play();
    effect.start('${source === 'webcam' ? 'webcam' : 'sample video'}');
  } catch (error) {
    onStatus(error.message, true);
  }
</script>`
