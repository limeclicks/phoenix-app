import '../styles/globals.scss'
import type { AppProps } from 'next/app'
import { store } from '../store'
import { Provider } from 'react-redux'
import dynamic from 'next/dynamic'
const AudioPlayer = dynamic(() => import('../components/AudioPlayer'), {
  ssr: false
})

function MyApp({ Component, pageProps }: AppProps) {
  return <Provider store={store}>
    <Component {...pageProps} />
    <AudioPlayer />
  </Provider>
}

export default MyApp
