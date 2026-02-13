# Chat App (Next.js)

A chat app frontend built with Next.js (App Router), Redux, and Tailwind CSS.

## Features

- **Auth**: Register and login pages
- **Home**: Contact list on the left; placeholder or active chat on the right
- **Search**: Search for users and add them as contacts; start a chat from search
- **Chat**: Message list and send messages in the selected conversation

## Tech Stack

- Next.js 16 (App Router), React 19
- Redux Toolkit for state (auth, contacts, chats, search)
- Axios for API calls; base client in `lib/api/client.js`
- Tailwind CSS for styling
- Environment variables via `.env.local`

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env.local` and set your API base URL:

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:

   ```
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   ```

3. **Run the dev server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Project Structure

- **`app/`** – Routes: `(auth)/login`, `(auth)/register`, `(app)/` (home with chat)
- **`components/`** – Auth forms, layout (Sidebar), chat (SearchBar, ContactList, ChatBox, MessageBubble, ChatPlaceholder), providers (StoreProvider)
- **`hooks/`** – `useAuth`, `useContacts`, `useChats`, `useUserSearch`, `useServerUrl`
- **`lib/api/`** – Axios client and API modules: `auth`, `users`, `chats`
- **`lib/store/`** – Redux store and slices: auth, contacts, chats, search
- **`lib/config/`** – Env config (`env.js`)

## API Contract (expected backend)

The frontend expects these endpoints (base URL from `NEXT_PUBLIC_API_URL`):

- **Auth**: `POST /auth/login`, `POST /auth/register`, `GET /auth/me`, `POST /auth/logout`
- **Users**: `GET /users/search?q=`, `GET /users/contacts`, `POST /users/contacts` (body: `{ userId }`)
- **Chats**: `GET /chats`, `GET /chats/:id`, `GET /chats/:id/messages`, `POST /chats/:id/messages` (body: `{ content }`), `POST /chats` (body: `{ userId }`)

Responses can use `data.token` or `data.accessToken`, and `data.user` or the whole payload as user. Chats can have `participants`, `otherUser`, or `participantIds` for mapping to contacts.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)
