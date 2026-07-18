const os = require('os');

// info about current user
const user = os.userInfo();
console.log(user);

// method returnsthe system uptime in seconds
console.log(`The system uptime is ${Math.floor((os.uptime)/3600)} hours`);

const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMemory: os.totalmem(),
    freeMemory: os.freemem()
}

console.log(currentOS);