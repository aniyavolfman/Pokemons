import type { PokemonStat } from '../../../types/pokemon';
import styles from './PokemonStats.module.scss';

interface PokemonStatsProps {
  stats: PokemonStat[];
}

// The highest base stat any Pokémon can have.
const MAX_STAT = 255;

export const PokemonStats = ({ stats }: PokemonStatsProps) => (
  <ul className={styles.stats}>
    {stats.map(({ name, value }) => (
      <li key={name} className={styles.statsItem}>
        <span className={styles.statsName}>{name}</span>
        <span className={styles.statsValue}>{value}</span>
        <meter
          className={styles.statsBar}
          min={0}
          max={MAX_STAT}
          value={value}
          aria-label={`${name}: ${value} of ${MAX_STAT}`}
        />
      </li>
    ))}
  </ul>
);
