import '../styles/globals.scss'
import type { AppProps } from 'next/app'
import { store } from '../store'
import { Provider } from 'react-redux'
import { ConfigProvider } from 'antd';
import Layout from '../components/General/Layout'

function MyApp({ Component, pageProps }: AppProps) {
  return <Provider store={store}>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#C1D72E',
        },
      }}
    >
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ConfigProvider>

  </Provider>
}

export default MyApp
