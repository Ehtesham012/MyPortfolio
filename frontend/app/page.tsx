import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Video from "../components/Video";
import Chatbot from "../components/Chatbot";

export default function Home() {
  return (
    <main className="font-sans bg-gray-900 text-gray-100 min-h-screen">

      <Hero />
      <About />
      <Projects />
      <Skills />
      <Video />
      <Chatbot />
    </main>
  );
}
