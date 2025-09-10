import { lstat } from "fs";
import { StaffService } from "../services/staff.service.js";

export class StaffController{

static async addStaff(request, h) {
    try {
      const { id, role, collegeId } = request.auth.credentials;
      if(role !== "college_admin"){
        return h.response({ message: "Unathorized"}).code(403);
      }

      const staff = await CollegeAdminService.addstaff({
        ...request.payload, collegeId,
      });

      return h.response(staff).code(201);
    } catch (err) {
      return h.response({ error: err.message }).code(500);
    }
  }

  static async getStaff(request, h) {
    try {
        const { collegeId } = request.auth.credentials;
      const staffList = await CollegeAdminService.getStaff(collegeId);
      return h.response(staffList).code(200);
    } catch (err) {
      return h.response({ error: err.message }).code(400);
    }
  }

  static async updateStaff(request, h) {
    try {
      const { collegeId } = request.auth.credentials;
      const staffId =  parseInt(request.params.id);
      const updated = await CollegeAdminService.updateStaff(staffId, request.payload, collegeId);
      return h.response(updated).code(200);
    } catch (err) {
      return h.response({ error: err.message }).code(400);
    }
  }

  static async deleteStaff(request, h) {
    try {
      const { collegeId } = request.auth.credentials;
      const { id } = request.params;
      const deleted = await CollegeAdminService.deleteStaff(Number(id), request.payload, collegeId);
      return h.response(deleted).code(200);
    } catch (err) {
      return h.response({ error: err.message }).code(400);
    }
  }
}
