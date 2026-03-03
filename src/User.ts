import { randomUUID } from "node:crypto";

export class User{
    #id!: string;
    #username!: string;
    #password!: string;
    

constructor(username:string, password:string){
    this.#id = randomUUID();
    this.setUsername(username);
    this.setPassword(password);
}

getId(): string {
    return this.#id;
  }

getUsername(): string {
    return this.#username;
  }

checkPassword(password: string): boolean {
    return this.#password === password;
  }

setUsername(username: string): void{
    if (username.length < 3){
        throw new Error ("Username must be at least 3 characters, please add more")
    }
    this.#username = username;
}

setPassword(password:string): void{
    if(password.length< 3){
        throw new Error("Password must be at least 3 characters")
    }

    const specialCharacter = ["!", "?", "&", "@", "#"];
    let specialCharacterCount = 0

    for (const char of password){
        if(specialCharacter.includes(char)) specialCharacterCount++;
    }

    if (specialCharacterCount < 2){
        throw new Error(" your password must include at least two special character (!,?,&,@,#)");
    }
    this.#password = password
}

}


