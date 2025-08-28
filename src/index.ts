import * as dotenv from 'dotenv';
dotenv.config();

import app from './server';

const PORT = Number(process.env.PORT || 3001);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
