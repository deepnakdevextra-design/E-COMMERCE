import User from "../model/user.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email & password are provided
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    //  Find user by email
    const user = await User.findOne({ email });
console.log("user:",user)


    // If user not found
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Check password
    if (user.password === password) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }

    // Login success
    res.status(200).json({
      message: "Login successful",
      user:{
        id:user._id,
        name:user.name,
        email:user.email,
       
      }
    });
  //server crashed
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};