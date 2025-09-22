const fs = require("fs")

// async
// fs.writeFile("./app.html", "hello world", (error, result) => {
//     if (error) {
//         console.log("error", error);


//     } else {
//         console.log(result);

//     }

// }
// )

const result = fs.writeFileSync("./app.css", "hello css",)
console.log(result);
