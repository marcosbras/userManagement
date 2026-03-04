const User = require('../models/userModel');

// Lógica de negócios relacionada ao usuário usando o store em memória

const createUser = (req, res) => {
    const user = User.create(req.body);
    res.status(201).json({ message: 'Usuário criado com sucesso', user });
};

const getAllUsers = (req, res) => {
    const users = User.findAll();
    res.status(200).json({ users });
};

const getUserById = (req, res) => {
    const user = User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
    res.status(200).json({ user });
};

const updateUser = (req, res) => {
    const updated = User.updateById(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Usuário não encontrado' });
    res.status(200).json({ message: 'Usuário atualizado', user: updated });
};

const deleteUser = (req, res) => {
    const removed = User.deleteById(req.params.id);
    if (!removed) return res.status(404).json({ message: 'Usuário não encontrado' });
    res.status(200).json({ message: 'Usuário deletado', user: removed });
};

// Mantém compatibilidade: exporta também um handler genérico chamado `getUser` (alias)
const getUser = getUserById;

module.exports = {
    createUser,
    getUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};