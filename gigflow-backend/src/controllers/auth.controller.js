import bcrypt from "bcrypt";
import User from "../models/users.js";
import jwt from "jsonwebtoken";


export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password ) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(409).json({ message: "Email already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    passwordHash,

  });

  res.status(201).json({
    id: user._id,
    email: user.email,

  });
};
export const login= async(req,res)=>{

   const {email,password}= req.body;
   if(!email||!password){
    return res.status(400).json({message:"Missing fields"});
   }
   const user = await User.findOne({email});
   if(!user){
    return res.status(401).json({message:"Invalid email or password"});
   }

   const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid email or password" });
  }


  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false, 
    // true only in HTTPS
    maxAge: 7 * 24 * 60 * 60 * 1000,

    

  });
  res.json({
    _id: user._id,
  email: user.email,
  name: user.name
  });
}

