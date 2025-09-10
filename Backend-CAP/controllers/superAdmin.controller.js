import { SuperAdminService } from "../services/superAdmin.servive.js";


export class SuperAdminController {
    static async createInstitution(request, h) {
        const { name } = request.payload;
        

        if (!name) {
            return h.response({ error: "Institution name is required" }).code(400);
        }
        
        try {
            const institution = await SuperAdminService.addInstitution(name);
            
            return h.response({
                message: "Institution created successfully",
                institution,
            }).code(201);
            
        } catch (error) {
            console.error("Error creating institution:", error);
            
           
            if (error.code === '42P01') {
                return h.response({ 
                    error: "Database table not found. Please run migrations." 
                }).code(500);
            }
            
            if (error.code === '23505') { 
                return h.response({ 
                    error: "Institution name already exists" 
                }).code(409);
            }
            
            return h.response({ 
                error: "Failed to create institution" 
            }).code(500);
        }
    }

    static async createCollege(request, h) {
        const { institutionId, name } = request.payload;
        const result = await SuperAdminService.addCollege(institutionId, name);
        return h.response({ success: true, data: result}).code(201);
    }

    static async createAdmin(request, h) {
        const { collegeId, email, password } = request.payload;
        const result = await SuperAdminService.addAdmin(collegeId, email, password);
        return h.response({ success: true, data: result }).code(201);
    }

    static async listInstitutions(request, h) {
        const result = await SuperAdminService.getInstitutionsWithColleges();
        return h.response({ success: true, data: result}).code(201);
    }
}