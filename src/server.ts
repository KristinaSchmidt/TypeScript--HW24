import express from "express";
import {type Request, type Response} from "express";
import cors from "cors";


const startServer = (): void => {
    const app= express();
    app.use(cors());
    app.use(express.json());

    app.get("/", (_req:Request, res: Response): void => {
        console.log("Hello GET")
        res.send("GET request received");
    });
    app.post("/data", (req:Request,res: Response) => {
        res.json(req.body);
    })

    const port:number = Number(process.env.PORT) || 3000;
    app.listen(port, (): void=> console.log(`Server running on ${port} port`));
}


export default startServer;



