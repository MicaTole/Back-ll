import { generateToken } from "../utils/jwt.js";

export const registerUser = (req, res) => {
  res.json({ status: "success", user: req.user });
};

export const loginUser = (req, res) => {
  const token = generateToken(req.user);

  res
    .cookie("token", token, { httpOnly: true })
    .json({ status: "success", token });
};

export const currentUser = (req, res) => {
  res.json({ user: req.user });
};
