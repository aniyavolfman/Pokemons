import { useState } from 'react';
import styles from './PokemonMoves.module.scss';

interface PokemonMovesProps {
  moves: string[];
  /** How many moves show before "Show all". */
  previewCount?: number;
}

export const PokemonMoves = ({ moves, previewCount = 20 }: PokemonMovesProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasMore = moves.length > previewCount;
  const shown = isExpanded || !hasMore ? moves : moves.slice(0, previewCount);

  return (
    <div className={styles.moves}>
      <ul className={styles.movesList}>
        {shown.map((move) => (
          <li key={move} className={styles.movesChip}>
            {move}
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          className={styles.movesToggle}
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((value) => !value)}
        >
          {isExpanded ? 'Show less' : `Show all (${moves.length})`}
        </button>
      )}
    </div>
  );
};
