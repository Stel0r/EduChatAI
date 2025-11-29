import { ChatMessage } from "@/types";

export default class ChatService{
    instance = null;

    messages: Array<ChatMessage> = []
    
    constructor(){
        if(!this.instance){
            this.instance = this;
        }
        return this.instance;
    }
    


    async sendMessage(messages: ChatMessage[]):Promise<Response>{
        console.log("Sending messages to backend:", messages);
        console.log("body:", JSON.stringify(messages));
        return await fetch('http://localhost:8000/chat', {
            headers: {
                'Content-Type': 'application/json',
            },
            method: 'POST',
            body: JSON.stringify(messages),
        });

    }


}
