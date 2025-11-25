// import express from 'express';
// import cors from 'cors';
// import path from 'path';
// import { fileURLToPath } from 'url';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.post('/submit', (req, res) => {
//   console.log('Received submission:\n', JSON.stringify(req.body, null, 2));
//   // Here you could add saving to DB, validation, etc.
//   return res.json({ success: true, message: 'Gate pass received' });
// });

// // Serve static built client from ../dist only if it exists (production mode)
// const staticDir = path.join(__dirname, '..', 'dist');
// import fs from 'fs';
// if (fs.existsSync(staticDir)) {
//   console.log('Serving static files from', staticDir);
//   app.use(express.static(staticDir));
//   app.get('*', (req, res) => {
//     res.sendFile(path.join(staticDir, 'index.html'));
//   });
// } else {
//   console.log('No build found at', staticDir, '- run `npm run build` to create a production bundle');
// }

// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
