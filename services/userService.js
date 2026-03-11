import {executeQuery} from "../db/queryHelper.js";

export async function createUserService(name, email, password){
    const query = 'INSERT INTO users (name , email, password) VALUES (? , ? , ?)';
    return await executeQuery(query, [name, email, password]);
}

export async function updateUserService(id , name ,email){
    const query = 'UPDATE users SET name = ? , email = ? WHERE id = ?';
    return await executeQuery(query, [name, email, id]);
}

export async function getallusersService(){
    const query = 'SELECT * FROM users';
    return await executeQuery(query);
}

export async function deleteuserService(id){
    const query = 'DELETE from users WHERE id = ?';
    return await executeQuery(query, [id]);
}

export async function getuserbyidService(id){
    const query = 'SELECT * FROM users WHERE id = ?';
    return await executeQuery(query, [id]);
}