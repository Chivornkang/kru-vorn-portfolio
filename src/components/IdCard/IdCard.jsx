import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'
import { RotateCw } from 'lucide-react'
import { me } from '../../data/data.js'
import { useLang } from '../../lib/lang.js'
import './IdCard.css'

const Mark = () => <img className="mark" src="/favicon.svg" alt="" />

export default function IdCard() {
  const { t } = useLang()
  const [flip, setFlip] = useState(false)
  const [qr, setQr] = useState('')
  const tilt = useRef(null)
  useEffect(() => { QRCode.toDataURL(me.telegram, { margin: 1, width: 320, color: { dark: '#14336b' } }).then(setQr) }, [])

  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    const s = tilt.current.style
    s.setProperty('--rx', `${(0.5 - y) * 14}deg`); s.setProperty('--ry', `${(x - 0.5) * 18}deg`)
    s.setProperty('--gx', `${x * 100}%`); s.setProperty('--gy', `${y * 100}%`)
  }
  const leave = () => { const s = tilt.current.style; s.setProperty('--rx', '0deg'); s.setProperty('--ry', '0deg') }

  return (
    <div className="lanyard">
      <div className="strap"><span>CHIVORN·CHIVORN·CHIVORN</span></div>
      <div className="clip" />
      <div className="stage" onPointerMove={move} onPointerLeave={leave}>
        <div className="tilt" ref={tilt}>
          <button className={'card3d' + (flip ? ' flip' : '')} onClick={() => setFlip(!flip)} aria-label="Flip ID card">
            <span className="face front">
              <span className="top">
                <img className="moeys" src="/moeys.png" alt="MoEYS logo" />
                <span><strong>{me.school[0]}</strong><small>{me.school[1]}</small></span>
              </span>
              <span className="title"><strong>ប័ណ្ណប្រវត្តិរូបសង្ខេប</strong><small>Kru ID CARD</small></span>
              <span className="photo"><img src="/photo.jpg" alt={me.en} /></span>
              <span className="name">{me.km}</span>
              <span className="latin">{me.en}</span>
              <span className="role">{t(me.role)}</span>
              <span className="info">
                {/* <span><em>{t(['ថ្ងៃកំណើត', 'Born'])}</em>{t(me.born)}</span> */}
                <span><em>{t(['សញ្ជាតិ', 'Nationality'])}</em>{t(me.nationality)}</span>
                <span><em>{t(['ភាសា', 'Languages'])}</em>{t(me.langs)}</span>
              </span>
              <span className="bottom">{t(me.mission)}<small>{t(['ប័ណ្ណផ្ទាល់ខ្លួន មិនមែនប័ណ្ណផ្លូវការ', 'Personal portfolio card, not an official ID'])}</small></span>
              <span className="holo" />
            </span>
            <span className="face back">
              <span className="top"><Mark /><span><strong>{me.km}</strong><small>{me.en}</small></span></span>
              <span className="qr">{qr && <img src={qr} alt="QR code to Telegram @chivornkang" />}</span>
              <small>{t(['ស្កេនដើម្បីផ្ញើសារតាម Telegram', 'Scan to message me on Telegram'])}</small>
              <span className="info">
                <span><em>Email</em>{me.email}</span>
                <span><em>{t(['ទូរស័ព្ទ', 'Phone'])}</em>{me.phone}</span>
                <span><em>Telegram</em>@chivornkang</span>
                <span><em>GitHub</em>Chivornkang</span>
              </span>
              <span className="bars" />
              <span className="bottom">{t(['ប័ណ្ណផ្ទាល់ខ្លួនសម្រាប់វេបសាយ', 'Personal website card, not an official ID'])}</span>
              <span className="holo" />
            </span>
          </button>
        </div>
      </div>
      {/* <p className="hint"><RotateCw size={14} /> {t(['ចុចលើប័ណ្ណដើម្បីត្រឡប់', 'Tap the card to flip'])}</p> */}
    </div>
  )
}
