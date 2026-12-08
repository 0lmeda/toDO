import path from "node:path";
import fs from "node:fs/promises";
import bcrypt from "bcrypt"

const dataPath = path.join(import.meta.dirname, "../data/users.json");
export const loginUser = async(username, password )=>{
    const data = await fs.readFile(dataPath, 'utf-8');

    const users = JSON.parse(data);

    const user = users.find(u=> u.username === username);

    if(!user){
        throw new Error("There's not account");
    }



    return {
        id: user.id,
        username: user.username,
    }
};