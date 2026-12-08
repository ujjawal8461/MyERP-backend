import app from "./app.js";
import { env } from "./config/env.js";

app.listen(env.PORT, () => {
  console.log("App is Running");
  console.log("It is running on port::", env.PORT);
});
