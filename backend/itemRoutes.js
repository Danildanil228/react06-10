const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const pool = require('../db');

router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Просто проверяем авторизацию, без проверки прав
    await pool.query('DELETE FROM items WHERE id = $1', [id]);
    res.json({ message: 'Запись удалена' });
    
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Ошибка сервера');
  }
});

module.exports = router;