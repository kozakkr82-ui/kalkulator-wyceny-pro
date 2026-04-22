# 🚀 Kalkulator Wyceny Elektrycznej PRO

Profesjonalna aplikacja PWA do tworzenia wycen instalacji elektrycznych zgodnych z normami KNR.

---

## ✨ Funkcje

### 📋 **Tworzenie Wycen**
- ✅ Setki materiałów z prawdziwymi cenami rynkowymi
- ✅ 7 kategorii: instalacje, rozdzielnie, oświetlenie, przewody, puszki, domofony, automatyka
- ✅ Normy KNR dla każdej pozycji
- ✅ Automatyczne wyliczanie robocizny
- ✅ Wyszukiwarka materiałów
- ✅ Edycja ilości w wycenie

### 📊 **Obliczenia**
- ✅ Narzut na materiały (konfigurowalny %)
- ✅ Robocizna wg norm KNR + stawka za godzinę
- ✅ VAT 23%/8%/0%
- ✅ Rabaty
- ✅ Podsumowanie netto/brutto

### 📦 **Szablony Projektów**
- ✅ Dom jednorodzinny 120m²
- ✅ Mieszkanie 2-pokojowe 50m²
- ✅ Biuro 100m²
- ✅ Możliwość tworzenia własnych

### 📏 **Kalkulator Kabli**
- ✅ Rysowanie tras kabli na siatce
- ✅ Automatyczne liczenie długości
- ✅ Skala 1:10 (1px = 10cm)

### 💾 **Zapisywanie**
- ✅ Historia wycen w localStorage
- ✅ Edycja zapisanych wycen
- ✅ Pełne dane w każdej wycenie

### 📤 **Eksport**
- ✅ Excel (.xlsx) z formatowaniem
- ✅ PDF przez drukowanie
- ✅ Email bezpośrednio
- ✅ Wydruk z logo firmy

### ⚙️ **Ustawienia**
- ✅ Dane firmy (nazwa, NIP, adres, telefon, email, www)
- ✅ Narzut materiałowy
- ✅ Stawka robocizny
- ✅ VAT
- ✅ Rabaty

### 📱 **PWA**
- ✅ Instalacja jak aplikacja mobilna
- ✅ Działa offline
- ✅ Responsywny design
- ✅ Szybkie ładowanie

---

## 🎯 Użycie

### **1. Tworzenie Nowej Wyceny**
1. Kliknij kategorię materiałów
2. Przeglądaj listę lub użyj wyszukiwarki
3. Klikaj "+ Dodaj" przy wybranych pozycjach
4. Edytuj ilości w wycenie
5. Sprawdź podsumowanie

### **2. Szablon Projektu**
1. Przejdź do "Szablony"
2. Wybierz gotowy projekt
3. Wycena załaduje się automatycznie
4. Edytuj według potrzeb

### **3. Kalkulator Kabli**
1. Przejdź do "Kalkulator kabli"
2. Klikaj na siatce aby rysować trasę
3. Długość liczy się automatycznie
4. "Cofnij" usuwa ostatni punkt
5. "Wyczyść" resetuje

### **4. Zapisywanie i Edycja**
1. Kliknij "💾 Zapisz" w górnym pasku
2. Wycena trafia do Historii
3. W Historii: "📝 Wczytaj" aby edytować
4. Lub "🗑️ Usuń" aby usunąć

### **5. Export**
- **📊 Excel** - pełny plik .xlsx z tabelami
- **📄 PDF** - przez "🖨️ Drukuj" → "Zapisz jako PDF"
- **📧 Email** - otwiera program pocztowy z treścią

---

## 🔧 Konfiguracja

### **Dane Firmy**
Ustawienia → Dane firmy

Wypełnij:
- Nazwa firmy
- NIP
- Adres
- Telefon
- Email
- Strona WWW

Te dane pojawią się w eksportach.

### **Ceny i Narzuty**
Ustawienia → Ceny i narzuty

Ustaw:
- **Narzut na materiały** (domyślnie 30%)
- **Stawka robocizny** (zł/h, domyślnie 80)
- **VAT** (23%, 8%, 0%)
- **Rabat ogólny** (%)

Zmiany przeliczą wycenę automatycznie.

---

## 📊 Baza Materiałów

### **Kategorie:**

**🔌 Instalacje podstawowe** (11 pozycji)
- Gniazda wtyczkowe (podtynkowe, natynkowe, hermetyczne)
- Wyłączniki (pojedyncze, schodowe, krzyżowe, podwójne)
- Czujniki ruchu i zmierzchowe

**📊 Rozdzielnie i tablice** (13 pozycji)
- Rozdzielnie podtynkowe 12/24/36 mod
- Rozdzielnie natynkowe 12/24/48 mod
- Wyłączniki nadprądowe B/C
- Wyłączniki różnicowoprądowe 30mA
- Ograniczniki przepięć

**💡 Oświetlenie** (13 pozycji)
- Oprawy LED sufitowe i podtynkowe
- Panele LED 60x60, 120x30
- Oprawy liniowe
- Plafony łazienkowe
- Naświetlacze LED
- Taśmy LED RGB

**📏 Przewody i kable** (15 pozycji)
- YDYp 3x1.5 do 3x6
- YDYp 5x1.5 do 5x4
- YDYp 1x1.5, 1x2.5
- YKY 4x16 ziemny
- YAKY 4x25 aluminium
- UTP kat.5e, kat.6
- YTDYżo dzwonek
- DGS uziemiający

**⚙️ Puszki i osprzęt** (9 pozycji)
- Puszki podtynkowe fi60
- Puszki natynkowe
- Rury elektroinstalacyjne fi16-25
- Korytka kablowe 40x25 do 100x60

**📹 Domofony i monitoring** (8 pozycji)
- Domofony audio
- Wideod omofony 7''
- Wideod omofony IP WiFi
- Kamery IP 2MPx/4MPx
- Rejestratory 4/8 kanałów
- Zasilacze buforowe

**🏠 Automatyka** (7 pozycji)
- Przekaźniki WiFi
- Termostaty pokojowe
- Kontrolery rolet
- Czujniki zalania, dymu, czadu

**RAZEM: ~90 pozycji z cenami i normami KNR**

---

## 💰 Przykładowe Ceny

| Kategoria | Pozycja | Cena |
|-----------|---------|------|
| Gniazda | Gniazdo podtynkowe 16A | 85 zł |
| Wyłączniki | Wyłącznik schodowy | 45 zł |
| Rozdzielnie | Rozdzielnia 24-mod podtynk | 480 zł |
| Oświetlenie | Panel LED 60x60 | 280 zł |
| Przewody | YDYp 3x2.5 (mb) | 12 zł |
| Monitoring | Kamera IP 4MPx | 420 zł |

*Ceny są przykładowe i można je edytować w pliku `materials-database.js`*

---

## 🚀 Wdrożenie

### **Metoda 1: Vercel (zalecana)**

1. **Stwórz repo na GitHub:**
   ```bash
   # Rozpakuj pliki
   # Wejdź do folderu
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/TWOJ_USERNAME/wyceny-pro.git
   git push -u origin main
   ```

2. **Deploy na Vercel:**
   - Wejdź na https://vercel.com/new
   - Import repo z GitHub
   - Deploy
   - Gotowe!

### **Metoda 2: Netlify**

1. Przeciągnij folder na https://app.netlify.com/drop
2. Gotowe!

### **Metoda 3: GitHub Pages**

1. Push do repo
2. Settings → Pages → Deploy from main branch
3. Gotowe!

---

## 📱 Instalacja na Telefonie

### **Android (Chrome):**
1. Otwórz link w Chrome
2. Menu (⋮) → "Dodaj do ekranu głównego"
3. Potwierdź
4. Ikona pojawi się na pulpicie

### **iPhone (Safari):**
1. Otwórz link w Safari
2. Ikona udostępniania (kwadrat ze strzałką)
3. "Dodaj do ekranu początkowego"
4. Potwierdź

---

## 🛠️ Technologie

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **PWA:** Service Worker, Web App Manifest
- **Storage:** localStorage
- **Export:** XLSX.js, jsPDF
- **Fonts:** Google Fonts (Inter)
- **Icons:** Unicode Emoji

---

## 📝 Struktura Plików

```
/
├── index.html              # Główny plik UI
├── app.js                  # Logika aplikacji
├── materials-database.js   # Baza materiałów + szablony
├── manifest.json           # PWA manifest
├── service-worker.js       # Service worker (offline)
├── icon-192.png            # Ikona 192x192
├── icon-512.png            # Ikona 512x512
├── README.md               # Ta dokumentacja
├── .gitignore              # Git ignore
└── vercel.json             # Config Vercel (opcjonalny)
```

---

## 🔒 Bezpieczeństwo Danych

- ✅ Wszystkie dane zapisane lokalnie w przeglądarce
- ✅ Brak połączenia z serwerem
- ✅ Brak wysyłania danych
- ✅ Pełna prywatność

**Dane są zapisane w localStorage przeglądarki:**
- Wyceny
- Ustawienia firmy
- Ustawienia cenowe

**Aby wyczyścić dane:**
- Chrome/Edge: DevTools (F12) → Application → Local Storage → Clear
- Safari: Ustawienia → Zaawansowane → Dane witryn → Usuń
- Lub po prostu wyczyść historię przeglądarki

---

## 🆕 Aktualizacje

Aplikacja automatycznie sprawdza aktualizacje przy każdym otwarciu.

**Ręczne wymusenie aktualizacji:**
1. Zamknij wszystkie karty z aplikacją
2. Otwórz ponownie
3. Odśwież stronę (Ctrl+R)

---

## 📞 Wsparcie

Aplikacja stworzona dla **Visteco Sp. z o.o.**

Potrzebujesz pomocy? Zgłoś problem przez Issues na GitHub.

---

## 📄 Licencja

Aplikacja własnością Visteco Sp. z o.o.
Wszystkie prawa zastrzeżone.

---

**Wersja:** 1.0.0  
**Data:** 2024-04-22  
**Autor:** Claude + Visteco Team
