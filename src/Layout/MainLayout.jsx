import Footer from "./Footer";
import Navbar from "./Navbar";
import { Outlet } from "react-router";

function MainLayout () {
  return (
    <div className="selection:bg-cyan-500/40 selection:text-white">
      <Navbar />
      <main className="flex justify-center">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout;