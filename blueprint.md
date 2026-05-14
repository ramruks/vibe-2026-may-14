
# Blueprint: Random Number Generator

This document outlines the design and features of the Random Number Generator application, including its support for modern web standards and a dynamic theme system.

## Overview

The application is a simple yet polished random number generator. It is built using framework-less web technologies (HTML, CSS, JavaScript) and leverages Web Components for modular UI elements. The design prioritizes a clean, modern aesthetic with support for both light and dark themes.

## Features

- **Random Number Generation:** Generate a number between 1 and 100 with a single click.
- **Day/Night UI (Light/Dark Mode):** A manually togglable theme system that allows users to switch between light and dark modes.
- **Modern Aesthetics:** Uses `oklch` color spaces, subtle textures, and layered shadows for a premium feel.
- **Responsive Design:** Adapts seamlessly to different screen sizes.

## Technical Details

### Web Components
- `<random-number-generator>`: Encapsulates the core logic and UI of the generator.
- `<theme-toggle>`: A dedicated component for switching between light and dark themes.

### Theme System
- **CSS Variables:** Colors and shadows are defined as CSS custom properties on the `:root` element.
- **Theme Selection:** A `data-theme` attribute on the `<html>` tag controls which set of variables is active.
- **Persistence:** User preference is stored in `localStorage`.

### Visual Enhancements
- **Color Space:** `oklch` is used for consistent and vibrant colors.
- **Texture:** A subtle noise texture is applied to the background to add depth.
- **Shadows:** Multi-layered shadows create a sense of elevation for the main component card.

## Implementation Plan (Day/Night UI)

1.  **CSS Variable Definition:** Define light and dark color schemes in `style.css`.
2.  **Theme Manager:** Implement logic in `main.js` to handle theme toggling and persistence.
3.  **Component Refactoring:** Update `<random-number-generator>` to use CSS variables and improved styling.
4.  **Theme Toggle Component:** Create a new Web Component for the theme switch.
5.  **Integration:** Add the toggle to `index.html`.
