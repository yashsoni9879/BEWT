const path = require('path');

const ans = path.dirname('/home/user/project/file.txt');
console.log(ans);   // /home/user/project

const ans2 = path.extname('/home/user/project/file.txt');
console.log(ans2);  // .txt

const ans3 = path.basename('/home/user/project/file.txt');
console.log(ans3);  // file.txt

const ans4= path.resolve('/home/user/project/file.txt');
console.log(ans4);  // /home/user/project/file.txt
