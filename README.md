<div align="center">
  <img src="./assets/icon.png" width="120" alt="PayU Light Logo" style="border-radius:24px; margin-right: 20px;" />
  <h1>💰 PayU — Premium Finance Manager</h1>
  <p>A beautifully orchestrated, highly-animated personal finance tracker built natively with React Native Expo, Supabase, and a true dynamic system-aware light/dark theme.</p>
</div>

<br />

## ✨ Features

- **Unified INR-Based Architecture**: All transactions are deeply calculated offline and mathematically converted to global currencies (via live API).
- **Responsive Dynamic Theme Engine**: Perfectly synchronizes with your iOS/Android native display configurations utilizing a custom `useThemeColors` hook mapping across the entire UI.
- **Physics-driven Animations**: Powered strictly by React Native's LayoutAnimation engines natively, resulting in zero-jitter interface cascades. Let the numbers dance. 
- **Swipe Gestures**: Clean swipe-to-delete architectures powered natively by `react-native-gesture-handler` bounds.
- **Offline CSV Exporting**: Clean standard mathematical `.csv` matrix generation securely stored directly to your device via `expo-file-system`, triggering the native OS Share Sheet!
- **Supabase Real-Time Backend**: Implemented row-level security boundaries mapped directly to standard user authentication. 

## 🛠️ Tech Stack
- **Framework:** Rect Native Expo (SDK 54+ | Expo Router v3)
- **Database/Auth:** Supabase (PostgreSQL, Edge Tokens)
- **State Management:** Zustand
- **Physics:** React Native Reanimated 3, Moti, Gesture Handler

## 🚀 Setup Instructions

1. **Clone & Install Dependencies**
   Ensure you have Node and NPM perfectly mapped.
   ```bash
   cd payu
   npm install
   ```
2. **Environment Variables**
   The project maps queries to Supabase. Duplicate `.env.local` natively at the root node and plug in your keys.
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://[YOUR_INSTANCE].supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
   ```
3. **Database Spinup**
   Navigate to your Supabase dashboard SQL editor. Copy the entire structure array securely pasted inside **[Internal Developer Guide](./guide.md)**! and execute it! This establishes all Core tables, Views, Triggers, default Categories, and stringent Row Level Security Policies (RLS).
4. **Boot Development Matrix**
   Start Expo's highly optimized local pipeline instance.
   ```bash
   npx expo start -c
   ```
   *Press `i` natively to open in the iOS simulator, or scan the QR Code strictly using the Expo Go camera mapping.*

## 📖 Deep Dive & Architecture

Looking to dive deeper into the codebase? Check out the **[Internal Developer Guide](./guide.md)**! It contains:
- Complete breakdown of our folder layout and Expo Router structure.
- The absolute raw PostgreSQL queries necessary to spin up the entire database from scratch.
- Detailed Row Level Security (RLS) policies defining data constraints.

## 📸 App Screenshots

### Authentication
| Sign In (Dark) | Sign Up (Light) |
| :---: | :---: |
| <img src="./assets/Screenshots/signIn.png" width="120" alt="PayU Light Logo" style="border-radius:24px; margin-right: 20px;" /> | <img src="./assets/Screenshots/signUp.png" width="120" alt="PayU Light Logo" style="border-radius:24px; margin-right: 20px;" />  |

### Dashboard & Analytics
| Home (Dark) | Balances (Light) |
| :---: | :---: |
| <img src="./assets/Screenshots/home.png" width="120" alt="PayU Light Logo" style="border-radius:24px; margin-right: 20px;" /> | <img src="./assets/Screenshots/balanceLight.png" width="120" alt="PayU Light Logo" style="border-radius:24px; margin-right: 20px;" /> |

### Managing Finance
| Transactions List (Dark) | Add Transaction (Light) |
| :---: | :---: |
| <img src="./assets/Screenshots/transactionsList.png" width="120" alt="PayU Light Logo" style="border-radius:24px; margin-right: 20px;" /> | <img src="./assets/Screenshots/addTransactions.png" width="120" alt="PayU Light Logo" style="border-radius:24px; margin-right: 20px;" /> |

### Account Settings
| Profile Preview (Dark) | Security Settings (Light) |
| :---: | :---: |
| <img src="./assets/Screenshots/profile.png" width="120" alt="PayU Light Logo" style="border-radius:24px; margin-right: 20px;" /> | <img src="./assets/Screenshots/setting.png" width="120" alt="PayU Light Logo" style="border-radius:24px; margin-right: 20px;" /> |

---
<div align="center">
  <i>Built with absolute precision for performance matching strict mathematical bounds.</i>
</div>
