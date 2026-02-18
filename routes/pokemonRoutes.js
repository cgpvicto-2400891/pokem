import express from 'express';
import pokemonController from '../controllers/pokemonController.js';

const router = express.Router();

router.get('/liste', pokemonController.getAllPokemons);
router.get('/:id', pokemonController.getPokemonById);
router.post('/', pokemonController.createPokemon);
router.put('/:id', pokemonController.updatePokemon);
router.delete('/:id', pokemonController.deletePokemon);

export default router;
