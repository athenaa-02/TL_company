import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import About from "./pages/About/About.jsx";
import Blog from "./pages/Blog/Blog.jsx";
import Footer from "./components/layout/Footer.jsx";
import Header from "./components/layout/Header.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import PracticeAreas from "./pages/PracticeAreas/PracticeAreas.jsx";
import ScrollManager from "./components/common/ScrollManager.jsx";
import SocialRail from "./components/common/SocialRail.jsx";
import AdminLayout from "./pages/AdminPanel/AdminLayout.jsx";
import AdminLogin from "./pages/AdminPanel/AdminLogin.jsx";
import AdminLawyers from "./pages/AdminPanel/lawyers/AdminLawyers.jsx";
import LawyerForm from "./pages/AdminPanel/lawyers/LawyerForm.jsx";
import AdminBlogs from "./pages/AdminPanel/blogs/AdminBlogs.jsx";
import BlogForm from "./pages/AdminPanel/blogs/BlogForm.jsx";


function PublicLayout() {
  return (
    <>
      <Header />
      <SocialRail />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/blog" element={<Blog />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/practice-areas" element={<PracticeAreas />}></Route>
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
{/* TODO: re-wrap with <ProtectedRoute> before deploying */}
        <Route
          path="/admin"
          element={
              <AdminLayout />
          }
        >
          <Route index element={<Navigate to="lawyers" replace />} />
          <Route path="lawyers" element={<AdminLawyers />} />
          <Route path="lawyers/new" element={<LawyerForm />} />
          <Route path="lawyers/:id/edit" element={<LawyerForm />} />
          <Route path="blogs" element={<AdminBlogs />} />
          <Route path="blogs/new" element={<BlogForm />} />
          <Route path="blogs/:id/edit" element={<BlogForm />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
