import { useRoutes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import { Home } from "./pages/Home";

const Router = () => {
  const routes = [
    {
      path: "/",
      element: <Home />,
    },
  
  ];

  return useRoutes([
    {
      element: <MainLayout />,
      children: routes,
    },
  ]);
};

export default Router;
