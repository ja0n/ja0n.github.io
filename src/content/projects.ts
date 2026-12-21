export interface Project {
  name: string
  description: string
  tech: string
  url?: string
  demo?: string
  /** Id of the window that runs the demo on the desktop */
  demoWindow?: string
}

export const projects: Project[] = [
  {
    name: 'Wirer',
    description:
      'Build interfaces out of nodes you connect with wires. The nodes are your own React components, and the resulting flow runs in the browser or in Node.js.',
    tech: 'TypeScript, React',
    url: 'https://github.com/ja0n/wirer',
    demo: 'https://ja0n.github.io/wirer/?path=/story/demos--fractal-tree',
    demoWindow: 'wirer-demos',
  },
  {
    name: 'Table extractor',
    description:
      'Finds tables in PDFs and photos and reads their contents, using computer vision and OCR.',
    tech: 'Python, OpenCV, Tesseract, PaddleOCR',
    url: 'https://github.com/ja0n/table-ocrer',
  },
  {
    name: 'plotter.js',
    description: 'Draws math functions on a canvas. Give it "x * x" and a color.',
    tech: 'JavaScript',
    url: 'https://github.com/ja0n/plotter.js',
    demo: 'https://ja0n.github.io/plotter.js/',
    demoWindow: 'plotter',
  },
  {
    name: 'Soul Flame CV',
    description: 'A video filter that wraps people in flames, from a file or a live webcam.',
    tech: 'Python, OpenCV, pygame. Web version: JavaScript, WebGL, MediaPipe',
    url: 'https://github.com/ja0n/soul-flame-cv',
    demo: 'https://ja0n.github.io/soul-flame-cv/',
    demoWindow: 'soul-flame',
  },
]
