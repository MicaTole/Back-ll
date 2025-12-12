import passport from "passport";
import local from "passport-local";
import { Strategy as JWTStrategy, ExtractJwt } from "passport-jwt";
import { UserModel } from "../src/models/user.model.js";
import { createHash, isValidPassword } from "../src/utils/bcrypt.js";
import dotenv from "dotenv";

dotenv.config();

const LocalStrategy = local.Strategy;

// Estrategia REGISTER
passport.use(
  "register",
  new LocalStrategy(
    { usernameField: "email", passReqToCallback: true },
    async (req, email, password, done) => {
      try {
        const userExists = await UserModel.findOne({ email });
        if (userExists) return done(null, false, { message: "Usuario ya existe" });

        const hashedPassword = createHash(password);

        const newUser = await UserModel.create({
          first_name: req.body.first_name,
          last_name: req.body.last_name,
          email,
          password: hashedPassword
        });

        return done(null, newUser);
      } catch (error) {
        return done(error);
      }
    }
  )
);

// Estrategia LOGIN
passport.use(
  "login",
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      const user = await UserModel.findOne({ email });
      if (!user) return done(null, false);

      if (!isValidPassword(password, user)) return done(null, false);

      return done(null, user);
    }
  )
);

// Estrategia CURRENT con JWT
passport.use(
  "jwt",
  new JWTStrategy(
    {
      jwtFromRequest: ExtractJwt.fromExtractors([(req) => req.cookies?.token]),
      secretOrKey: process.env.JWT_SECRET
    },
    async (payload, done) => {
      return done(null, payload.user);
    }
  )
);

export default passport;
