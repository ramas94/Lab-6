export class Session{
    userId: string;
    expiry: Date;

    constructor(userId:string){
        this.userId = userId,
        this.expiry = new Date(Date.now() + 2 * 60 * 60 * 1000)
    }
    isExpired(): boolean{
        return new Date() > this.expiry;
    }
}