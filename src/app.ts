import express from 'express';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'RK Smart Learning API is running',
    version: '1.0.0',
  });
});

// আপনার অন্যান্য routes
// app.use('/api/v1/courses', courseRoutes);

// 404 handler অবশ্যই routes-এর পরে
app.use((req, res) => {
  res.status(404).json({
    success: false,
    status: 404,
    message: `Can't find ${req.originalUrl} on this server!`,
  });
});

export default app;