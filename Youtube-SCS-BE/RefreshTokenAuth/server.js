import app from "./src/app.js";
import connectToDb from "./src/db/db.js";

/* Database connection call */
connectToDb()


/* Server start */
app.listen(3000, () => {
 console.log("Server running on Port:3000");
})
