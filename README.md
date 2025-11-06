# 📝 Notes App with Tags

A powerful and simple note-taking application built as a frontend development task. This app allows users to create, edit, and manage notes, leveraging **tags** for efficient organization and **filtering**.

## ✨ Features

This application meets all the core requirements of the task:

* **Note Management:** Users can **create**, **edit**, and **delete** notes.
* **Tagging System:** Each note can be assigned **multiple tags** (e.g., *Work*, *Personal*, *Urgent*).
* **Filtering:** Notes can be easily **filtered by selected tags** (AND logic applied).
* **State Management:** All notes and tags are managed centrally using **Redux Toolkit**.
* **Data Persistence:** Notes are **persisted in `localStorage`** so they remain available even after the browser is closed or refreshed.
* **Bonus: Markdown Support:** The note body supports **basic markdown syntax** (e.g., headings, bold, italics, lists) for richer formatting.

---

## 💻 Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | **React** | The main library for building the user interface. |
| **State Management** | **Redux Toolkit** | For predictable and scalable state management of notes and tags. |
| **Persistence** | **`localStorage`** | Used to save and retrieve notes data on the client side. |
| **Markdown** | **`react-markdown`** (or similar library) | Library for parsing and rendering markdown input. |
| **Styling** | **`Tailwind CSS`** | For responsive and clean design. |

---

## 🚀 Live Demo

Experience the Notes App live:

🔗 **https://notes-app-rouge-two.vercel.app/**

---




