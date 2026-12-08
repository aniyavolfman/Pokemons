import logoUrl from '../../../assets/pokemon-logo.svg';
import type { Theme } from '../../../types/theme';
import { ThemeToggle } from '../../ui/ThemeToggle/ThemeToggle';
import styles from './Header.module.scss';

interface HeaderProps {
  theme: Theme;
  onThemeToggle: () => void;
}

export const Header = ({ theme, onThemeToggle }: HeaderProps) => (
  <header className={styles.header}>
    <a className={styles.headerLogoLink} href="/" aria-label="Pokémon Catalog, go to the first page">
      <img className={styles.headerLogo} src={logoUrl} alt="Pokémon" width={269} height={99} />
    </a>
    <div className={styles.headerActions}>
      <ThemeToggle theme={theme} onToggle={onThemeToggle} />
    </div>
  </header>
);
