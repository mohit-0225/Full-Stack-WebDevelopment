// Node JS

//------------------
//  File system
//------------------

// read file

const fs = require("fs");

// fs.readFile("temp.txt", (err, data) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log(`data : ${data}`);
// });

// sync

// try {
//   let data = fs.readFileSync("temp.txt");
//   console.log(`data : ${data}`);
// }
// catch (err) {
//   console.log(err);
// }


// write data
// let data = "  hello we are learning nod js..."
// fs.writeFile('temp1.txt',data,(err)=>{
//     if(err)
//     {
//         console.log(err)
//         return;
//     }
//     console.log("data writen")
// })

// sync

// try {
//   fs.writeFileSync("temp2.txt",data);
//   console.log(`data writen ... `);
// }
// catch (err) {
//   console.log(err);
// }

// append file 

// fs.appendFile('temp.txt','im updating temp file',(err)=>{
//     if(err)
//     {
//         console.log(err)
//     }
//     console.log("data updated")
// })

// sync 

// try {
//   fs.appendFileSync("text.txt","im updating data second time ");
//   console.log(`data writen ... `);
// }
// catch (err) {
//   console.log(err);
// }

// rename file 
// ----------------------

// fs.rename('temp.txt','text.txt',(err)=>{
//     if(err)
//     {
//         console.log(err)
//     }
//     console.log("data updated")

// })


// delete
// --------------------

// fs.unlink('temp1.txt', (err) => {
//   if (err)
//     {
//         console.log(err)
//         return;
//     };
//   console.log('path/file.txt was deleted');
// });


// stat
// ----------------

// fs.stat('text.txt',(err,status)=>{
//     if (err)
//     {
//         console.log(err)
//         return;
//     };
//   console.log(status);

// })


