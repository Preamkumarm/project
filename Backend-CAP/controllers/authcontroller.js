import { db } from "../db/connection.js";
import { admins, staff, students } from "../db/schema.js";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export class AuthController {
  // LOGIN (Admin, Staff, Student)
  static async login(request, h) {
    try {
      const { email, password, role } = request.payload;

      let userTable;
      if (role === "college_admin") userTable = admins;
      else if (role === "staff") userTable = staff;
      else if (role === "student") userTable = students;
      else {
        return h.response({ message: "Invalid role" }).code(400);
      }


      const [user] = await db.select().from(userTable).where(eq(userTable.email, email));
      if (!user) return h.response({ message: "Invalid credentials" }).code(401);


      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return h.response({ message: "Invalid credentials" }).code(401);


      const token = jwt.sign(
        { id: user.id, role: user.role, collegeId: user.collegeId },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      return h.response({
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          collegeId: user.collegeId
        }
      }).code(200);

    } catch (err) {
      return h.response({ error: err.message }).code(500);
    }
  }
}
