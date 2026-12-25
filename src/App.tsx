import { createBrowserRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from "react-router-dom";
import DemoNotice from "@/components/DemoNotice";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import CourseDetail from "@/pages/CourseDetail";
import CoursesPage from "@/pages/CoursesPage";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import Notice from "@/pages/Notice";

const Layout = () => (
  <>
    <Header />
    <main id="contenido">
      <Outlet />
    </main>
    <Footer />
    <DemoNotice />
    <ScrollRestoration />
  </>
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Index /> },
      { path: "cursos", element: <CoursesPage /> },
      { path: "cursos/:slug", element: <CourseDetail /> },
      { path: "aviso", element: <Notice /> },
      // Direcciones antiguas
      ...["politica-privacidad", "terminos-condiciones", "politica-cookies"].map((path) => ({
        path,
        element: <Navigate to="/aviso" replace />,
      })),
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
