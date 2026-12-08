import { ToastContainer } from 'react-toastify';
import { useTheme } from './hooks/useTheme';
import { Footer } from './components/layout/Footer/Footer';
import { Header } from './components/layout/Header/Header';
import { ScrollTopButton } from './components/ui/ScrollTopButton/ScrollTopButton';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';

const App = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Header theme={theme} onThemeToggle={toggleTheme} />
      <CatalogPage />
      <Footer />
      <ScrollTopButton />
      <ToastContainer position="top-right" theme={theme} />
    </>
  );
};

export default App;
