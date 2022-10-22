import '../styles/globals.scss'
import type { AppProps } from 'next/app'
import { store } from '../store'
import { Provider } from 'react-redux'

function MyApp({ Component, pageProps }: AppProps) {
  return <Provider store={store}>
    <h1>Do not Change</h1>
    <Component {...pageProps} />
  </Provider>
}

export default MyApp
