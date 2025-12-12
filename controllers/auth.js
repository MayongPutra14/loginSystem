import { db } from "../app.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const register = (req, res) => {
  console.log(req.body);

  /**
   take all value from input user in HTML form with traditional way
   const name = req.body.name;
   const email = req.body.email;
   const password = req.body.password;
   const confirmPassword = req.body.confirmPassword;
   */

  // modern way with destructuring
  const { name, email, password, confirmPassword } = req.body;

  const emailQuery = "SELECT email FROM users WHERE email = ?";

  db.query(emailQuery, [email], async (error, resuslt) => {
    if (error) {
      console.log(`Database error: ${error}`);
      return res.status(500).render("register", {
        message: "Database Error",
      });
    }

    if (resuslt.length > 0) {
      return res.render("register", {
        message: "The email is already in use",
      });
    } else if (password !== confirmPassword) {
      return res.render("register", {
        message: "Password doesn't Match!",
      });
    }

    let hashedPassword = await bcrypt.hash(password, 8);
    console.log(hashedPassword);

    const insertQuery = "INSERT INTO users SET ?";

    db.query(
      insertQuery,
      { name: name, email: email, password: hashedPassword },
      (error, result) => {
        if (error) {
          console.log(`Database error: ${error}`);
          return res.status(500).render("register", {
            message: "Database Error",
          });
        } else {
          console.log(result);
          return res.render("register", {
            message: "User registered succesfully",
          });
        }
      }
    );
  });
};
