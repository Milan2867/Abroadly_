/**
 * Role-Based Access Control Middleware (RBAC)
 * Used to restrict routes based on user roles
 */

const checkRole = (...allowedRoles) => {
  return (req, res, next) => {

    try {

      // Check if user is attached to request
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized. Please login first."
        });
      }

      const userRole = req.user.role;

      // Check if role is allowed
      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
          requiredRoles: allowedRoles,
          userRole: userRole
        });
      }

      // Access granted
      next();

    } catch (error) {

      console.error("Role Middleware Error:", error);

      res.status(500).json({
        success: false,
        message: "Role verification failed",
        error: error.message
      });

    }

  };
};


/**
 * Allow only students
 */
const isStudent = checkRole("student");


/**
 * Allow only admins
 */
const isAdmin = checkRole("admin");


/**
 * Allow only university representatives
 */
const isUniversity = checkRole("university");


/**
 * Allow admin OR university
 */
const isAdminOrUniversity = checkRole("admin", "university");


/**
 * Resource Ownership Middleware
 * Allows access if:
 * - user owns resource
 * - OR user is admin
 */
const isOwner = (req, res, next) => {

  try {

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
    }

    const userId = req.user._id.toString();
    const resourceUserId =
      req.params.id ||
      req.body.userId ||
      req.query.userId;

    // Allow admin
    if (req.user.role === "admin") {
      return next();
    }

    // Check ownership
    if (userId !== resourceUserId) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only access your own resources."
      });
    }

    next();

  } catch (error) {

    console.error("Ownership Middleware Error:", error);

    res.status(500).json({
      success: false,
      message: "Ownership verification failed",
      error: error.message
    });

  }

};


/**
 * Allow any authenticated user
 */
const isAuthenticated = (req, res, next) => {

  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required"
    });
  }

  next();
};


module.exports = {
  checkRole,
  isStudent,
  isAdmin,
  isUniversity,
  isAdminOrUniversity,
  isOwner,
  isAuthenticated
};