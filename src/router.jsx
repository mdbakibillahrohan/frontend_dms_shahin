import { createBrowserRouter } from "react-router";
import AuthLayout from "./layouts/AuthLayout";
import MainLayout from "./layouts/MainLayout";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignUpPage";
import AuthGuard from "./guards/AuthGuard";

const router = createBrowserRouter([
  {
    path: "auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <LoginPage />
      },
      {
        path: "signup",
        element: <SignupPage />
      }
    ]
  },
  {
    path: "/",
    element: <AuthGuard><MainLayout /></AuthGuard>,
    children: []
  },
  {
    path: "*",
    element: <>Ooops your page not found</>
  }
]);


export default router;