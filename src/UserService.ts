import { User } from "./User";
import { database } from "./database";

export class UserService {
    findUser(username:string, password:string): User | undefined {
        return database.find(
            (user) => user.getUsername() === username && user.checkPassword(password)
        );
    } 
}