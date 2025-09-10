import { CollegeAdminService } from "../services/collegeAdmin.service.js";

export class CollegeAdminController {
  // STUDENTS
  static async addStudent(request, h) {
    try {
      const collegeId = request.user.collegeId;
      const student = await CollegeAdminService.addStudent({ ...request.payload, collegeId });
      return h.response(student).code(201);
    } catch (err) {
      return h.response({ error: err.message }).code(400);
    }
  }

  static async getStudents(request, h) {
    try {
      const students = await CollegeAdminService.getStudents(request.user.collegeId);
      return h.response(students).code(200);
    } catch (err) {
      return h.response({ error: err.message }).code(400);
    }
  }

  static async updateStudent(request, h) {
    try {
      const { id } = request.params;
      const updated = await CollegeAdminService.updateStudent(Number(id), request.payload, request.user.collegeId);
      return h.response(updated).code(200);
    } catch (err) {
      return h.response({ error: err.message }).code(400);
    }
  }

  static async deleteStudent(request, h) {
    try {
      const { id } = request.params;
      const deleted = await CollegeAdminService.deleteStudent(Number(id), request.user.collegeId);
      return h.response(deleted).code(200);
    } catch (err) {
      return h.response({ error: err.message }).code(400);
    }
  }
}
