
const { getBuiltinModule } = require('process');

const totalMemory = os.totalmem();

const freeMemory = os.freemem();

const totalMemoryInGB = (totalMemory / (1024 ** 3));
console.log(`Total Memory: ${totalMemoryInGB} GB`);


const freeMemoryInGB = (freeMemory / (1024 ** 3));
console.log(`Free Memory: ${freeMemoryInGB} GB`);