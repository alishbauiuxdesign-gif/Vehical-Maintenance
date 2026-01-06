# 📝 PROJECT REPORT: Vehicle Maintenance App

## 1️⃣ Project Idea

### App Description
The **Vehicle Maintenance App** is a specialized mobile and web application built with React Native and Expo. It serves as a digital logbook for vehicle owners to manage their fleet, track maintenance history, and ensure their vehicles remain in peak condition.

### Problem it Solves
Vehicle owners often struggle to keep track of various maintenance tasks (oil changes, tire rotations, brake checks) for multiple vehicles. Misplacing physical receipts or forgetting service intervals leads to decreased vehicle longevity and higher repair costs. This app provides a centralized, persistent, and portable solution to document every service event.

---

## 2️⃣ Main Features

### 🏠 Home Screen (Vehicle Dashboard)
- Displays a visual grid of all registered vehicles.
- Quick-access buttons for each vehicle to perform maintenance logging, editing, or deletion.
- Visual cards displaying vehicle name, model, and type.

### ➕ Add Vehicle
- Form-based interface to register new vehicles.
- Supports capturing vehicle names, models, types (Bike, Car, Truck), and custom image URLs.
- Input validation to ensure data integrity.

### 🛠️ Maintenance Tracking
- Dedicated screen for each vehicle to log specific maintenance tasks.
- View a history of all past maintenance events for a specific vehicle.

### 🔄 CRUD Operations
- **Create**: Add new vehicles and maintenance logs.
- **Read**: Fetch and display lists of vehicles and their specific histories.
- **Update**: Edit existing vehicle details (names, models, images).
- **Delete**: Remove vehicles and their associated maintenance data permanently.

---

## 3️⃣ Database Used & Functionality

### Database: SQLite (`expo-sqlite`)
The application utilizes **SQLite** for local persistent storage. Unlike many simple apps that use `AsyncStorage`, SQLite offers a relational database structure that is much faster and more reliable for managing complex data relationships.

### Data Storage & Retrieval
- **Stored Data**: Vehicles (ID, Name, Model, Type, Image) and Maintenance Records (ID, VehicleID, Task, Date, Description).
- **Functionality**:
    - Data is stored in a local `.db` file on the device.
    - SQL queries are used to perform complex filtering (e.g., "Show all maintenance for Vehicle X").
    - The `VehicleContext` provides a global state wrapper, ensuring the UI remains synchronized with the database in real-time.

---

## 4️⃣ Unique Feature Description

### 🌟 Cross-Platform Zoom & Scrolling Stability
The most unique technical feature of this app is its **Robust Web Scrolling Architecture**. While many React Native apps struggle on the web when users zoom in or out, this app implements a specialized global CSS injection and `FlatList` configuration that ensures:
1. **Zero Content Clipping**: All UI elements remain accessible even at extreme zoom levels (300%+).
2. **Native Feel**: Implementation of `persistentScrollbar` and native overflow handling provides a smooth desktop-like experience on browsers while maintaining a standard mobile feel on phones.
3. **Responsive Grid**: Dynamically adjustable layouts that support multi-column card views, optimized for both small mobile screens and large desktop monitors.

---
*Report generated on 2026-01-02*
