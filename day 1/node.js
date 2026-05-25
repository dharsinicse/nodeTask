const os = require("os");
// console.log(os.platform());
// console.log(os.arch());
// console.log(os.freemem());
console.log(os.homedir());

// os type
console.log(os.type());
console.log(os.platform());
console.log(os.arch());

//  memory info GB divides 1024 x3
const totMem = os.totalmem();
console.log()

//  cpu info
os.cpus();

// hostname of machine
// uptime in seconds / 3600

// userInfo
os.userInfo()

// network interface info - (obj) 
// keys- names of network interface such as ethernet 0. 
// we can access details of specific interface by its keys. 
// each key is an array of obj, 
// each represents address of interface.
os.networkInterfaces

//