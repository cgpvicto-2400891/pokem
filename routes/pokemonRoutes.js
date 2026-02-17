import express from 'express';
import pokemonController from '../controllers/pokemonController.js';

const router = express.Router();

/**
 * @openapi
 * components:
 *   schemas:
 *     Pokemon:
 *       type: object
 *       required:
 *         - nom
 *         - type_primaire
 *         - pv
 *         - attaque
 *         - defense
 *       properties:
 *         id:
 *           type: integer
 *           description: L'ID auto-généré du pokemon
 *         nom:
 *           type: string
 *           description: Le nom du pokemon
 *         type_primaire:
 *           type: string
 *           description: Le type primaire du pokemon
 *         type_secondaire:
 *           type: string
 *           description: Le type secondaire du pokemon
 *         pv:
 *           type: integer
 *           description: Points de vie
 *         attaque:
 *           type: integer
 *           description: Points d'attaque
 *         defense:
 *           type: integer
 *           description: Points de défense
 *       example:
 *         nom: Bulbasaur
 *         type_primaire: Grass
 *         type_secondaire: Poison
 *         pv: 45
 *         attaque: 49
 *         defense: 49
 */

/**
 * @openapi
 * /api/pokemons/liste:
 *   get:
 *     summary: Affiche une liste paginée de tous les pokemons
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Numéro de la page
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *         description: Filtrer par type primaire
 *     responses:
 *       200:
 *         description: Succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 pokemons:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Pokemon'
 *                 type:
 *                   type: string
 *                 nombrePokemonTotal:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 totalPage:
 *                   type: integer
 */
router.get('/liste', pokemonController.getAllPokemons);

/**
 * @openapi
 * /api/pokemons/{id}:
 *   get:
 *     summary: Afficher un pokemon selon son id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pokemon'
 *       404:
 *         description: Le pokemon n'est pas trouvé
 *       500:
 *         description: Erreur serveur
 */
router.get('/:id', pokemonController.getPokemonById);

/**
 * @openapi
 * /api/pokemons:
 *   post:
 *     summary: Ajouter un pokemon
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pokemon'
 *     responses:
 *       201:
 *         description: Succès
 *       400:
 *         description: Format invalide
 *       500:
 *         description: Erreur serveur
 */
router.post('/', pokemonController.createPokemon);

/**
 * @openapi
 * /api/pokemons/{id}:
 *   put:
 *     summary: Modifier un pokemon
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pokemon'
 *     responses:
 *       200:
 *         description: Succès
 *       404:
 *         description: ID introuvable
 *       400:
 *         description: Format invalide
 *       500:
 *         description: Erreur serveur
 */
router.put('/:id', pokemonController.updatePokemon);

/**
 * @openapi
 * /api/pokemons/{id}:
 *   delete:
 *     summary: Supprimer un pokemon
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Succès
 *       404:
 *         description: ID introuvable
 *       500:
 *         description: Erreur serveur
 */
router.delete('/:id', pokemonController.deletePokemon);

export default router;
