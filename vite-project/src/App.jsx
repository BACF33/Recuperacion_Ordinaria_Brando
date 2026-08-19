import {BrowserRoutes as Router, Routes, Route} from 'react-router'

import Home from './pages/Home'
import CrudPage from './pages/CrudPage'
import Nav from './pages/Nav'

function App()
{
  return
  (
    <>
      <Router>
        <Nav>
          <Routes>
              <Nav/>
              <Route path = "/" element = {<Home/>}/>
              <Route path = "/crud" element = {<CrudPage/>}/>
          </Routes>
        </Nav>
      </Router>
    </>
  )
}

export default App