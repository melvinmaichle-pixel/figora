import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Hooks
import { useSmoothScroll } from "./hooks/useSmoothScroll";

// Layout Components
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import LoadingSpinner from "./components/LoadingSpinner.jsx";

// Lazy load pages for better performance
const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const WorksPage = lazy(() => import("./pages/WorksPage.jsx"));
const Blog = lazy(() => import("./pages/Blog.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Admin = lazy(() => import("./pages/Admin.jsx"));

const App = () => {
    // Use custom smooth scroll hook
    useSmoothScroll();

    return (
        <ErrorBoundary>
            <main>
                <NavBar />
                <Suspense fallback={<LoadingSpinner text="Loading page..." />}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about-us" element={<About />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/services/:slug" element={<Services />} />
                        <Route path="/works" element={<WorksPage />} />
                        <Route path="/works/:slug" element={<WorksPage />} />
                        <Route path="/ideas" element={<Blog />} />
                        <Route path="/ideas/:slug" element={<Blog />} />
                        <Route path="/contact-us" element={<Contact />} />
                        <Route path="/admin" element={<Admin />} />
                    </Routes>
                </Suspense>
                <Footer />
                <ScrollToTop />
            </main>
        </ErrorBoundary>
    );
};

export default App;
