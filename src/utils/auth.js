import { hash, compare } from "bcrypt";
import { sign, verify } from "jsonwebtoken";
import jwt from "jsonwebtoken";

const hashPassword = async (password) => {
  const hashedPassword = await hash(password, 12);
  return hashedPassword;
};

const verifyPassword = async (password, hashedPassword) => {
  const isValid = await compare(password, hashedPassword);
  return isValid;
};

const generateAccessToken = (data) => {
  const token = jwt.sign(data, process.env.ACCESSTOKEN_SECRETKEY, {
    expiresIn: "10d", // 10 روز اعتبار
  });
  return token;
};

const verifyAccessToken = (token) => {
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.ACCESSTOKEN_SECRETKEY);
    return decoded;
  } catch (err) {
    console.log("verifyAccessToken error:", err.message);
    return null;
  }
};

const generateRefreshToken = (data) => {
  const token = sign({ ...data }, process.env.REFRESHTOKEN_SECRETKEY, {
    expiresIn: "15d",
  });
  return token;
};

export {
  hashPassword,
  verifyPassword,
  generateAccessToken,
  verifyAccessToken,
  generateRefreshToken,
};
