import { Provider } from 'react-redux'
import { store } from './store'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { MainContainer, GlobalStyle } from './styles'
import Header from './components/Header'
import Home from './pages/Home'
import Cadastro from './pages/Cadastro'

function App() {
  return (
    <Provider store={store}>
      <Router>
        <GlobalStyle />
        <MainContainer>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/cadastro/:id" element={<Cadastro />} />
          </Routes>
        </MainContainer>
      </Router>
    </Provider>
  )
}

export default App
