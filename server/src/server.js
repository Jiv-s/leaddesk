import app from "./app.js";
import config from "./common/config.js";
import connectDB from "./common/db.js";

const startServer =async()=>{
try {
    await connectDB()
    console.log("connected to db")
    app.listen(config.port, () => {
    console.log(`Server running on port ${config.port} in ${config.nodeEnv} mode`);
    })
    
} catch (error) {
    console.log("error in starting the server",error)
}

}

startServer();
