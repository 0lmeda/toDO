import express from "express";
import passport from "passport";


const router = express.Router();


router.get("/", (req,res) =>{
    res.sendFile("index.html")
});

router.get("/login", (req,res) =>{
    
});