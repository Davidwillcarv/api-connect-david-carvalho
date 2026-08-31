import { userModel } from '../models/userModel.js';

export const userController = {
  // GET /users
  getAllUsers: (req, res) => {
    const users = userModel.findAll();
    return res.status(200).json({
      status: 'success',
      data: users
    });
  },

  // GET /users/:id
  getUserById: (req, res) => {
    const { id } = req.params;
    const user = userModel.findById(id);

    if (!user) {
      return res.status(404).json({
        status: 'fail',
        message: `Usuário com o ID '${id}' não foi encontrado.`
      });
    }

    return res.status(200).json({
      status: 'success',
      data: user
    });
  },

  // POST /users
  createUser: (req, res) => {
    try {
      const { nome, email } = req.body;
      const newUser = userModel.create({ nome, email });

      return res.status(201).json({
        success: true,
        data: newUser
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Erro interno ao cadastrar usuário.'
        }
      });
    }
  },

  // PUT /users/:id
  updateUser: (req, res) => {
    const { id } = req.params;
    const { nome, email } = req.body;

    if (!nome && !email) {
      return res.status(400).json({
        status: 'fail',
        message: 'Forneça ao menos "nome" ou "email" para atualizar.'
      });
    }

    const updatedUser = userModel.update(id, { nome, email });

    if (!updatedUser) {
      return res.status(404).json({
        status: 'fail',
        message: `Usuário com ID '${id}' não foi encontrado.`
      });
    }

    return res.status(200).json({
      status: 'success',
      data: updatedUser
    });
  },

  // DELETE /users/:id
  deleteUser: (req, res) => {
    const { id } = req.params;
    const deleted = userModel.delete(id);

    if (!deleted) {
      return res.status(404).json({
        status: 'fail',
        message: `Usuário com ID '${id}' não foi encontrado.`
      });
    }

    return res.status(204).send();
  }
};