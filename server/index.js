import 'dotenv/config'
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { userResolvers, userTypeDefs } from './schemas/userSchema.js';
import { veryifyToken } from './helpers/jwt.js';
import User from './models/User.js';
import { postResolver, postTypeDefs } from './schemas/postSchema.js';
import { followResolver, followTypeDefs } from './schemas/followSchema.js';




const server = new ApolloServer({
  typeDefs: [userTypeDefs, postTypeDefs, followTypeDefs],
  resolvers: [userResolvers, postResolver, followResolver],
  introspection: true
});


const { url } = await startStandaloneServer(server, {
  listen: { port: process.env.PORT },
  context: async ({req, res}) => {
    const authN = async () => {
      if (!req.headers.authorization) {
        throw new Error("Unauthorized")
      }
      const token = req.headers.authorization.split(" ")[1]
      const payload = veryifyToken(token)
      const user = await User.getUserById(payload.id)
      if (user.length === 0) {
        throw new Error("Unauthorized")
      }
      return user[0]
    }
    return {
      authN
    }
  }
});

console.log(`🚀  Server ready at: ${url}`);