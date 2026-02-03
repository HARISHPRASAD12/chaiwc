import express from 'express';

const app = express();

// app.get('/', (req, res) => {
//     res.send('server is ready');
// });

app.get('/jokes', (req, res) => {

    const Jokes = [
        {
            id: 1,
            title: 'a jokes',
            content: 'this a jokes'
        },
        {
            id: 2,
            title: 'a another jokes',
            content: 'this a 2 jokes'
        }, 
        {
            id: 3,
            title: 'a thired jokes',
            content: 'this a 3 jokes'
        },
        {
            id: 4,
            title: 'a forth jokes',
            content: 'this a 4 jokes'
        }, 
        {
            id: 5,
            title: 'a fifth jokes',
            content: 'this a 5 jokes'
        }, 
        {
            id: 6,
            title: 'a seeith jokes',
            content: 'this a 6 jokes'
        }, 
        {
            id: 7,
            title: 'a seventh jokes',
            content: 'this a 7 jokes'
        }, 
        {
            id: 8,
            title: 'a eighth jokes',
            content: 'this a 8 jokes'
        }, 
        {
            id: 9,
            title: 'a nineth jokes',
            content: 'this a 9 jokes'
        },
    ]

    res.send(Jokes);

});

const port = process.env.PORT || 3001;

app.listen(port, () => {
    console.log(`server at http://localhost:${port}`);
});

