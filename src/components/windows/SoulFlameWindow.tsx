import { useEffect, useRef, useState } from 'react'
import { soulFlameDocument, SoulFlameSource } from '../../soulFlame'
import { DraggableWindow } from '../DraggableWindow'

const SoulFlame = () => {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [{ source, run }, setPlaying] = useState<{ source: SoulFlameSource; run: number }>({ source: 'webcam', run: 0 })
  const [status, setStatus] = useState({ text: 'Starting...', isError: false })

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source === frameRef.current?.contentWindow) setStatus(event.data)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  const play = (source: SoulFlameSource) => setPlaying({ source, run: run + 1 })

  return (
    <>
      <div className="window-body demo">
        <section className="field-row">
          <button type="button" onClick={() => play('webcam')}>Webcam</button>
          <button type="button" onClick={() => play('sample')}>Sample video</button>
          <a href="https://ja0n.github.io/soul-flame-cv/" target="_blank" rel="noopener">Open in new tab</a>
        </section>
        <iframe key={run} ref={frameRef} title="Soul Flame demo" srcDoc={soulFlameDocument(source)} />
        {source === 'sample' && (
          <p>
            Video:{' '}
            <a
              href="https://commons.wikimedia.org/wiki/File:American_Sign_Language_demo_-_Travis_Dougherty.ogv"
              target="_blank"
              rel="noopener"
            >
              American Sign Language demo - Travis Dougherty
            </a>{' '}
            by Fuzheado, cut,{' '}
            <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>
          </p>
        )}
      </div>
      <div className="status-bar">
        <p className="status-bar-field" role={status.isError ? 'alert' : 'status'}>{status.text}</p>
      </div>
    </>
  )
}

export const SoulFlameWindow = () => (
  <DraggableWindow id="soul-flame">
    <SoulFlame />
  </DraggableWindow>
)
