/**
 * Role-Based Access Control Middleware
 * Checks if user has required role to access route
 */

const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    // Check if user exists (added by authMiddleware)
    if (!req.user) {
      return res.status(401).json({ 
        success: false,
        message: 'Unauthorized. Please login first.' 
      });
    }

    // Check if user has required role
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false,
        message: `Access denied. Required role: ${allowedRoles.join(' or ')}. Your role: ${req.user.role}`,
        requiredRoles: allowedRoles,
        userRole: req.user.role
      });
    }

    // User has correct role, continue
    next();
  };
};

/**
 * Middleware to check if user is a student
 */
const isStudent = (req, res, next) => {
  return checkRole('student')(req, res, next);
};

/**
 * Middleware to check if user is an admin
 */
const isAdmin = (req, res, next) => {
  return checkRole('admin')(req, res, next);
};

/**
 * Middleware to check if user is a university representative
 */
const isUniversity = (req, res, next) => {
  return checkRole('university')(req, res, next);
};

/**
 * Middleware to check if user is admin or university
 */
const isAdminOrUniversity = (req, res, next) => {
  return checkRole('admin', 'university')(req, res, next);
};

/**
 * Middleware to check if user owns the resource
 * Compares req.user._id with req.params.id or req.body.userId
 */
const isOwner = (req, res, next) => {
  const userId = req.user._id.toString();
  const resourceUserId = req.params.id || req.body.userId;

  if (userId !== resourceUserId && req.user.role !== 'admin') {
    return res.status(403).json({ 
      success: false,
      message: 'Access denied. You can only access your own resources.' 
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
  isOwner
};