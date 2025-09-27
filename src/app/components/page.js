import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-800">
          Welcome to Next.js + TailwindCSS 🚀
        </h1>
      </main>
      <Footer />
    </>
  );
}
