import { IStorable } from "./IStorable";
import { Session } from "./Sessions";
import { User } from "./User";
import { database } from "./database";



export class SessionStore{
    private _store: IStorable;

    constructor(store:IStorable){
        this._store = store ;
    }

    async addSession(session:Session): Promise <string>{
        return this._store.add(session);
    }

    async deleteSession(sessionId:string): Promise <void>{
       return this._store.delete(sessionId);
    }

    async getSession(sessionId:string): Promise<Session| undefined>{
        return this._store.retrive(sessionId);
    }

    async deserializeUser(sessionId:string): Promise< User | undefined>{
        const session = await this.getSession(sessionId);
        if (!session){
            return undefined;
        }
        return database.find(user=>user.getId() === session.userId);
    }
}