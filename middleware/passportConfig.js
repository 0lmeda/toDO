import passport from "passport";
import {Strategy as LocalStrategy} from "passport-local"; //Import strategy and name it localstrategy
import {loginUser, getUserByID} from "../services/userService.js";

//They use username, password, to confirm it, and done is a callback used to communicate the authentication result.
passport.use(new LocalStrategy (async(username,password, done)=>{ //Register an authentication strategy, newLocalStrategy() create an instance of the local authentication strategfy
    try{
        const user = await loginUser(username,password);
        if(!user){
            return done(null,false);
        }
        return done(null, user);
    }catch(error){
        if(error.message === "invalid username or password" || error.message === "username doesn't exist"){
            return done(null, false, {
                message:"invalid username or password"
            })
        }

        return done(error);
    }
})) 

/*
syntax
done(null, user) authentication successful
done(null,false) authentication rejected
done(error) an unexpected error ocurred
done(null,false, {....}) authentication rejected with additional info.
*/


//This is what passport store in the session, basically the cookies. Yes it saves only the id.
passport.serializeUser((user,done)=>{
    done(null,user.id);
});

//Basically return the id stored in the passport session
//Ex req.user, or req.user.role === "admin"
passport.deserializeUser(async(id,done)=>{
    try{
        const user = await getUserByID(id);
        return done(null,user);
    }catch(error){
        return done(error);
    }
});