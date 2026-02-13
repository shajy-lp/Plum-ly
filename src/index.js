import express from 'express'
import bodyParser from 'body-parser'

const app = express();
const PORT = 5000;

app.use(bodyParser.json());

app.get('/',(req,res)=> res.send('Hello shaa'))

app.listen(PORT,() => console.log(`Serve running on port: http://localhost:${PORT}`))