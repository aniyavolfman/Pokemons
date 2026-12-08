import type { PokemonDetails } from '../../../types/pokemon';
import { getSpriteUrl } from '../../../utils/pokemonId';
import { PokemonImage } from '../PokemonImage/PokemonImage';
import { PokemonMoves } from '../PokemonMoves/PokemonMoves';
import { PokemonStats } from '../PokemonStats/PokemonStats';
import styles from './PokemonDetail.module.scss';

interface PokemonDetailProps {
  pokemon: PokemonDetails;
}

interface Fact {
  label: string;
  value: string;
}

const formatId = (id: number): string => `#${String(id).padStart(3, '0')}`;

/** Only the facts the API has values for. */
const getFacts = ({ heightM, weightKg, baseExperience }: PokemonDetails): Fact[] => [
  ...(heightM !== undefined ? [{ label: 'Height', value: `${heightM} m` }] : []),
  ...(weightKg !== undefined ? [{ label: 'Weight', value: `${weightKg} kg` }] : []),
  ...(baseExperience !== undefined ? [{ label: 'Base experience', value: String(baseExperience) }] : []),
];

export const PokemonDetail = ({ pokemon }: PokemonDetailProps) => {
  const { id, name, imageUrl, types, abilities, stats, moves } = pokemon;
  const facts = getFacts(pokemon);

  return (
    <div className={styles.detail}>
      <div className={styles.detailSummary}>
        <div className={styles.detailImage}>
          <PokemonImage src={imageUrl} previewSrc={getSpriteUrl(id)} alt={name} />
        </div>
        <div className={styles.detailInfo}>
          <p className={styles.detailId}>{formatId(id)}</p>
          {types.length > 0 && (
            <ul className={styles.detailTypes} aria-label="Types">
              {types.map((type) => (
                <li key={type} className={styles.detailType}>
                  {type}
                </li>
              ))}
            </ul>
          )}
          {facts.length > 0 && (
            <dl className={styles.detailFacts}>
              {facts.map(({ label, value }) => (
                <div key={label} className={styles.detailFact}>
                  <dt className={styles.detailFactLabel}>{label}</dt>
                  <dd className={styles.detailFactValue}>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {abilities.length > 0 && (
            <section className={styles.detailSection}>
              <h3 className={styles.detailHeading}>Abilities</h3>
              <ul className={styles.detailAbilities}>
                {abilities.map(({ name: ability, isHidden }) => (
                  <li key={ability} className={styles.detailAbility}>
                    {ability}
                    {isHidden && <span className={styles.detailHidden}> (hidden)</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
      {stats.length > 0 && (
        <section className={styles.detailSection}>
          <h3 className={styles.detailHeading}>Stats</h3>
          <PokemonStats stats={stats} />
        </section>
      )}
      {moves.length > 0 && (
        <section className={styles.detailSection}>
          <h3 className={styles.detailHeading}>Moves ({moves.length})</h3>
          <PokemonMoves moves={moves} />
        </section>
      )}
    </div>
  );
};
