import express from 'express';

const app = express();

const port = 3000;

app.get('/',(req , res)=>{
  res.send("server is ready")
})

app.get('/jokes' , (req , res)=>{
    const joke = [
        {
            id:1,
            title:"joke1",
            description:"hahahaha"
        },
        {
            id:1,
            title:"joke1",
            description:"hahahaha"
        },
        {
            id:2,
            title:"joke1",
            description:"hahahaha"
        },
        {
            id:3,
            title:"joke1",
            description:"hahahaha"
        },
        {
            id:4,
            title:"joke1",
            description:"hahahaha"
        }
    ]

    res.send(joke)
})

app.listen(port , ()=>{
    console.log(`server at http://localhost:${port}`);
})