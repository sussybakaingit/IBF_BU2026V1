import "./App.css";
import SmoothScroll from "./components/site/SmoothScroll";
import Nav from "./components/site/Nav";
import Hero from "./components/site/Hero";
import Manifesto from "./components/site/Manifesto";
import EditorialMarquee from "./components/site/EditorialMarquee";
import Gallery from "./components/site/Gallery";
import Speakers from "./components/site/Speakers";
import Roadmap from "./components/site/Roadmap";
import Sponsors from "./components/site/Sponsors";
import Footer from "./components/site/Footer";

function App() {
    return (
        <div className="App grain" data-testid="ibf-bu-app">
            <SmoothScroll>
                <Nav />
                <main>
                    <Hero />
                    <Manifesto />
                    <EditorialMarquee />
                    <Gallery />
                    <Speakers />
                    <Roadmap />
                    <Sponsors />
                </main>
                <Footer />
            </SmoothScroll>
        </div>
    );
}

export default App;


