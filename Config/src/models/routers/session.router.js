import { Router } from "express";
import passport from "passport";
import { loginUser, registerUser, currentUser } from "../controllers/sessions.controller.js";

const router = Router();

router.post("/register",
  passport.authenticate("register", { session: false }),
  registerUser
);

router.post("/login",
  passport.authenticate("login", { session: false }),
  loginUser
);

router.get("/current",
  passport.authenticate("jwt", { session: false }),
  currentUser
);

export default router;
