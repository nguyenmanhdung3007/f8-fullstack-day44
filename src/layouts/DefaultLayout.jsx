import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Outlet } from "react-router";

function DefaultLayout() {
  return (
    <div className="flex justify-center items-center flex-col mt-3">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default DefaultLayout;
