// routes/auth.js
import express from 'express';
import passport from 'passport';

const router = express.Router();

// Start Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google OAuth callback
router.get(
  '/google/callback',
  passport.authenticate('google', {
    successRedirect: 'http://localhost:5173', // Vite app
    failureRedirect: 'http://localhost:5173/login',
  })
);

// Get current user (for frontend after redirect)
router.get('/login/success', (req, res) => {
  if (req.user) {
    res.status(200).json({
      error: false,
      message: 'Login successful',
      user: req.user, // Full MongoDB user doc
    });
  } else {
    res.status(401).json({
      error: true,
      message: 'Not authorized',
    });
  }
});

router.get('/login/failed', (req, res) => {
  res.status(401).json({
    error: true,
    message: 'Login failed',
  });
});

// Logout
router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect(process.env.Client_URI || 'http://localhost:5173');
  });
});

export default router;
