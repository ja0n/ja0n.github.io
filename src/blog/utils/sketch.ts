export interface SketchBlock {
  kind?: string;
  code: string;
}

/** A step needs the blocks before it, a full sketch runs alone. */
export const sketchCode = (blocks: SketchBlock[], index: number) =>
  blocks[index].kind === 'full'
    ? blocks[index].code
    : blocks
        .slice(0, index + 1)
        .filter(block => block.kind !== 'full')
        .map(block => block.code)
        .join('\n');

export const sketchDocument = (code: string) => `<!doctype html>
<style>
  body { margin: 0; background: #000; color: #fff; font: 14px sans-serif; }
  canvas { display: block; width: 100% !important; height: auto !important; }
</style>
<body>
<script>
  // Game keys would otherwise scroll the blog behind the sketch
  addEventListener('keydown', event => {
    if (event.key === ' ' || event.key.startsWith('Arrow')) event.preventDefault();
  });
</script>
<script
  src="https://cdn.jsdelivr.net/npm/p5@1.11.10/lib/p5.min.js"
  integrity="sha384-z1gVSMXLFv7PQ/p9ABycq4hkYmydtIb2aM6a4s+Xa2pp1DkEprxWCYZ145gFv3VA"
  crossorigin="anonymous"
  onerror="document.body.textContent = 'Could not load p5.js. Check your connection and press Run again.'"
></script>
<script>${code.replace(/<\/script/gi, '<\\/script')}</script>
</body>`;
