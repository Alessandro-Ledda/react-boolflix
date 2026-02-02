// importo le rotte
import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
// importo provider


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route>
          <Route index element={<HomePage />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
