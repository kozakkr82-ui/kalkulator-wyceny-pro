// BAZA MATERIAŁÓW ELEKTRYCZNYCH - CENNIK 2024/2025

const materialsDatabase = {
  
  instalacje_podstawowe: {
    name: "Instalacje podstawowe",
    icon: "🔌",
    items: [
      { id: "gn_pod_01", name: "Gniazdo wtyczkowe podtynkowe 16A IP20", unit: "szt", price: 85, knr: "KNR 2-02 poz. 01.02.01", labor: 0.25 },
      { id: "gn_pod_02", name: "Gniazdo wtyczkowe podwójne 16A IP20", unit: "szt", price: 120, knr: "KNR 2-02 poz. 01.02.02", labor: 0.35 },
      { id: "gn_nat_01", name: "Gniazdo wtyczkowe natynkowe 16A IP44", unit: "szt", price: 95, knr: "KNR 2-02 poz. 01.02.05", labor: 0.20 },
      { id: "gn_her_01", name: "Gniazdo wtyczkowe hermetyczne IP65", unit: "szt", price: 125, knr: "KNR 2-02 poz. 01.02.06", labor: 0.30 },
      { id: "wy_pod_01", name: "Wyłącznik pojedynczy podtynkowy", unit: "szt", price: 35, knr: "KNR 2-02 poz. 01.01.01", labor: 0.20 },
      { id: "wy_sch_01", name: "Wyłącznik schodowy podtynkowy", unit: "szt", price: 45, knr: "KNR 2-02 poz. 01.01.02", labor: 0.22 },
      { id: "wy_krz_01", name: "Wyłącznik krzyżowy podtynkowy", unit: "szt", price: 55, knr: "KNR 2-02 poz. 01.01.03", labor: 0.22 },
      { id: "wy_pod_02", name: "Wyłącznik podwójny podtynkowy", unit: "szt", price: 50, knr: "KNR 2-02 poz. 01.01.04", labor: 0.25 },
      { id: "wy_zmi_01", name: "Wyłącznik zmierzchowy z sondą", unit: "szt", price: 180, knr: "KNR 2-02 poz. 01.03.01", labor: 0.40 },
      { id: "cz_ruc_01", name: "Czujnik ruchu PIR 180° IP20", unit: "szt", price: 145, knr: "KNR 2-02 poz. 01.03.02", labor: 0.35 },
      { id: "cz_ruc_02", name: "Czujnik ruchu PIR 360° IP44", unit: "szt", price: 195, knr: "KNR 2-02 poz. 01.03.03", labor: 0.40 },
    ]
  },

  rozdzielnie: {
    name: "Rozdzielnie i tablice",
    icon: "📊",
    items: [
      { id: "roz_12p", name: "Rozdzielnia podtynkowa 12-mod IP40", unit: "szt", price: 320, knr: "KNR 2-02 poz. 02.01.01", labor: 2.5 },
      { id: "roz_24p", name: "Rozdzielnia podtynkowa 24-mod IP40", unit: "szt", price: 480, knr: "KNR 2-02 poz. 02.01.02", labor: 3.0 },
      { id: "roz_36p", name: "Rozdzielnia podtynkowa 36-mod IP40", unit: "szt", price: 650, knr: "KNR 2-02 poz. 02.01.03", labor: 3.5 },
      { id: "roz_12n", name: "Rozdzielnia natynkowa 12-mod IP65", unit: "szt", price: 380, knr: "KNR 2-02 poz. 02.01.04", labor: 2.0 },
      { id: "roz_24n", name: "Rozdzielnia natynkowa 24-mod IP65", unit: "szt", price: 520, knr: "KNR 2-02 poz. 02.01.05", labor: 2.5 },
      { id: "roz_48n", name: "Rozdzielnia natynkowa 48-mod IP65", unit: "szt", price: 890, knr: "KNR 2-02 poz. 02.01.06", labor: 4.0 },
      { id: "wyp_b16", name: "Wyłącznik nadprądowy B16 1P", unit: "szt", price: 45, knr: "KNR 2-02 poz. 02.02.01", labor: 0.15 },
      { id: "wyp_b20", name: "Wyłącznik nadprądowy B20 1P", unit: "szt", price: 45, knr: "KNR 2-02 poz. 02.02.01", labor: 0.15 },
      { id: "wyp_c16", name: "Wyłącznik nadprądowy C16 1P", unit: "szt", price: 45, knr: "KNR 2-02 poz. 02.02.01", labor: 0.15 },
      { id: "wyp_c25", name: "Wyłącznik nadprądowy C25 3P", unit: "szt", price: 180, knr: "KNR 2-02 poz. 02.02.03", labor: 0.25 },
      { id: "roz_30m", name: "Wyłącznik różnicowoprądowy 30mA 2P", unit: "szt", price: 220, knr: "KNR 2-02 poz. 02.03.01", labor: 0.30 },
      { id: "roz_30m_4p", name: "Wyłącznik różnicowoprądowy 30mA 4P", unit: "szt", price: 380, knr: "KNR 2-02 poz. 02.03.02", labor: 0.35 },
      { id: "prze_10", name: "Ogranicznik przepięć klasa II", unit: "szt", price: 280, knr: "KNR 2-02 poz. 02.04.01", labor: 0.40 },
    ]
  },

  oswietlenie: {
    name: "Oświetlenie",
    icon: "💡",
    items: [
      { id: "led_suf_12", name: "Oprawa LED sufitowa 12W IP20", unit: "szt", price: 150, knr: "KNR 2-02 poz. 03.01.01", labor: 0.40 },
      { id: "led_suf_18", name: "Oprawa LED sufitowa 18W IP20", unit: "szt", price: 180, knr: "KNR 2-02 poz. 03.01.02", labor: 0.40 },
      { id: "led_pod_06", name: "Oprawa LED podtynkowa 6W IP20", unit: "szt", price: 120, knr: "KNR 2-02 poz. 03.01.03", labor: 0.45 },
      { id: "led_pod_12", name: "Oprawa LED podtynkowa 12W IP20", unit: "szt", price: 145, knr: "KNR 2-02 poz. 03.01.04", labor: 0.45 },
      { id: "pan_60", name: "Panel LED 60x60 40W", unit: "szt", price: 280, knr: "KNR 2-02 poz. 03.02.01", labor: 0.60 },
      { id: "pan_120", name: "Panel LED 120x30 36W", unit: "szt", price: 320, knr: "KNR 2-02 poz. 03.02.02", labor: 0.65 },
      { id: "lin_120", name: "Liniowa LED 120cm 36W", unit: "szt", price: 240, knr: "KNR 2-02 poz. 03.03.01", labor: 0.50 },
      { id: "lin_150", name: "Liniowa LED 150cm 48W", unit: "szt", price: 290, knr: "KNR 2-02 poz. 03.03.02", labor: 0.55 },
      { id: "pla_20", name: "Plafon LED 20W IP44 łazienka", unit: "szt", price: 160, knr: "KNR 2-02 poz. 03.04.01", labor: 0.45 },
      { id: "nas_10", name: "Naświetlacz LED 10W IP65", unit: "szt", price: 95, knr: "KNR 2-02 poz. 03.05.01", labor: 0.50 },
      { id: "nas_20", name: "Naświetlacz LED 20W IP65", unit: "szt", price: 135, knr: "KNR 2-02 poz. 03.05.02", labor: 0.50 },
      { id: "nas_50", name: "Naświetlacz LED 50W IP65", unit: "szt", price: 220, knr: "KNR 2-02 poz. 03.05.03", labor: 0.60 },
      { id: "tas_5m", name: "Taśma LED RGB 5m + zasilacz", unit: "kpl", price: 180, knr: "KNR 2-02 poz. 03.06.01", labor: 1.20 },
    ]
  },

  przewody_kable: {
    name: "Przewody i kable",
    icon: "📏",
    items: [
      { id: "ydy_3x15", name: "Przewód YDYp 3x1,5mm²", unit: "mb", price: 8, knr: "KNR 2-02 poz. 04.01.01", labor: 0.05 },
      { id: "ydy_3x25", name: "Przewód YDYp 3x2,5mm²", unit: "mb", price: 12, knr: "KNR 2-02 poz. 04.01.02", labor: 0.06 },
      { id: "ydy_3x4", name: "Przewód YDYp 3x4mm²", unit: "mb", price: 18, knr: "KNR 2-02 poz. 04.01.03", labor: 0.07 },
      { id: "ydy_3x6", name: "Przewód YDYp 3x6mm²", unit: "mb", price: 25, knr: "KNR 2-02 poz. 04.01.04", labor: 0.08 },
      { id: "ydy_5x15", name: "Przewód YDYp 5x1,5mm²", unit: "mb", price: 12, knr: "KNR 2-02 poz. 04.01.05", labor: 0.06 },
      { id: "ydy_5x25", name: "Przewód YDYp 5x2,5mm²", unit: "mb", price: 18, knr: "KNR 2-02 poz. 04.01.06", labor: 0.07 },
      { id: "ydy_5x4", name: "Przewód YDYp 5x4mm²", unit: "mb", price: 28, knr: "KNR 2-02 poz. 04.01.07", labor: 0.08 },
      { id: "ydp_1x15", name: "Przewód YDYp 1x1,5mm²", unit: "mb", price: 3, knr: "KNR 2-02 poz. 04.01.08", labor: 0.04 },
      { id: "ydp_1x25", name: "Przewód YDYp 1x2,5mm²", unit: "mb", price: 4, knr: "KNR 2-02 poz. 04.01.09", labor: 0.04 },
      { id: "yky_4x16", name: "Kabel YKY 4x16mm² ziemny", unit: "mb", price: 45, knr: "KNR 2-02 poz. 04.02.01", labor: 0.15 },
      { id: "yaky_4x25", name: "Kabel YAKY 4x25mm² aluminium", unit: "mb", price: 38, knr: "KNR 2-02 poz. 04.02.02", labor: 0.15 },
      { id: "utp_5e", name: "Kabel UTP kat.5e", unit: "mb", price: 2.5, knr: "KNR 2-02 poz. 04.03.01", labor: 0.06 },
      { id: "utp_6", name: "Kabel UTP kat.6", unit: "mb", price: 3.5, knr: "KNR 2-02 poz. 04.03.02", labor: 0.06 },
      { id: "ytdy_2x08", name: "Przewód YTDYżo 2x0,8 dzwonek", unit: "mb", price: 2, knr: "KNR 2-02 poz. 04.04.01", labor: 0.04 },
      { id: "dgs_10", name: "Przewód DGS 1x10mm² uziemiający", unit: "mb", price: 12, knr: "KNR 2-02 poz. 04.05.01", labor: 0.08 },
    ]
  },

  puszki_osprzet: {
    name: "Puszki i osprzęt montażowy",
    icon: "⚙️",
    items: [
      { id: "pus_pod_60", name: "Puszka podtynkowa fi60", unit: "szt", price: 1.5, knr: "KNR 2-02 poz. 05.01.01", labor: 0.10 },
      { id: "pus_pod_60d", name: "Puszka podtynkowa fi60 podwójna", unit: "szt", price: 2.8, knr: "KNR 2-02 poz. 05.01.02", labor: 0.12 },
      { id: "pus_nat_85", name: "Puszka natynkowa 85x85", unit: "szt", price: 4, knr: "KNR 2-02 poz. 05.01.03", labor: 0.08 },
      { id: "rur_16", name: "Rura elektroinstalacyjna fi16", unit: "mb", price: 2, knr: "KNR 2-02 poz. 05.02.01", labor: 0.08 },
      { id: "rur_20", name: "Rura elektroinstalacyjna fi20", unit: "mb", price: 2.5, knr: "KNR 2-02 poz. 05.02.02", labor: 0.09 },
      { id: "rur_25", name: "Rura elektroinstalacyjna fi25", unit: "mb", price: 3.5, knr: "KNR 2-02 poz. 05.02.03", labor: 0.10 },
      { id: "kor_40x25", name: "Korytko kablowe 40x25", unit: "mb", price: 12, knr: "KNR 2-02 poz. 05.03.01", labor: 0.15 },
      { id: "kor_60x40", name: "Korytko kablowe 60x40", unit: "mb", price: 18, knr: "KNR 2-02 poz. 05.03.02", labor: 0.18 },
      { id: "kor_100x60", name: "Korytko kablowe 100x60", unit: "mb", price: 28, knr: "KNR 2-02 poz. 05.03.03", labor: 0.22 },
    ]
  },

  domofony_monitoring: {
    name: "Domofony i monitoring",
    icon: "📹",
    items: [
      { id: "dom_aud_1", name: "Domofon audio 1-rodzinny", unit: "kpl", price: 380, knr: "KNR 2-02 poz. 06.01.01", labor: 3.0 },
      { id: "dom_vid_1", name: "Wideodomofon 7'' 1-rodzinny", unit: "kpl", price: 850, knr: "KNR 2-02 poz. 06.01.02", labor: 4.0 },
      { id: "dom_vid_ip", name: "Wideodomofon IP WiFi", unit: "kpl", price: 1200, knr: "KNR 2-02 poz. 06.01.03", labor: 5.0 },
      { id: "kam_ip_2", name: "Kamera IP 2MPx kopułkowa", unit: "szt", price: 280, knr: "KNR 2-02 poz. 06.02.01", labor: 1.5 },
      { id: "kam_ip_4", name: "Kamera IP 4MPx tubowa", unit: "szt", price: 420, knr: "KNR 2-02 poz. 06.02.02", labor: 1.8 },
      { id: "rej_4k", name: "Rejestrator IP 4-kanałowy", unit: "szt", price: 650, knr: "KNR 2-02 poz. 06.03.01", labor: 2.5 },
      { id: "rej_8k", name: "Rejestrator IP 8-kanałowy", unit: "szt", price: 980, knr: "KNR 2-02 poz. 06.03.02", labor: 3.0 },
      { id: "zas_12v", name: "Zasilacz buforowy 12V/5A", unit: "szt", price: 180, knr: "KNR 2-02 poz. 06.04.01", labor: 0.8 },
    ]
  },

  automatyka: {
    name: "Automatyka i sterowanie",
    icon: "🏠",
    items: [
      { id: "prz_wir_01", name: "Przekaźnik WiFi 1-kanałowy", unit: "szt", price: 85, knr: "KNR 2-02 poz. 07.01.01", labor: 0.40 },
      { id: "prz_wir_02", name: "Przekaźnik WiFi 2-kanałowy", unit: "szt", price: 120, knr: "KNR 2-02 poz. 07.01.02", labor: 0.50 },
      { id: "ter_pok", name: "Termostat pokojowy WiFi", unit: "szt", price: 180, knr: "KNR 2-02 poz. 07.02.01", labor: 0.60 },
      { id: "kon_rol", name: "Kontroler rolet WiFi", unit: "szt", price: 150, knr: "KNR 2-02 poz. 07.03.01", labor: 0.80 },
      { id: "czuj_og", name: "Czujnik zalania wodą", unit: "szt", price: 120, knr: "KNR 2-02 poz. 07.04.01", labor: 0.30 },
      { id: "czuj_dym", name: "Czujnik dymu optyczny", unit: "szt", price: 65, knr: "KNR 2-02 poz. 07.04.02", labor: 0.25 },
      { id: "czuj_czad", name: "Czujnik czadu CO", unit: "szt", price: 95, knr: "KNR 2-02 poz. 07.04.03", labor: 0.25 },
    ]
  }

};

// SZABLONY PROJEKTÓW
const projectTemplates = {
  
  dom_jednorodzinny: {
    name: "Dom jednorodzinny 120m²",
    description: "Kompletna instalacja elektryczna domu z ogrzewaniem elektrycznym",
    items: [
      { materialId: "roz_36p", quantity: 1 },
      { materialId: "roz_24p", quantity: 1 },
      { materialId: "wyp_b16", quantity: 8 },
      { materialId: "wyp_c16", quantity: 6 },
      { materialId: "wyp_c25", quantity: 2 },
      { materialId: "roz_30m", quantity: 4 },
      { materialId: "prze_10", quantity: 1 },
      { materialId: "gn_pod_01", quantity: 35 },
      { materialId: "gn_pod_02", quantity: 8 },
      { materialId: "gn_her_01", quantity: 4 },
      { materialId: "wy_pod_01", quantity: 25 },
      { materialId: "wy_sch_01", quantity: 12 },
      { materialId: "wy_krz_01", quantity: 4 },
      { materialId: "cz_ruc_01", quantity: 6 },
      { materialId: "led_pod_12", quantity: 18 },
      { materialId: "pan_60", quantity: 8 },
      { materialId: "pla_20", quantity: 3 },
      { materialId: "nas_20", quantity: 4 },
      { materialId: "ydy_3x15", quantity: 450 },
      { materialId: "ydy_3x25", quantity: 280 },
      { materialId: "ydy_5x15", quantity: 120 },
      { materialId: "dom_vid_1", quantity: 1 },
      { materialId: "ter_pok", quantity: 5 },
    ]
  },

  mieszkanie_2pok: {
    name: "Mieszkanie 2-pokojowe 50m²",
    description: "Instalacja elektryczna mieszkania w bloku",
    items: [
      { materialId: "roz_24p", quantity: 1 },
      { materialId: "wyp_b16", quantity: 4 },
      { materialId: "wyp_c16", quantity: 3 },
      { materialId: "roz_30m", quantity: 2 },
      { materialId: "gn_pod_01", quantity: 18 },
      { materialId: "gn_pod_02", quantity: 4 },
      { materialId: "wy_pod_01", quantity: 12 },
      { materialId: "wy_sch_01", quantity: 6 },
      { materialId: "led_pod_12", quantity: 8 },
      { materialId: "pan_60", quantity: 3 },
      { materialId: "pla_20", quantity: 1 },
      { materialId: "ydy_3x15", quantity: 180 },
      { materialId: "ydy_3x25", quantity: 120 },
    ]
  },

  biuro_100m: {
    name: "Biuro 100m²",
    description: "Instalacja biurowa z siecią komputerową",
    items: [
      { materialId: "roz_48n", quantity: 1 },
      { materialId: "wyp_b16", quantity: 12 },
      { materialId: "wyp_c16", quantity: 8 },
      { materialId: "roz_30m_4p", quantity: 4 },
      { materialId: "prze_10", quantity: 1 },
      { materialId: "gn_pod_01", quantity: 45 },
      { materialId: "gn_pod_02", quantity: 12 },
      { materialId: "pan_60", quantity: 20 },
      { materialId: "lin_120", quantity: 8 },
      { materialId: "utp_6", quantity: 500 },
      { materialId: "ydy_3x25", quantity: 350 },
      { materialId: "kam_ip_4", quantity: 4 },
      { materialId: "rej_4k", quantity: 1 },
    ]
  }

};

// Export dla użycia w aplikacji
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { materialsDatabase, projectTemplates };
}
