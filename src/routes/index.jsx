import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/home";
import MainLayout from "../components/layout";
import About from "../pages/about";
import Contact from "../pages/contact";
import Info from "../pages/info";
import Notfound from "../pages/Notfound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "about", element: <About /> },     // ⚡ path: "about", "/" yo‘q
      { path: "contact", element: <Contact /> }, // ⚡ path: "contact"
      { path: "info", element: <Info /> },       // ⚡ path: "info"
    ],
  },
  {
    path: "*", element: <Notfound/>
  },
]);
