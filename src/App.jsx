import Home from "./pages/Home.jsx";
import Welcome from "./pages/Welcome.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import "./App.css";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

// App component defines the main routing structure for the application.
function App() {
  return (
    <Router>
      <Switch>
        <Route path="/welcome">
          <Welcome />
        </Route>
        <Route path="/about">
          <AboutUs />
        </Route>
        <Route exact path="/">
          <Home />
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
