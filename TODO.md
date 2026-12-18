# TODO: Implement Create Account Functionality for Admin to Create HR Accounts

## Backend Changes
- [x] Update backend/models/User.js: Add "hr" to role enum
- [ ] Update backend/controllers/authController.js: Add register function for admin to create HR accounts
- [ ] Update backend/routes/auth.js: Add /register route protected by authMiddleware

## Frontend Changes
- [ ] Create frontend/src/pages/CreateAccount.jsx: New page with form for HR account creation
- [ ] Update frontend/src/App.jsx: Add createaccount route under admin-dashboard
- [ ] Update frontend/src/Components/Navbar.jsx: Add "Create Account" option in menu for admin only
- [ ] Update frontend/src/utils/RoleBaseRoutes.jsx: Allow "hr" role to access admin-dashboard

## Testing
- [ ] Test create account functionality
- [ ] Verify HR login and access to admin features except create account
- [ ] Ensure proper validation and error handling
