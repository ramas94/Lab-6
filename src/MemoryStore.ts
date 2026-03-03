import { IStorable } from "./IStorable";
import { Session } from "./Sessions";

export class MemoryStore implements IStorable {
    private _sessions: { [key: string]: Session} = {};

    async add(session: Session): Promise<string> {
        this._sessions[session.userId] = session ;
        return session.userId;
    }

    async delete(sessionId: string): Promise<void> {
        delete this._sessions[sessionId];
    }

    async retrive(sessionId: string): Promise<Session | undefined> {
        return this._sessions[sessionId];
    }
}