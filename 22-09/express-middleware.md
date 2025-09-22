# Express.js Middleware in Detail

## 🔹 Middleware kya hai?
Middleware ek **function** hota hai jo **request (req)** aur **response (res)** ke beech me kaam karta hai.  
Ye request-response cycle ke **beech ek layer** ki tarah kaam karta hai.  

### Middleware kaam kar sakta hai:
- Request ko modify karna  
- Authentication check karna  
- Logging karna  
- Error handling karna  
- Response bhejne se pehle extra kaam karna  

---

## 🔹 Middleware Function ka Structure
```js
function middlewareName(req, res, next) {
  // code yahan chalega
  next(); // agle middleware ko control dene ke liye
}
```

- `req` → Client ki request object  
- `res` → Server ka response object  
- `next()` → Agle middleware ko call karta hai. Agar `next()` call nahi kiya toh request wahi ruk jaayegi.  

---

## 🔹 Types of Middleware in Express
1. **Application-level Middleware**  
2. **Router-level Middleware**  
3. **Built-in Middleware**  
4. **Third-party Middleware**  
5. **Error-handling Middleware**

---

## 1. Application-level Middleware
Ye middleware poore app me use hota hai.

```js
const express = require("express");
const app = express();

// Application-level middleware
app.use((req, res, next) => {
  console.log("Request URL:", req.url);
  next(); 
});

app.get("/", (req, res) => {
  res.send("Home Page");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

---

## 2. Router-level Middleware
Ye sirf ek specific route ke liye use hota hai.

```js
const router = express.Router();

router.use((req, res, next) => {
  console.log("Router middleware called");
  next();
});

router.get("/users", (req, res) => {
  res.send("Users Page");
});

app.use("/", router);
```

---

## 3. Built-in Middleware
Express ke sath aata hai:
- `express.json()` → JSON body parse karta hai  
- `express.urlencoded()` → Form data parse karta hai  
- `express.static()` → Static files serve karta hai  

Example:
```js
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
```

---

## 4. Third-party Middleware
Ye alag se install karne hote hain.

- **morgan** → logging ke liye  
- **cookie-parser** → cookies handle karne ke liye  
- **cors** → cross-origin requests allow karne ke liye  

Example:
```js
const morgan = require("morgan");
const cors = require("cors");

app.use(morgan("dev"));
app.use(cors());
```

---

## 5. Error-handling Middleware
Error handle karne ke liye special middleware use hota hai, jisme **4 parameters** hote hain:  
`(err, req, res, next)`

```js
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});
```

---

## 🔹 Middleware Flow Example
```js
app.use((req, res, next) => {
  console.log("Middleware 1");
  next();
});

app.use((req, res, next) => {
  console.log("Middleware 2");
  next();
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});
```

👉 Output flow hoga:
```
Middleware 1
Middleware 2
Hello World!
```

---

## ✅ Summary
- Middleware ek function hota hai jo request aur response ke beech run karta hai.  
- Types → Application-level, Router-level, Built-in, Third-party, Error-handling.  
- `next()` call karna zaroori hai warna request atak jaayegi.  
- Real-world use → Authentication, Logging, Validation, Error handling.  
