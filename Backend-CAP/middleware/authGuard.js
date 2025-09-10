import { verifyToken } from "./verifyToken.js";

export const authGuard = (allowedRoles = []) => {
  return {
    method: async (request, h) => {
      const result = await verifyToken(request, h);
      if (result !== h.continue) return result; 


      const userRole = request.auth?.credentials?.role;
      if (!allowedRoles.includes(userRole)) {
        return h.response({ message: "Forbidden" }).code(403).takeover();
      }

      return h.continue;
    },
  };
};
