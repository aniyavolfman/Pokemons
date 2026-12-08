import { ToastContainer } from 'react-toastify';
import { Footer } from './components/layout/Footer/Footer';
import { Header } from './components/layout/Header/Header';
import { ScrollTopButton } from './components/ui/ScrollTopButton/ScrollTopButton';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';

const App = () => (
  <>
    <Header />
    <CatalogPage />
    <Footer />
    <ScrollTopButton />
    <ToastContainer position="top-right" />
  </>
);

export default App;
