import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ContentProvider } from "./context/ContentContext";
import Navbar from "./components/Navbar";
import PageOne from "./pages/PageOne";
import PageTwo from "./pages/PageTwo";
import PageThree from "./pages/PageThree";
import PageFour from "./pages/PageFour";
import PageFive from "./pages/PageFive";
import PageSix from "./pages/PageSix";
import PageSeven from "./pages/PageSeven";
import PageEight from "./pages/PageEight";
import PageNine from "./pages/PageNine";
import PageTen from "./pages/PageTen";
import PageEleven from "./pages/PageEleven";
import PageTwelve from "./pages/PageTwelve";
import Footer from "./pages/Footer";
import AdminPanel from "./admin/AdminPanel";
import PremiumPage from "./pages/PremiumPage";
import Gallery from "./pages/Gallery";
import PhotoEditor from "./pages/PhotoEditor";

function HomePage() {
  return (
    <>
      <Navbar />
      <PageOne />
      <PageTwo />
      <PageThree />
      <PageFour />
      <PageFive />
      <PageSix />
      <PageSeven />
      <PageEight />
      <PageNine />
      <PageTen />
      <PageEleven />
      <PageTwelve />
      <Footer />
    </>
  );
}

function App() {
  return (
    <ContentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"           element={<HomePage />} />
          <Route path="/PremiumPage" element={<PremiumPage />} />
          <Route path="/admin"      element={<AdminPanel />} />
          <Route path="/Gallery"    element={<Gallery />} />
          <Route path="/editor/:id" element={<PhotoEditor />} />
        </Routes>
      </BrowserRouter>
    </ContentProvider>
  );
}

export default App;
