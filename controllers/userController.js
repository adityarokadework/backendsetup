import {
    createUserService , 
    updateUserService ,
    getallusersService ,
    getuserbyidService ,
    deleteuserService
} from '../services/userService.js'



export const getUsers = async(req, res) =>{
    try {
        const users = await getallusersService();
        res.json(users);
    } catch (error) {
        res.status(500).json({message : "error fetching user" , error});
    }
}
export const createUser = async(req ,res)=>{

    try {
        const {name , email , password} = req.body;
        const newUser = await createUserService(name , email , password);
        res.status(201).json(newUser);

    } catch (error) {
        res.status(500).json({message : "error creating user" , error});
    }
}

export const updateUser = async (req ,res)=>{
    try {
        const {name , email } = req.body;
        const updateUser  = await updateUserService(req.params.id, name , email);
        res.json(updateUser);
    } catch (error) {
       res.status(500).json({message : "error updating user" , error});
    }
}

export const deleteUser = async (req,res) =>{

    try {
        
            const user  = await getuserbyidService(req.params.id);
            if(!user){
                return res.status(404).json({message : "user not found"});
            }   
            await deleteuserService(req,params.id);
            res.json({message : "user deleted successfully!1"})
    } catch (error) {

        res.status(500).json({message : "error deleting user" , error})
        
    }
}