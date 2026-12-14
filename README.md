# Module 13 Testing Project

My Module 12 authentication project (React + TypeScript) with a test suite added using Vitest and React Testing Library.

## What is tested
- Rendering: Home, Login, Dashboard, Profile, Admin Panel, Navbar
- User interaction: typing in the login form, clicking Login and Logout
- Forms: Login form inputs and submit
- Navigation: links and redirects with React Router
- API mocking: fetch is mocked for login and profile (no real server needed)
- Error handling: wrong password and server not reachable
- Protected routes, role guards and AuthContext (login persistence)

## How to run
```
npm install
npm test
npm run coverage
```
The coverage report prints in the terminal and a full version is made in the `coverage` folder.
