export const validateUserData = (req, res, next) => {
  const { nome, email } = req.body;
  const errors = [];

  if (!nome || typeof nome !== 'string' || nome.trim().length < 3) {
    errors.push('O campo "nome" é obrigatório e deve conter no mínimo 3 caracteres.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
    errors.push('O campo "email" é obrigatório e deve conter um endereço de e-mail válido.');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'BAD_REQUEST',
        message: 'Falha na validação dos dados de entrada.',
        details: errors
      }
    });
  }

  req.body.nome = nome.trim();
  req.body.email = email.trim().toLowerCase();

  return next();
};