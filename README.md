# FavImage

FavImage is a small React + TypeScript app to save and browse your favorite image links directly in your browser using **localStorage**.

### Features

* Built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, and **Motion**.
* Saves images in the browser under a single key (`favimage_library`).
* Easy to add, view, and delete images.

### Quick Links

* **App entry:** [src/App.tsx](src/App.tsx)
* **Types:** [`ImageRecord` / `ImageItem`](src/types.ts)
* **Storage helper:** [src/services/storage.ts](src/services/storage.ts)
* **Components:**

  * [Navbar](src/components/Navbar.tsx)
  * [AddImageModal](src/components/AddImageModal.tsx)
  * [ImageCard](src/components/ImageCard.tsx)
  * [ImageViewer](src/components/ImageViewer.tsx)
  * [ConfirmModal](src/components/ConfirmModal.tsx)

### Important Details

* **Timestamps:** Stored as epoch numbers (`createdAt`), though some components can handle string timestamps.
* **Storage key:** `favimage_library` in `localStorage`.

### Getting Started

1. Install dependencies:

```sh
npm install
```

2. Start the app:

```sh
npm run dev
```

3. Open your browser `http://localhost:5173
`
