import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import ProgressBar from "./components/ProgressBar";
import Loader from "./components/Loader";

import Hero from "./components/Hero";
import About from "./components/About";
import Approach from "./components/Approach";
import Contact from "./components/Contact";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <ProgressBar />
      <Navbar />

      <Hero />
      <About />
      <Approach />
      <Contact />
    </>
  );
}

export default App;