import styles from './Footer.module.scss';

// Read once when the app loads, so render stays pure.
const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  year?: number;
}

export const Footer = ({ year = CURRENT_YEAR }: FooterProps) => (
  <footer className={styles.footer}>
    <p className={styles.footerCopyright}>
      <small>© {year} Pokémon Catalog</small>
    </p>
    <p className={styles.footerSource}>
      <small>
        Data from{' '}
        <a className={styles.footerLink} href="https://pokeapi.co/" target="_blank" rel="noreferrer">
          PokeAPI
        </a>
        , images from{' '}
        <a
          className={styles.footerLink}
          href="https://github.com/PokeAPI/sprites"
          target="_blank"
          rel="noreferrer"
        >
          PokeAPI/sprites
        </a>
        . Pokémon and Pokémon character names are trademarks of Nintendo.
      </small>
    </p>
  </footer>
);
