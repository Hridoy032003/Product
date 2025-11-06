# i18n Translation Setup

This project uses **i18next** for internationalization with **Recoil** for global state management.

## Features

- 🌍 Multi-language support (English & Spanish)
- 🔄 Global state management with Recoil
- 💾 Language preference persistence in localStorage
- 🎣 Custom `useTranslation` hook
- 🎨 Language switcher component

## Folder Structure

```
/locales
  /en
    common.json         # English translations
  /es
    common.json         # Spanish translations
/hooks
  useTranslation.ts     # Custom translation hook
/store
  languageStore.ts      # Recoil language state
/lib
  i18n.ts              # i18next configuration
/components
  language-switcher.tsx # Language toggle component
  providers.tsx         # Recoil & Theme providers
```

## Usage

### 1. Using translations in components

```tsx
import { useTranslation } from "@/hooks/useTranslation";

function MyComponent() {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t("hero.title")}</h1>
      <p>{t("hero.description")}</p>
    </div>
  );
}
```

### 2. Changing language programmatically

```tsx
import { useTranslation } from "@/hooks/useTranslation";

function MyComponent() {
  const { language, changeLanguage } = useTranslation();

  return (
    <button onClick={() => changeLanguage("es")}>Current: {language}</button>
  );
}
```

### 3. Using the language switcher

The `LanguageSwitcher` component is already integrated in the header. It automatically toggles between English and Spanish.

### 4. Adding new translations

1. Add to `/locales/en/common.json`:

```json
{
  "mySection": {
    "title": "My Title",
    "description": "My Description"
  }
}
```

2. Add to `/locales/es/common.json`:

```json
{
  "mySection": {
    "title": "Mi Título",
    "description": "Mi Descripción"
  }
}
```

3. Use in component:

```tsx
{
  t("mySection.title");
}
{
  t("mySection.description");
}
```

## Global State Access

You can also access the language state directly using Recoil:

```tsx
import { useRecoilState } from "recoil";
import { languageState } from "@/store/languageStore";

function MyComponent() {
  const [language, setLanguage] = useRecoilState(languageState);

  return <div>Current language: {language}</div>;
}
```

## Available Languages

- `en` - English (default)
- `es` - Spanish (Español)

## Components with Translations

- ✅ HeroSection
- ✅ HeroHeader (Navigation)
- ✅ Language Switcher

Add translations to other components as needed following the same pattern.
