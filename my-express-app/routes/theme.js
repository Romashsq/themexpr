const express = require('express');
const router = express.Router();


router.post('/set', (req, res) => {
    const { theme } = req.body;
    if (!theme) return res.status(400).send('Theme is required');
    res.cookie('theme', theme, { maxAge: 30*24*60*60*1000 }); 
    res.send(`Theme set to ${theme}`);
});

module.exports = router;
