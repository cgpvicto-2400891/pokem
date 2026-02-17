import Pokemon from '../models/pokemonModel.js';

const pokemonController = {
    async getPokemonById(req, res) {
        const { id } = req.params;
        try {
            const pokemon = await Pokemon.findById(id);
            if (!pokemon) {
                return res.status(404).json({ erreur: `Pokemon introuvable avec l'id ${id}` });
            }
            res.status(200).json(pokemon);
        } catch (error) {
            console.error(`Erreur SQL (${error.code}): ${error.message}`);
            res.status(500).json({ erreur: `Echec lors de la récupération du pokemon avec l'id ${id}` });
        }
    },

    async getAllPokemons(req, res) {
        const page = parseInt(req.query.page) || 1;
        const type = req.query.type || '';
        const limit = 25;

        try {
            const { pokemons, total } = await Pokemon.findAll(page, type, limit);
            const totalPage = Math.ceil(total / limit) || 1;

            if (total === 0 && type !== '') {
                return res.status(200).json({
                    pokemons: [],
                    type: type,
                    nombrePokemonTotal: 0,
                    page: page,
                    totalPage: 1
                });
            }

            res.status(200).json({
                pokemons,
                type,
                nombrePokemonTotal: total,
                page,
                totalPage
            });
        } catch (error) {
            console.error(`Erreur SQL (${error.code}): ${error.message}`);
            res.status(500).json({ erreur: "Echec lors de la récupération de la liste des pokemons" });
        }
    },

    async createPokemon(req, res) {
        const { nom, type_primaire, type_secondaire, pv, attaque, defense } = req.body;
        const missingFields = [];
        if (!nom) missingFields.push('nom');
        if (!type_primaire) missingFields.push('type_primaire');
        if (pv === undefined) missingFields.push('pv');
        if (attaque === undefined) missingFields.push('attaque');
        if (defense === undefined) missingFields.push('defense');

        if (missingFields.length > 0) {
            return res.status(400).json({
                erreur: "Le format des données est invalide",
                champ_manquant: missingFields
            });
        }

        try {
            const id = await Pokemon.create(req.body);
            res.status(201).json({
                message: `Le pokemon ${nom} a été ajouté avec succès`,
                pokemon: { id, ...req.body }
            });
        } catch (error) {
            console.error(`Erreur SQL (${error.code}): ${error.message}`);
            res.status(500).json({ erreur: `Echec lors de la création du pokemon ${nom}` });
        }
    },

    async updatePokemon(req, res) {
        const { id } = req.params;
        const { nom, type_primaire, type_secondaire, pv, attaque, defense } = req.body;
        const missingFields = [];
        if (!nom) missingFields.push('nom');
        if (!type_primaire) missingFields.push('type_primaire');
        if (pv === undefined) missingFields.push('pv');
        if (attaque === undefined) missingFields.push('attaque');
        if (defense === undefined) missingFields.push('defense');

        if (missingFields.length > 0) {
            return res.status(400).json({
                erreur: "Le format des données est invalide",
                champ_manquant: missingFields
            });
        }

        try {
            const success = await Pokemon.update(id, req.body);
            if (!success) {
                return res.status(404).json({ erreur: `Le pokemon id ${id} n'existe pas dans la base de données` });
            }
            res.status(200).json({ message: `Le pokemon id ${id} a été modifié avec succès` });
        } catch (error) {
            console.error(`Erreur SQL (${error.code}): ${error.message}`);
            res.status(500).json({ erreur: `Echec lors de la modification du pokemon ${nom || 'inconnu'}` });
        }
    },

    async deletePokemon(req, res) {
        const { id } = req.params;
        try {
            const pokemon = await Pokemon.findById(id);
            const nom = pokemon ? pokemon.nom : 'inconnu';

            const success = await Pokemon.delete(id);
            if (!success) {
                return res.status(404).json({ erreur: `Le pokemon id ${id} n'existe pas dans la base de données` });
            }
            res.status(200).json({ message: `Le pokemon id ${id} a été supprimé avec succès` });
        } catch (error) {
            console.error(`Erreur SQL (${error.code}): ${error.message}`);
            res.status(500).json({ erreur: `Echec lors de la suppression du pokemon id ${id}` });
        }
    }
};

export default pokemonController;
