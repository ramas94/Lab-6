import { SessionStore } from "./SessionsStore";
import { MemoryStore } from "./MemoryStore";
import express from "express";
import cookieParser from "cookie-parser";
import { UserService } from "./UserService";
import { Session } from "./Sessions";
import { database } from "./database";

const app = express();


app.set("view engine", "ejs");
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));

const userService = new UserService();
const sessionStore = new SessionStore(new MemoryStore())

app.get("/login", (req:any, res:any) => {
  res.render("login");
});

app.post("/login", async (req:any, res:any) => {
    const {username, password} = req.body;

    const user = userService.findUser(username,password);
    if (!user){
        return res.render("login", {errorMessage: 'Invalid credentiasl, please try again.'})
    } 
    const session = new Session(user.getId());
    const sessionId = await sessionStore.addSession(session);

    res.cookie("sessionId", sessionId, { maxage: 2 * 60 * 60 * 1000});
    res.redirect("/dashboard")
    //res.send(`Login succesful! Session expires at ${session.expiry.toLocaleTimeString()}`)

});

app.get("/dashboard", async (req:any, res:any) => {
  const sessionId = req.cookies.sessionId;
  const user =  await sessionStore.deserializeUser(sessionId);

if(!sessionId){
  return res.redirect("login");
}

if(!user){
  return  res.redirect("/login");
}

  res.render("dashboard", {username: user.getUsername()});
});

app.listen(8085, () => {
  console.log("Server is now running");
  console.log("🚀Server Started at http://localhost:8085/login")
});