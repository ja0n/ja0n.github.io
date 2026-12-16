export interface Project {
  name: string
  description: string
  tech: string
  url?: string
  demo?: string
}

// TODO: confirm driver-cli and the 98.css fork with Jaon, then add them here.
export const projects: Project[] = [
  {
    name: 'Wirer',
    description:
      'Build interfaces out of nodes you connect with wires. The nodes are your own React components, and the resulting flow runs in the browser or in Node.js.',
    tech: 'TypeScript, React',
    url: 'https://github.com/ja0n/wirer',
    demo: 'https://ja0n.github.io/wirer/',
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
  },
  {
    name: 'Soul Flame CV',
    description: 'Sets people on fire, harmlessly. A video filter for files or a live webcam.',
    tech: 'Python, OpenCV, pygame',
    url: 'https://github.com/ja0n/soul_flame_cv',
  },
]
