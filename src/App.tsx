import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import MyNavBar from "./components/MyNavBar";
import MyCardList from "./components/MyCardList";
import { BrowserRouter, Route, Routes } from "react-router";
import Details from "./components/Details";
import { Container } from "react-bootstrap";

function App() {
  return (
    <BrowserRouter>
      <header>
        <MyNavBar />
      </header>

      <hr className="border-white opacity-100" />

      <main>
        <Routes>
          <Route path="/" element={<MyCardList />} />

          <Route path="/details/:id" element={<Details />} />

          <Route
            path="*"
            element={
              <Container className="text-white text-center mt-5">
                <h2>404 - Page Not Found!</h2>
              </Container>
            }
          />
        </Routes>
      </main>

      <footer></footer>
    </BrowserRouter>
  );
}

export default App;
