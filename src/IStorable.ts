import { Session } from "./Sessions";

export interface IStorable{
    add(session:Session): Promise <string>;
    delete(sessionId:string): Promise <void>;
    retrive(sessionId:string): Promise <Session | undefined >;
}