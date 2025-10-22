// Подключаем встроенные модули
// import dotenv from "dotenv";
// dotenv.config();
import "dotenv/config";
import express from "express";
import path from "path";

// Подключаем локальные файлы приложения
import { requestTime, logger } from "./middleware/middleware.js";
import router from "./routes/router.js";

// Переменные
const APP_PORT = process.env.PORT || 3000;
const APP_IP = process.env.HOST;
const __dirname = path.resolve();

// Express
const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json()); // Для запросов POST и PUT
app.use(express.urlencoded({ extended: true })); // Для запросов POST и PUT

// регистрируем middleware
app.use(requestTime);
app.use(logger);

// Настройка маршрутов
app.use(router);

// Запускаем сервер
app.listen(APP_PORT, APP_IP, () => {
  console.log(`Сервер запущен по адресу: http://${APP_IP}:${APP_PORT}/`);
});
