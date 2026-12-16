/// <reference types="vite/client" />

declare module '*.md' {
  const document: import('./blog/types').MarkdownDocument
  export default document
}

declare module 'jquery.ripples'
