import app from "./src/app.js";
import config from './src/config/config.js';
import connectToDb from "./src/db/db.js";


/* Configure mongodb connection by calling function */
connectToDb()

/* Port for the server */
const port = config.PORT || 3000;


/* Server started now */
app.listen(port, () => {
 console.log(`Server running on Port:${port}`);
});


