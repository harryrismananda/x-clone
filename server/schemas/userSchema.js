import { comparePassword, hashPassword } from "../helpers/bcrypt.js";
import { signToken } from "../helpers/jwt.js";
import User from "../models/User.js";

export const userTypeDefs = `#graphql
  type User {
    _id: ID
    name: String
    username: String
    email: String
    followersData: [User]
    followingData: [User]
  }


  type Query {
    getUsers: [User]
    getUserById(id: ID): User
    searchUser(query: String): [User]
    getUserProfile: User
  }

  input UserInput {
    name: String
    username: String
    email: String
    password: String
  }
  
  input LoginInput {
    email: String
    password: String
  }
  
  type Mutation {
    registerUser(newUser: UserInput): String
    loginUser(user: LoginInput): String
  }
`;


export const userResolvers = {
  Query: {
    getUsers: async () => {
      const users = await User.getUsers()
      return users
    },
    getUserById: async (_, args, contextValue) => {
      await contextValue.authN()
      const {id} = args
      const user = await User.getUserById(id)
      if (user.length === 0) {
        throw new Error("User not found")
      }
      return user[0]
    },
    searchUser: async (_, args) => {
      const searchTerm = args.query;
      const users = await User.searchUserByUsernameOrName(searchTerm)
      if(users.length === 0) throw new Error ("No user found")
      return users
    },
    getUserProfile: async (_, args, contextValue) => {
      const user = await contextValue.authN()
      const {id} = user._id
      const userProfile = await User.getUserById(id)
      return userProfile[0]
    },
  },
  Mutation: {
    registerUser: async (_, args) => {
      
      let {name, username, email, password} = args.newUser;
      if(!username) throw new Error ("Username is required!")
      if(!email) throw new Error ("Email is required!")
      if(!password) throw new Error ("Password is required!")
      if(password.length < 5) throw new Error ("Password minimum 5 characters!")
      const findUniqueEmail = await User.getUserByEmail(email)
      if (findUniqueEmail) throw new Error ("Email has been used")
      const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
      if (!isEmail(email)) throw new Error('invalid email format');
      const findUniqueUsername = await User.getUserByUsername(username)
      if (findUniqueUsername) throw new Error ("Username has been used")

      password = hashPassword(password)
      const payload = {name, username, email, password}
      const response = await User.createNewUser(payload)
      return response
    },
    loginUser: async (_, args) => {
      const {email, password} = args.user
      if(!email) throw new Error ("Email is required")
      if(!password) throw new Error ("Password is required")
      const user = await User.getUserByEmail(email)
      if(!user) throw new Error ("Invalid email/password")
      const validPass = comparePassword(password, user.password)
      if(!validPass) throw new Error ("Invalid email/password")
      const access_token = signToken({id: user._id, username: user.username, email:user.email})
      return access_token
    }
  }
};