# EduGuard AI — React Frontend

## O'rnatish

```bash
npm install
```

## Ishga tushirish

```bash
npm run dev
```

Brauzerda ochiladi: http://localhost:5173

## Build (production)

```bash
npm run build
npm run preview
```

## API Key

`src/services/claude.js` faylida Claude API ishlatiladi.
Agar real AI javoblari kerak bo'lsa, headers ga API key qo'shing:

```js
headers: {
  'x-api-key': 'SIZNING_API_KEYINGIZ',
  'anthropic-version': '2023-06-01',
}
```

## Demo hisoblar

| Email | Parol | Rol |
|---|---|---|
| talaba@edu.uz | 1234 | Talaba |
| teacher@edu.uz | 1234 | O'qituvchi |
| admin@edu.uz | 1234 | Admin |

## Texnologiyalar

React 19, Vite, Tailwind CSS, React Router, Lucide Icons, Axios, Context API
