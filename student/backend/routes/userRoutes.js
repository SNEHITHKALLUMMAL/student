import express from 'express';
const router = express.Router();

router.get('/profile', (req, res) => {
  res.json({ name: "Dev", role: "Backend Architect" });
});

export default router;