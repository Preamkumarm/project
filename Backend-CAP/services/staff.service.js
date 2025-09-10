import { staff } from "../config/schema.js";

 export class StaffService{

 
     static async addstaff(data) {
    const [newStaff] = await db.insert(staff).values(data).returning();
    return newStaff;
  }

    // get the staff
    static async getStaff(collegeId){
        return await db.select().from(staff).where(eq(staff.collegeId,collegeId));
    }

    // updated the staff
    static async updatedStaff(staffId, {name, email, designation}, collegeId){
        const [updated] = await db.update(staff)
        .set(data)
        .where(eq(staff.id, staffId))
        .where(eq(staff.collegeId, collegeId))
        .returning();
    return updated;
    }

    // delete the staff
    static async deleteStaff({staffId, collegeId}){
        const [deleted] = await db.delete(staff).where(eq(staff.id, staffId)).where(eq(staff.collegeId, collegeId)).returning();
        return deleted;
    }
 }