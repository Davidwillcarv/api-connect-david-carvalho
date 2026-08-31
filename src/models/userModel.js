import { v4 as uuidv4 } from 'uuid';

// Base de dados simulada em memória RAM
const users = [
  {
    id: uuidv4(),
    nome: 'Ana Silva',
    email: 'ana.silva@exemplo.com',
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    nome: 'Carlos Souza',
    email: 'carlos.souza@exemplo.com',
    createdAt: new Date().toISOString()
  }
];

export const userModel = {
  findAll: () => users,

  findById: (id) => users.find((user) => user.id === id),

  create: ({ nome, email }) => {
    const newUser = {
      id: uuidv4(),
      nome,
      email,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    return newUser;
  },

  update: (id, { nome, email }) => {
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) return null;

    users[index] = {
      ...users[index],
      nome: nome || users[index].nome,
      email: email || users[index].email,
      updatedAt: new Date().toISOString()
    };

    return users[index];
  },

  delete: (id) => {
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) return false;

    users.splice(index, 1);
    return true;
  }
};