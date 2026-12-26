import Hero from "@/components/Hero";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Awards from "@/components/Awards";
import Blog from "@/components/Blog";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";
import { getBlogPostCount, formatPostCount } from "@/lib/blog";

export default async function Home() {
  const postCount = formatPostCount(await getBlogPostCount());

  return (
    <>
      <Hero postCount={postCount} />
      <main className="container">
        <section id="about" className="section">
          <div className="section-title reveal">
            <p className="kicker">who i am</p>
            <h2>Profile</h2>
          </div>
          <div className="bento-grid">
            <About />
            <Certifications />
            <Stack />
          </div>
        </section>

        <Projects />
        <Awards />
        <Blog />
        <Connect />
        <Footer />
      </main>
    </>
  );
}
