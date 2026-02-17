import db from '../config/db.js';

const Pokemon = {
    async findById(id) {
        const [rows] = await db.execute('SELECT * FROM pokemon WHERE id = ?', [id]);
        return rows[0];
    },

    async findAll(page = 1, type = '', limit = 25) {
        const offset = (page - 1) * limit;
        let query = 'SELECT * FROM pokemon';
        let countQuery = 'SELECT COUNT(*) as total FROM pokemon';
        const params = [];
        const countParams = [];

        if (type) {
            query += ' WHERE type_primaire = ?';
            countQuery += ' WHERE type_primaire = ?';
            params.push(type);
            countParams.push(type);
        }

        query += ' LIMIT ? OFFSET ?';
        params.push(limit, offset);

        const [rows] = await db.query(query, params);
        const [countRows] = await db.query(countQuery, countParams);

        return {
            pokemons: rows,
            total: countRows[0].total
        };
    },

    async create(data) {
        const { nom, type_primaire, type_secondaire, pv, attaque, defense } = data;
        const [result] = await db.execute(
            'INSERT INTO pokemon (nom, type_primaire, type_secondaire, pv, attaque, defense) VALUES (?, ?, ?, ?, ?, ?)',
            [nom, type_primaire, type_secondaire || '', pv, attaque, defense]
        );
        return result.insertId;
    },

    async update(id, data) {
        const { nom, type_primaire, type_secondaire, pv, attaque, defense } = data;
        const [result] = await db.execute(
            'UPDATE pokemon SET nom = ?, type_primaire = ?, type_secondaire = ?, pv = ?, attaque = ?, defense = ? WHERE id = ?',
            [nom, type_primaire, type_secondaire || '', pv, attaque, defense, id]
        );
        return result.affectedRows > 0;
    },

    async delete(id) {
        const [result] = await db.execute('DELETE FROM pokemon WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

export default Pokemon;
