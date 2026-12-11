import '@/styles/globals.css'
import localFont from 'next/font/local'

const spaceGrotesk = localFont({
  src: '../assets/fonts/space-grotesk-latin.woff2',
  weight: '300 700',
  style: 'normal',
  variable: '--font-space-grotesk',
  display: 'swap',
})

export default function App({ Component, pageProps }) {
  return (
    <div className={spaceGrotesk.variable}>
      <Component {...pageProps} />
    </div>
  )
}
