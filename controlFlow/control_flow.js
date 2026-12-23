let userRole = 'admin';
let accessLevel;

if (userRole === 'admin') {
    accessLevel = 'full access granted';
} else if (userRole === 'manager') {
    accessLevel = 'limited access granted';
} else {
    accessLevel = 'no access granted';
} 
console.log('Access Level:', accessLevel);

let isloggedIn = true;
let userMessage;

if (isloggedIn) {
   if (userRole === 'admin') {
        userMessage = 'Welcome, admin!';
    } else {
        userMessage = 'Welcome, user!';
    }
} else {
    userMessage = 'Please log in to access the system.';
}

console.log('User Message:', userMessage);

let userType = 'subscriber';
let userCategory;

switch (userType) {
    case 'admin':
        userCategory = 'Administrator';
        break;
    case 'manager':
        userCategory = 'Manager';
        break;
    case 'subscriber':
        userCategory = 'Subscriber';
        break;
    default:
        userCategory = 'unknown';
}

console.log('User Category:', userCategory);

let isAuthenticated = true;
let authenticationStatus = isAuthenticated ? 'Authenticated' : 'Not authenticated';
console.log('Authentication Status:', authenticationStatus);