#!/bin/bash

# Перехід у папку проєкту (змінити шлях якщо потрібно)
cd "$(dirname "$0")"

echo "📦 Встановлення залежностей сервера..."
cd server && npm install --silent

echo "📦 Встановлення залежностей клієнта..."
cd ../client && npm install --silent

echo ""
echo "🚀 Запуск сервера та клієнта..."
echo "   Сервер: http://localhost:3000"
echo "   Клієнт: http://localhost:5173"
echo ""
echo "Натисни Ctrl+C щоб зупинити."
echo ""

# Запускаємо обидва паралельно
cd ../server && node index.js &
SERVER_PID=$!

cd ../client && npm run dev &
CLIENT_PID=$!

# Чекаємо і при Ctrl+C зупиняємо обидва
trap "kill $SERVER_PID $CLIENT_PID 2>/dev/null; echo 'Зупинено.'" EXIT
wait
