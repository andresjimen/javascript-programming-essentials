// dietary-services - Role-based access control 

let userRole = 'Employee';

switch (userRole) {
    case 'Employee':
        console.log('You are authorized to access Dietary Services.');
        break;

    case 'Enrolled Member':
        console.log('You are authorized to access Dietary Services and receive one-on-one consultations with a dietitian.');
        break;

    case 'Subscriber':
        console.log('You have partial access to Dietary Services.');
        break;

    case 'Non-subscriber':
        console.log('You must enroll or subscribe to access Dietary Services.');
        break;

    default:
        console.log('Invalid role. Please verify your account.');
        break;
}
