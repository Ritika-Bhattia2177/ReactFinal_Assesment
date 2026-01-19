import { BrowserRouter, Routes, Route} from "react-router-dom";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Favourites from "./pages/Favourites";


function App() {
  return (
    <BrowserRouter>
    <Navigation />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movie/:id" element={<Details />} />
      <Route path="/favourites" element={<Favourites />} />
      </Routes>
      </BrowserRouter>
  )
}


export default App;