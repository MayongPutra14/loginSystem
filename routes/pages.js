import express from 'express';

export const router = express.Router()

router.get('/', (req, res) => {
    res.render('index')
})

router.get('/register', (req, res) => {
    res.render('register' ,{
        message: null
    })
})

