# 💰 PayU — Internal Developer Guide

Welcome to the internal documentation for **PayU**, a high-end React Native Expo personal finance application natively hooked to a Supabase backend.

---

## 1. Project Overview & Functionality

**PayU** is designed as a frictionless expense tracker showcasing premium UX, sub-millisecond gesture animations, and a secure real-time backend hierarchy.

### Core Active Functionality
- **Dual-Themed Matrix:** A fully reactive `useThemeColors` hook bound to the user's OS preference, triggering an immediate swap between a `dark` and `light` aesthetic cascade across all screens without reloading.
- **Supabase Edge Authentication:** Complete authentication flow via edge tokens (Sign In / Sign Up).
- **Home Dashboard:** A robust animated overview featuring a stylized bank card, recent history, and total aggregate vault value.
- **Unified Currency Engine:** Real-time extraction of live exchange rates merging multiple offline wallets (e.g. USD, EUR) directly into a master INR (`₹`) Net-Worth base.
- **Interactive Balances Tab:** A multi-currency list with toggle-able active states.
- **Transactions Timeline:** A physics-driven view listing all history. Features `react-native-gesture-handler` for native swipe-to-delete behaviors. Features complex array sorting (Amount, Date) and Type segmentations utilizing React Native `LayoutAnimation`.
- **Offline CSV Export:** Secure local `.csv` generation written via `expo-file-system` and bubbled to the native OS share sheet using `expo-sharing`.
- **Profile Sandbox:** Password alteration routines + statistical readouts.

---

## 2. Folder Structure

```
payu/
├── app/                          # Expo Router 3 File-System routing
│   ├── (auth)/                   # Auth layer
│   │   ├── sign-in.tsx           
│   │   └── sign-up.tsx           
│   ├── (tabs)/                   # Core Dashboard 
│   │   ├── index.tsx             # Home
│   │   ├── balances.tsx          # Multi-Currency Hub
│   │   ├── transactions.tsx      # Native History & Export
│   │   └── profile.tsx           # Settings & Passwords
│   ├── modal/
│   │   └── add-transaction.tsx   # Floating input architecture
│   └── _layout.tsx               # Auth Gatekeeper + GestureHandlerRootView
│
├── components/                   # Reusable UI layer
│   ├── ui/                       # Buttons, Inputs, Badges
│   ├── home/                     # BankCards, ExpenseItems
│   ├── balances/                 # Gaugues, Live Charts
│   └── shared/                   # TopBar, FABs, Data guards
│
├── hooks/                        # Native logic extraction
│   ├── useAuth.ts                
│   ├── useTransactions.ts        # Maps Zustand state => Supabase CRUD
│   └── useTheme.ts               # Core Light/Dark interpreter
│
├── stores/                       # Zustand globally reactive state
├── lib/                          # Supabase Instance + Formatting Math
├── constants/                    # Typography, Radii, Category Objects
└── assets/                       # Custom Generated Logo Bundles
```

---

## 3. Supabase Setup — Core SQL Schema

All application functionality relies strictly on the following PostgreSQL structures mapped directly to your active Supabase environment. It features strictly clamped Row Level Security (RLS) ensuring total mathematical data isolation between users.

### Step 1: Base Tables
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name     TEXT,
  email         TEXT,
  avatar_url    TEXT,
  balance       NUMERIC(12, 2) DEFAULT 0.00,
  currency      TEXT DEFAULT 'INR',
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Trigger for Auto-Profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.email
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### Step 2: The Logic Matrix (Transactions & Categories)
```sql
-- Categories table (predefined + custom per user)
CREATE TABLE public.categories (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  icon        TEXT NOT NULL,         
  color       TEXT NOT NULL,         
  is_default  BOOLEAN DEFAULT FALSE, 
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Transactions table (core data)
CREATE TABLE public.transactions (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type         TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  amount       NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  category_id  UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  date         DATE NOT NULL DEFAULT CURRENT_DATE,
  note         TEXT,
  currency     TEXT DEFAULT 'INR',
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Active Multi-Currencies Table
CREATE TABLE public.user_currencies (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  code        TEXT NOT NULL,     
  name        TEXT NOT NULL,     
  balance     NUMERIC(12, 2) DEFAULT 0.00,
  is_primary  BOOLEAN DEFAULT FALSE,
  is_active   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, code)
);
```

### Step 3: Row Level Security Policies
Data strictly isolated per `auth.uid()`.

```sql
ALTER TABLE public.profiles        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_currencies  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own profile" ON public.profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users can manage own transactions" ON public.transactions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own currencies" ON public.user_currencies FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Anyone can read default categories"
  ON public.categories FOR SELECT
  USING (is_default = TRUE OR auth.uid() = user_id);
```

---

## 4. Bootstrapping Instructions

1. Inject your `.env.local` Supabase Keys securely at the document root.
2. Initialize Node models via `npm install`.
3. Power the bundler natively via `npx expo start -c` (Expo SDK 54).
4. Run locally inside the iOS Simulator (`i`) or physical native client via Expo Go.

**Project Status:** Active, compiled, and production-ready.
