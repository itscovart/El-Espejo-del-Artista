import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero.tsx";

function MainLayout({ user }) {
  return (
    <div className="min-h-screen">
      <Navbar user={user}/>

      <main>
        <Hero />
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
