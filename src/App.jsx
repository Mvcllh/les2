import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Story from "./components/Story";
import Capabilities from "./components/Capabilities";
import Amazing from "./components/Amazing";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Header />
      <Story />
      <Capabilities />
      <Amazing />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
