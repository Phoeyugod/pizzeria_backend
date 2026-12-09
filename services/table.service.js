var db = require('../utils/database');

const selectAll = (table) => {
    return new Promise((resolve, reject) => {
        db.query(`SELECT * FROM ${table}`, (err, rows) => {
            if (err) return reject(err);
            resolve(rows);
        });
    });
};

const select = (table, field, op, value) => {
    op = getOps(op);
    if(op === 'LIKE' || op === 'NOT LIKE') {
        value = '%' + value + '%';
    }
    return new Promise((resolve, reject) => {
        db.query(`SELECT * FROM ${table}
            WHERE ${field} ${op} ?`, [value], (err, rows) => {
            if (err) return reject(err);
            resolve(rows);
        });
    });
};

const insert = (table, data) => {

    return new Promise((resolve, reject) => {
       let fields = Object.keys(data).join(', ');
       let values = "'" + Object.values(data).join("', '") + "'";
       db.query(`INSERT INTO ${table} (${fields}) VALUES (${values})`, (err, results) => {
           if (err) return reject(err);
           resolve({ message: 'Record inserted successfully', id: results.insertId });
       });
   });
};

const update = (table, data, id) => {
    return new Promise((resolve, reject) => {
        const keys = Object.keys(data);
        const values = Object.values(data);
        const setClause = keys.map(key => `${key} = ?`).join(', ');
        const query = `UPDATE ${table} SET ${setClause} WHERE id = ?`;
        db.query(query, [...values, id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

const remove = (table, field, op, value, data) => {}

const removeAll = (table) => {}

const getOps = (op) => {
    switch (op) {
        case 'eq':
            return '=';
        case 'lt':
            return '<';                     
        case 'gt':
            return '>';
        case 'lte':
            return '<=';        
        case 'gte':
            return '>=';        
        case 'ne':
            return '<>';                            
        case 'lk':
            return 'LIKE'; 
        case 'nlk':
            return 'NOT LIKE';        
        case 'nt':
            return 'NOT';
        default:
            throw new Error('Invalid operator');
    }
}

module.exports = {
    selectAll,
    select,
    insert,
    update,
    remove,
    removeAll
}
