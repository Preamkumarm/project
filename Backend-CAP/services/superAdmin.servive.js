import { db } from "../config/drizzle.js";
import { institutions, colleges, admins } from "../config/schema.js";
import bcrypt from "bcrypt";

export class SuperAdminService {
    //Add Institution
    static async addInstitution(name) {
       try {
        
        const result = await db.insert(institutions)
                       .values({ name })
                       .returning();
        return result[0];

       } catch (error) {
        console.error("Error inserting institution:", error);
        throw error;
       }
    }

    //Add College under Institution
    static async addCollege(institutionId, name) {
        return db.insert(colleges).values({ institutionId, name }).returning();
    }

    //Add Admin for College
    static async addAdmin(collegeId, email, password) {
        const hashedPassword = await bcrypt.hash(password, 10);
        return db
        .insert(admins)
        .values({ collegeId, email, password: hashedPassword })
        .returning();
    }

    // Get All Colleges + Admins by Institution
    static async getInstitutionsWithColleges() {
        return db.query.institutions.findMany({
            with: {
                colleges: {
                    with: {
                        admins: true,
                    },
                },
            },
        });
    }
}