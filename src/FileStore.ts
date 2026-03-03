import { IStorable } from "./IStorable";
import { Session } from "./Sessions";
import * as fs from "fs/promises"

export class FileStore implements IStorable{
    private filename: string;

    constructor(filename:string){
        this.filename = filename;
    }

    private async readFile():Promise<{ [key:string]: Session}>{
        try {
            const data = await fs.readFile(this.filename, "utf-8");
            return JSON.parse(data);
        } catch (err){
            return{};
        }

    }

    private async writeFile(session: {[key:string]: Session}): Promise<void>{
        await fs.writeFile(this.filename, JSON.stringify(session, null, 2));
    }

    async add (session: Session): Promise<string>{
        const sessions = await this.readFile();
        sessions[session.userId] = session;
        return session.userId;
    }

    async delete(sessionId: string): Promise<void>{
        const sessions = await this.readFile();
        delete sessions[sessionId];
        await this.writeFile(sessions);
    }

    async retrive(sessionId: string): Promise<Session | undefined> {
        const sessions = await this.readFile();
        return sessions[sessionId];
    }

}