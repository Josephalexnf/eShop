import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Home1 from "./Home1";
import Checkout from "./Checkout";
import Login from "./Login";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/checkout"
          element={
            <>
              <Header />
              <Checkout />
            </>
          }
        />

        <Route
          path="/"
          element={
            <>
              <Header />
              <Home1 />
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
