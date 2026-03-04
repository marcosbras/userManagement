// Store simples em memória para usuários
let users = [];
let nextId = 1;

function create(userData) {
    const user = { id: nextId++, ...userData };
    users.push(user);
    return user;
}

function findAll() {
    return users;
}

function findById(id) {
    return users.find(u => u.id === Number(id)) || null;
}

function updateById(id, data) {
    const user = findById(id);
    if (!user) return null;
    Object.assign(user, data);
    return user;
}

function deleteById(id) {
    const idx = users.findIndex(u => u.id === Number(id));
    if (idx === -1) return null;
    const [removed] = users.splice(idx, 1);
    return removed;
}

function clearAll() {
    users = [];
    nextId = 1;
}

module.exports = {
    create,
    findAll,
    findById,
    updateById,
    deleteById,
    clearAll
};