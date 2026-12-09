const tableService = require('../services/table.service');
const publicTables = process.env.PUBLIC_TABLES ? process.env.PUBLIC_TABLES.split(',').map(table => table.trim()) : [];

const selectAll = async (req, res) => {
        let table = req.params.table;
        let public = req.originalUrl.split('/')[1];
    if (public == 'public' && !publicTables.includes(table)) {
        return res.status(403).json({ error: 'Access denied to this table' });
    }
    try {
        const results = await tableService.selectAll(table);
        return res.status(200).json(results);
    } catch (err) {
        return res.status(500).json({ error: 'Database query error: ' + err.message });
    }
}

const selectById = async (req, res) => {
    let table = req.params.table;
    let id = req.params.id;
    let public = req.originalUrl.split('/')[1];

    if (public == 'public' && !publicTables.includes(table)) {
        return res.status(403).json({ error: 'Access denied to this table' });
    }
    try {
        const results = await tableService.select(table, 'ID','eq', id);
        return res.status(200).json(results);
    } catch (err) {
        return res.status(500).json({ error: 'Database query error: ' + err.message });
    }
}
const selectByField = async (req, res) => {
    let table = req.params.table;
    let field = req.params.field;
    let value = req.params.value;
    let public = req.originalUrl.split('/')[1];

    if (public == 'public' && !publicTables.includes(table)) {
        return res.status(403).json({ error: 'Access denied to this table' });
    }
    try {
        const results = await tableService.select(table, field, 'eq', value);
        return res.status(200).json(results);
    } catch (err) {
        return res.status(500).json({ error: 'Database query error: ' + err.message });
    }
}


const selectByOps = async (req, res) => {
    let table = req.params.table;
    let field = req.params.field;
    let op = getOps(req.params.operator);
    let value = req.params.value;
    let public = req.originalUrl.split('/')[1];

    if (public == 'public' && !publicTables.includes(table)) {
        return res.status(403).json({ error: 'Access denied to this table' });
    }
    try {
        const results = await tableService.select(table, field, op, value);
        return res.status(200).json(results);
    } catch (err) {
        return res.status(500).json({ error: 'Database query error: ' + err.message });
    }
}

const insert = async (req, res) => {
    let table = req.params.table;
    let data = req.body;
    try {
        const results = await tableService.insert(table, data);
        return res.status(200).json(results);
    } catch (err) {
        return res.status(500).json({ error: 'Database query error: ' + err.message });
    }
}

const updateById = async (req, res) => {}

const updateByField = async (req, res) => {}

const updateByOps = async (req, res) => {}

const updateAll = async (req, res) => {}

const removeById = async (req, res) => {}

const removeByField = async (req, res) => {}

const removeByOps = async (req, res) => {}

const removeAll = async (req, res) => {}

module.exports = {
    selectAll,
    selectById,
    selectByField,
    selectByOps,
    insert,
    updateById,
    updateByField,
    updateByOps,
    updateAll,
    removeById,
    removeByField,
    removeByOps,
    removeAll
};