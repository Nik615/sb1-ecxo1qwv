import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ApartmentsPage } from './pages/ApartmentsPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { BookingProcessPage } from './pages/BookingProcessPage';
import { AboutContactPage } from './pages/AboutContactPage';
import { FAQPage } from './pages/FAQPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/appartamenti" element={<ApartmentsPage />} />
          <Route path="/appartamento/:slug" element={<PropertyDetailPage />} />
          <Route path="/servizi" element={<ServicesPage />} />
          <Route path="/come-prenotare" element={<BookingProcessPage />} />
          <Route path="/chi-siamo" element={<AboutContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
