import "./App.css";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import About from "./components/Hero/About/About";
import For from "./components/Hero/For/For";
import Gets from "./components/Hero/Gets/Gets";
import Hero from "./components/Hero/Hero";
import Line from "./components/Line/Line";
import ScrollTop from "./components/ScrollTop/ScrollTop";
import Slider from "./components/Slider/Slider";

function App() {
  return (
    <div className="content">
      <ScrollTop/>
      <Header />
      <Hero />
      <Gets />
      <Line />
      <About />
      <Line />
      <For />
      <Line />
      <Slider/>
      <Footer/>
    </div>
  );
}

export default App;
