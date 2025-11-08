# **App Name**: QReward

## Core Features:

- QR Code Scanning: Users can scan QR codes within the Telegram Mini App to receive points.
- QR Code Generation: Users can generate their own QR codes, which, when scanned by others, earns the generator points. They can use it as a tool for marketing campaigns and distribute the password protected code.
- Password-Protected QR Codes: Users can create QR codes that require a password to access, offering controlled content sharing.
- Points Tracking: Users can view their points balance and transaction history within the app. Cloudflare D1 database to track points, QR code usage, and user activity.
- QR Code Analytics: Track the number of scans, unique users, and other relevant data for each generated QR code.
- User Analytics: Detailed view who clicked or engaged with a given user's generated QR codes within the Telegram Mini App.
- Telegram Mini App Integration: Seamless integration within the Telegram environment, utilizing Telegram Mini App features and functionalities.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to create a trustworthy, calming effect. Includes options for black, lights, #303030, #252525, and #151515. Offers dark and light mode options.
- Background color: Very light blue (#E8EAF6), almost white.
- Accent color: Analogous to blue but in a different hue: light purple (#9575CD) to draw the user's attention
- Body and headline font: 'Inter', sans-serif. It provides a clean, modern feel that suits a data-driven application. Top fonts like Montserrat and Poppin are considered.
- Use simple, recognizable icons for QR codes, points, and user profiles.
- Clean, grid-based layout optimized for Telegram Mini App interface. Prioritize key metrics on dashboards. All elements rounded 2xl or full.
- Subtle animations for QR code scanning and data loading to enhance user engagement, using GSAP.