import type { Pokemon, PokemonDetails } from '../../../types/pokemon';
import type { LoadError } from '../../../utils/loadError';
import { ErrorState } from '../../ui/ErrorState/ErrorState';
import { Loader } from '../../ui/Loader/Loader';
import { Modal } from '../../ui/Modal/Modal';
import { PokemonDetail } from '../PokemonDetail/PokemonDetail';

interface PokemonDetailModalProps {
  pokemon: Pokemon;
  details: PokemonDetails | null;
  isLoading: boolean;
  error: LoadError | null;
  onRetry: () => void;
  onClose: () => void;
}

export const PokemonDetailModal = ({
  pokemon,
  details,
  isLoading,
  error,
  onRetry,
  onClose,
}: PokemonDetailModalProps) => (
  <Modal title={pokemon.name} onClose={onClose}>
    {isLoading && <Loader label="Loading details…" />}
    {!isLoading && error && (
      <ErrorState message="We couldn't load this Pokémon's details." onRetry={onRetry} />
    )}
    {!isLoading && !error && details && <PokemonDetail pokemon={details} />}
  </Modal>
);
