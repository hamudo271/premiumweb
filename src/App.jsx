import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import ServiceWeb from './pages/ServiceWeb'
import ServiceRenewal from './pages/ServiceRenewal'
import ServiceManage from './pages/ServiceManage'
import Portfolio from './pages/Portfolio'
import ProposalAd from './pages/ProposalAd'
import ProposalEvent from './pages/ProposalEvent'
import Store from './pages/Store'
import StoreAddon from './pages/StoreAddon'
import Faq from './pages/Faq'
import Column from './pages/Column'
import Contact from './pages/Contact'

function App() {
  return (
    <>
      <Header />
      <main role="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service-web" element={<ServiceWeb />} />
          <Route path="/service-renewal" element={<ServiceRenewal />} />
          <Route path="/service-manage" element={<ServiceManage />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/proposal-ad" element={<ProposalAd />} />
          <Route path="/proposal-event" element={<ProposalEvent />} />
          <Route path="/store" element={<Store />} />
          <Route path="/store-addon" element={<StoreAddon />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/column" element={<Column />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
