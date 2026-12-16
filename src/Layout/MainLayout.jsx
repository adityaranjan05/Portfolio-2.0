import Footer from "./Footer";
import Navbar from "./Navbar";
import { Outlet } from "react-router";

function MainLayout () {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout;