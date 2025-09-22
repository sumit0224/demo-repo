# 📒 Node.js Note

## 1. Backend Development Basics
- **Frontend vs Backend**
  - **Frontend** → User jo dekh sakta hai (UI, design, static content).
  - **Backend** → Server-side logic, database connection, authentication, business logic.
  - Example: Login page ka **UI** frontend hai, lekin username/password check karna aur database me match karna **backend** hai.

- **Why Backend Matters?**
  - Static website → sirf information show karti hai.
  - Dynamic website → User input handle karti hai (login, cart, payment, etc).

---

## 2. Node.js Introduction
- **Node.js kya hai?**
  - Node.js ek **open-source, cross-platform runtime environment** hai jo JavaScript code ko **browser ke bahar run** karne deta hai.
  - Pehle JavaScript sirf **browser ke andar** (frontend) chalti thi. Node.js ke baad ab hum JavaScript ka use **server-side backend** banane ke liye bhi kar sakte hain.
  - **Ek hi language se full-stack development possible hai.**

- **Node.js Architecture**
  1. **V8 Engine (Google ka)**  
     - C++ me likha hai.  
     - JavaScript ko fast machine code me convert karta hai.  
  2. **Libuv Library**  
     - Event loop implement karta hai.  
     - Async I/O operations (file read, DB query, network request) handle karta hai.  
  3. **Event-driven & Non-blocking**  
     - Matlab ek request aane ke baad Node.js pura server block nahi karta.  
     - Wo dusri requests bhi process karta rehta hai (fast performance). 

  
## 2. Event Loop
- Node.js ek **single-threaded** system hai, lekin **event loop** ki wajah se ek time pe multiple requests handle kar sakta hai.
- Event loop lagataar check karta hai: koi task hai → execute karo → wapas wait state me aa jao.
- Is wajah se async operations (file read, API call, DB query) easily handle ho jate hain.

---

## 3. Event-Driven Architecture
- Node.js pura **event system** par based hai.
- Example: Server request ka wait karega → request aayegi → ek event trigger hoga → callback run hoga.
- Isse apps scalable aur responsive banti hain.

---

## 4. Blocking vs Non-Blocking Code
- **Blocking Code** → Line by line run hota hai. Agli line tab chalegi jab current line complete ho jaye. (Synchronous)
- **Non-Blocking Code** → Wait nahi karta. Async chalata hai aur callback/promise use karta hai. (Asynchronous)

Example:
```js
// Blocking
const data = fs.readFileSync('file.txt');
console.log(data);

// Non-blocking
fs.readFile('file.txt', (err, data) => {
  console.log(data);
});
```

---

## 5. Node Process Model
- Node.js ek **Single-threaded Event Loop Model** follow karta hai.
- Ye **libuv library** ka use karke I/O operations async handle karta hai.
- Agar heavy task aaya toh usko **thread pool** me bhej diya jata hai.

--- 

- **Features of Node.js**
  - 🚀 Fast execution (V8 engine ke wajah se).  
  - 📡 Event-driven, non-blocking I/O.  
  - 🛠️ NPM ecosystem (crores of ready-made packages).  
  - 🔁 Cross-platform support (Windows, Mac, Linux).  
  - 💻 Same language for frontend + backend (JavaScript).  

- **Real-life Example**
  - Samjho ek **Zomato app** hai:  
    - User frontend pe order place karta hai.  
    - Node.js server order ko process karta hai, database me store karta hai, aur delivery partner ko notify karta hai.  
    - Ye sab fast aur efficient hota hai kyunki Node.js ek time pe thousands of requests handle kar sakta hai.  

---

## 3. Installing Node.js
- Do versions hote hain:
  - **LTS (Long Term Support)** → Stable, production ke liye.
  - **Current** → Latest features, lekin experimental ho sakte hain.
- Check installation:
  ```bash
  node -v
  npm -v
  ```

---

## 4. Node.js Module System
- Code ko chhote parts (modules) me todne ke liye use hota hai.
- **Core Modules** (built-in): `fs`, `http`, `path`, `os` etc.
- **Export karna:**
  ```js
  module.exports = {name: "Sumit", age: 22}
  ```
- **Import karna:**
  ```js
  const user = require('./user')
  console.log(user.name)
  ```
- Benefit → Code reusable aur organized banta hai.

---

## 5. NPM (Node Package Manager)
- **NPM = Packages install karne ka tool + ek bada ecosystem**
- Example:
  ```bash
  npm init -y
  npm install jokes
  ```
- **NPM ke do parts hote hain:**
  - **CLI (Command Line Tool)** → packages ko install/manage karna.  
  - **Registry** → packages ka online store (https://www.npmjs.com).  

---

## 6. Express.js Basics
- Express.js ek **fast aur minimal framework** hai backend ke liye.
- **Routing** (server ka path/URL handle karna):
  ```js
  app.get('/', (req, res) => res.send('Hello World'))
  app.post('/login', (req, res) => res.send('Login Successful'))
  ```
- **GET vs POST**
  - GET → URL me data show hota hai.
  - POST → Data body me hota hai (secure).
- Real life:  
  - **GET** = Zomato par restaurants search karna.  
  - **POST** = Login details bhejna.  

---

## 7. Middleware in Express
- Middleware = function jo request ko route handler tak pahunchne se pehle process karta hai.
- Example: Authentication, logging, validation.
- Example code:
  ```js
  app.use((req, res, next) => {
    console.log('Middleware chal raha hai')
    next()
  })
  ```

---

## 8. Running Server
- Server chalana:
  ```js
  app.listen(3000, () => console.log("Server running on http://localhost:3000"))
  ```
- **Nodemon** use karo → Server automatically restart hoga jab code change hota hai.
  ```bash
  npm install -g nodemon
  nodemon index.js
  ```

---

## 9. Key Insights
- **Backend makes website dynamic** (login, payments, cart, etc).
- **Modules aur npm** → Code reuse and faster development.
- **Express.js** → Simple routing aur server setup.
- **Middleware** → Extra features add karne ke liye (security, validation).
- **Node.js ka Event Loop** → Thousands of requests efficiently handle karta hai.
- **Practice karo** → Sirf smjhne or dekhne se mastery nahi aati.

---

## 10. Summary in One Line
👉 Node.js ek **powerful runtime environment** hai jo JavaScript ko browser ke bahar, server-side run karke **fast, scalable aur dynamic backend applications** banane deta hai.
