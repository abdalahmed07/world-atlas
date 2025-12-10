import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Country from "./pages/Country";
import About from "./pages/About";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import AppLayout from "./Components/Layout/AppLayout";
import ErrorPage from "./pages/ErrorPage";
import CountryDetails from "./Components/Layout/CountryDetails";

const App = () => {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<AppLayout />,
      errorElement: <ErrorPage />,
      children : [
          {
      path: "/",
      element: <Home />,
    },
    {
      path: "about",
      element: <About />,
    },
    {
      path: "country",
      element: <Country />,
    },

     {
      path: "country/:id",
      element: <CountryDetails  />,
    },

    {
      path: "contact",
      element: <Contact />,
    },
  ]
    },

  
  ]);

  return (
    <>
      <RouterProvider router={router} />
      
    </>
  );
};

export default App;
