import express from 'express';
import { create as exphbs } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const hbs = exphbs({
  defaultLayout: 'main',
  extname: 'hbs',
  layoutsDir: path.join(__dirname, 'views', 'layouts'), 
  partialsDir: path.join(__dirname, 'views', 'partials') 
});

app.engine('hbs', hbs.engine);
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views')); 

app.use(express.json());


app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
  res.render('velvet', { title: 'Veltvet night', message: 'Добро пожаловать!', isVelvetPage: true });
});

app.get('/1', (req, res) => {
  res.render('cranberry-punch', { title: 'Cranberry Punch', isCranberryPunchPage: true });
});
app.get('/2', (req, res) => {
  res.render('azure', { title: 'Azure Orchid ', isAzurePage: true });
});

app.get('/3', (req, res) => {
  res.render('golden-horizon', { title: 'Golden Horizon', isGoldenHorizonPage: true });
});

app.get('/4', (req, res) => {
  res.render('midnight-matcha', { title: 'Midnight Matcha', isMidnightMatchaPage: true });
});
async function start() {
  try {
    app.listen(port, () => {
      console.log('Сервер прогресс репорта - запущен');
      console.log('Порт:', port);
    });
  } catch (e) {
    console.log('Ошибка запуска сервера:', e);
  }
}

await start();