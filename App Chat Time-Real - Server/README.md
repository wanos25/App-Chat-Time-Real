# App Chat Time-Real - Server


Server starter for a real-time chat app using TypeScript, Socket.IO, Prisma (Postgres) and Redis adapter.


## Requirements
- Node 18+
- pnpm (or npm/yarn)
- PostgreSQL
- Redis


## Setup
1. انسخ `.env.example` إلى `.env` وعدّل القيم.
2. ثبت الحزم:
```bash
pnpm install
```
3. شغّل مِجْرَيشنز (Prisma):
```bash
pnpm prisma migrate dev --name init
```
4. شغّل السيرفر أثناء التطوير:
```bash
pnpm dev
```


## Endpoints
- `POST /api/auth/register` -> body: { username, password }
- `POST /api/auth/login` -> body: { username, password } -> returns JWT


Socket.IO: connect with auth token: `io(URL, { auth: { token } })`


Events:
- client -> server: `conversation:join` { conversationId }
- client -> server: `message:send` { conversationId, content, tempId }
- server -> client: `message:ack` { tempId, id, createdAt }
- server -> client: `message:new` message
- server -> client: `user:online` / `user:offline