import jwt from 'jsonwebtoken';

export function createUserToken(user: any) {
  const token = jwt.sign(
    {
      id: user.id,
      name: user.name,
    },
    process.env.JWT_SECRET as string
  );

  return token;
}