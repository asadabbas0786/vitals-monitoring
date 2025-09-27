import fs from 'fs';

const envContent = `MONGO_URI=mongodb+srv://babloocse888:onesimulationrandompassword@signup.gtual.mongodb.net/authDB?retryWrites=true&w=majority
JWT_SECRET=onesimulation||onelearning
PORT=4000
TEST_VAR=hellos
`;

fs.writeFileSync('.env', envContent, { encoding: 'utf8', flag: 'w' });
console.log('New .env file created successfully.');
