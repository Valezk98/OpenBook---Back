import { Outlet } from "react-router-dom";
import Navbar from "./Nav.jsx";
import Footer from "./Footer.jsx";
import { ToastContainer } from "react-toastify";

export default function Layout() {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />

            <ToastContainer
                position="bottom-right"
                autoClose={3000}
                theme="light"
                newestOnTop
            />
        </>
    );
}