import db from '../config/db.js';

const Pokemon = {
    async findById(id) {
        const { rows } = await db.query('SELECT * FROM pokemon WHERE id = $1', [id]);
        return rows[0];
    },

    async findAll(page = 1, type = '', limit = 25) {
        const offset = (page - 1) * limit;
        let query = 'SELECT * FROM pokemon';
        let countQuery = 'SELECT COUNT(*) as total FROM pokemon';
        const params = [];
        const countParams = [];
        let paramIndex = 1;
        let countParamIndex = 1;

        if (type) {
            query += ` WHERE type_primaire = $${paramIndex++}`;
            countQuery += ` WHERE type_primaire = $${countParamIndex++}`;
            params.push(type);
            countParams.push(type);
        }

        query += ` LIMIT $${paramIndex++} OFFSET $${paramIndex++}`;
        params.push(limit, offset);

        const { rows } = await db.query(query, params);
        const countResult = await db.query(countQuery, countParams);

        return {
            pokemons: rows,
            total: parseInt(countResult.rows[0].total)
        };
    },

    async create(data) {
        const { nom, type_primaire, type_secondaire, pv, attaque, defense } = data;
        const { rows } = await db.query(
            'INSERT INTO pokemon (nom, type_primaire, type_secondaire, pv, attaque, defense) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
            [nom, type_primaire, type_secondaire || '', pv, attaque, defense]
        );
        return rows[0].id;
    },

    async update(id, data) {
        const { nom, type_primaire, type_secondaire, pv, attaque, defense } = data;
        const result = await db.query(
            'UPDATE pokemon SET nom = $1, type_primaire = $2, type_secondaire = $3, pv = $4, attaque = $5, defense = $6 WHERE id = $7',
            [nom, type_primaire, type_secondaire || '', pv, attaque, defense, id]
        );
        return result.rowCount > 0;
    },

    async delete(id) {
        const result = await db.query('DELETE FROM pokemon WHERE id = $1', [id]);
        return result.rowCount > 0;
    }
};

export default Pokemon;
