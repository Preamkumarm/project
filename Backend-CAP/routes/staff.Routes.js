import { StaffController } from "../controllers/staff.controller.js";
import { verifyToken } from "../middleware/authMiddleware.js";

export const staffRoutes = [
  {
    method: "POST",
    path: "/college-admin/staff",
    options: { pre: [verifyToken] },
    handler: StaffController.createStaff,
  },
  {
    method: "GET",
    path: "/college-admin/staff",
    options: { pre: [verifyToken] },
    handler: StaffController.getAllStaff,
  },
  {
    method: "PUT",
    path: "/college-admin/staff/{id}",
    options: { pre: [verifyToken] },
    handler: StaffController.updateStaff,
  },
  {
    method: "DELETE",
    path: "/college-admin/staff/{id}",
    options: { pre: [verifyToken] },
    handler: StaffController.deleteStaff,
  },
];
