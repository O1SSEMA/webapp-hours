import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

// Pour obtenir __dirname avec ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Définir le moteur de template
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servir les fichiers statiques (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware pour vérifier les heures de travail
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = dimanche, 1 = lundi, ..., 6 = samedi
  const hour = now.getHours();

  if (day === 0 || day === 6 || hour < 9 || hour >= 17) {
    return res.send('<h1>Le site est disponible uniquement du lundi au vendredi de 9h à 17h.</h1>');
  }

  next();
});

// Routes
app.get('/', (req, res) => {
  res.render('index', { title: 'Accueil' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Nos services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Nous contacter' });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
