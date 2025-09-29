import jwt from 'jsonwebtoken'
const JWT_SECRET="INIRAHASIAAAAAA"
export const signToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET)
}

export const veryifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET)
}