import React from 'react'
import dynamic from 'next/dynamic'
import Header from './Header'

const AudioPlayer = dynamic(() => import('../AudioPlayer'), {
    ssr: false
  })
  

const Layout = ({ children }) => {
    return <main className="main" >
        <Header />
        { children }
        <AudioPlayer />
    </main>
}

export default Layout;