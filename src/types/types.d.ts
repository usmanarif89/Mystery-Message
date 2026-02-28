import { Connection } from "mongoose";

declare global{
    var mongoose:{
        conn:Connection | null;                     // connected
        promise:Promise<Connection> | null;         // connection in process
    };
}
export {};