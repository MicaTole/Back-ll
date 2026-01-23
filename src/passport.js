import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import userRepository from './repositories/user.repository.js';

const JWT_SECRET = process.env.JWT_SECRET || 'secretjwt';

export const initializePassport = () => {
  
  passport.use(
    'local',
    new LocalStrategy(
      { usernameField: 'email' },
      async (email, password, done) => {
        try {
          const user = await userRepository.findByEmail(email);
          if (!user || !(await user.comparePassword(password))) {
            return done(null, false);
          }
          return done(null, { id: user._id, email: user.email, role: user.role });
        } catch (error) {
          return done(error);
        }
      }
    )
  );

  
  passport.use(
    'current',
    new JwtStrategy(
      {
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: JWT_SECRET
      },
      async (jwt_payload, done) => {
        try {
          const user = await userRepository.findById(jwt_payload.user.id);
          if (!user) return done(null, false);
          return done(null, { id: user._id, email: user.email, role: user.role });
        } catch (error) {
          return done(error, false);
        }
      }
    )
  );
};
