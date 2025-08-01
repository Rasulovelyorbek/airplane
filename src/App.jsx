import Biznes from "./components/Biznes";
import Charters from "./components/Charters";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Membership from "./components/Membership";
import Navbar from "./components/Navbar";
import Private from "./components/Private";
import "./index.css";

const App = () => {
  return (
    <div className="">
      <div className="bg">
        <Navbar />
        <Header />
      </div>
      <Biznes />
      <Private />
      <Charters />
      <Membership />
      <Footer />
    </div>
  );
};

export default App;
