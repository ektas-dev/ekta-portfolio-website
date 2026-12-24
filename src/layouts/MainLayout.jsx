
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedBackground from "../components/AnimatedBackground";

export default function MainLayout() {
  return (
    <div className="theme-bg relative isolate min-h-screen">
      <AnimatedBackground />

      <div className="relative z-10">
        <Navbar />

        <main>
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
