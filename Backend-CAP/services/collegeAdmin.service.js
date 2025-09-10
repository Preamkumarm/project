import { db } from "../config/drizzle.js";
import { staff, students } from "../config/schema.js";
import { eq } from "drizzle-orm";

export class CollegeAdminService{
    

    // Student CRUD
    static async addStudent({name, email, department, year, collegeId}){
        const [newStudent] = await db.insert(students).values({name, email, department, year, collegeId}).returning();
        return newStudent;
    }

    static async getStudent(){
        return await db.select().from(students).where(eq(students.collegeId, collegeId));
    }

    static async updateStudent(StudentId, { name, email, department, year}, collegeId){
        const [updated] = await db.update(students)
        .set({ name, email, department, year, collegeId })
        .where(eq(students.id, StudentId))
        .where(eq(students.collegeId, collegeId))
        .returning();
    return updated;
    } 

    static async deleteStudent(StudentId, collegeId){
        const [deleted] = await db.delete(students).where(eq(students.id, StudentId)).where(eq(students.collegeId, collegeId)).returning();
        return deleted;
    }
}