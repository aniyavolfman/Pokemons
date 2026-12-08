import logoUrl from '../../../assets/pokemon-logo.svg';
import styles from './Header.module.scss';

export const Header = () => (
  <header className={styles.header}>
    <a className={styles.headerLogoLink} href="/" aria-label="Pokémon Catalog, go to the first page">
      <img className={styles.headerLogo} src={logoUrl} alt="Pokémon" width={269} height={99} />
    </a>
  </header>
);
