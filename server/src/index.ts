import express from 'express';
import cors from 'cors';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.render('Hello World!');
});

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
})