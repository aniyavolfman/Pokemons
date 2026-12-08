import { useId, type ChangeEvent } from 'react';
import styles from './SearchInput.module.scss';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
}

export const SearchInput = ({ value, onChange, label, placeholder = '' }: SearchInputProps) => {
  const id = useId();
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value);

  return (
    <div className={styles.searchInput} role="search">
      <label htmlFor={id} className={styles.searchInputLabel}>
        {label}
      </label>
      <input
        id={id}
        type="search"
        className={styles.searchInputField}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
      />
    </div>
  );
};
