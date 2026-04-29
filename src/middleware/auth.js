require('dotenv').config();
const jwt = require("jsonwebtoken");

// const Authmiddleware = (req, res, next) => {
//   const token = req.headers("Authorization").split(" ")[1]; // Get token from Authorization header


//   try {
//     if (!token) {
//       return res.status(401).json({
//         status: false,
//         message: "Access denied!!!",
//       });
//     }

//     jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
//       console.log("secret key:", process.env.SECRET_KEY);
//       console.log("token:", token);
//       console.log("decoded token:", decoded);
//       if (err) {
//         return res.status(403).json({
//           status: false,
//           message: "Invalid token!!!",
//         });
//       }
//       (req.user = decoded.user_id);
//       (req.email = decoded.email);
//       next();
//     });
//   } catch (error) {
//     res.status(500).json({
//       status: false,
//       message: "An error occurred while verifying the token" || error.message,
//       error: error.message,
//     });
//   }

// }


const Authmiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // 
    if (!authHeader) {
      return res.status(401).json({
        status: false,
        message: "Access denied!!! No token provided",
      });
    }

  
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        status: false,
        message: "Invalid token format",
      });
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    console.log("secret key:", process.env.SECRET_KEY);
    console.log("token:", token);
    console.log("decoded token:", decoded);

    // ✅ Attach user info
    req.user = decoded.user_id;
    req.email = decoded.email;
    req.role = decoded.role;

    console.log("User ID from token:", req.user);
    console.log("User email from token:", req.email);
    console.log("User role from token:", req.role);

    next();
  } catch (error) {
    return res.status(403).json({
      status: false,
      message: "Invalid or expired token",
      error: error.message,
    });
  }
};



const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    const Role = req.role;
    console.log("User role:", Role);
    // console.log("User role:", req.user.role);

    // check if user exists
    if (!Role) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized. Please login.",
      });
    }

    console.log("Allowed roles:", roles);
    // check if role is allowed
    if (!roles.includes(Role)) {
      return res.status(403).json({
        status: false,
        message: "Access denied. You do not have permission.",
      });
    }

    next();
  };
};

// const adminMiddleware = (req, res, next) => {
//   if (req.user.role !== "admin") {
//     return res.status(403).json({
//       status: false,
//       message: "Access denied. Admins only.",
//     });
//   }

//   next();
// };


module.exports = {
  Authmiddleware,
  authorizeRoles
};