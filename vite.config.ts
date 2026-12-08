import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the project at https://<user>.github.io/Pokemons/
  base: '/Pokemons/',
  plugins: [react()],
})
