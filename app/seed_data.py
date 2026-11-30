from sqlalchemy.orm import Session
from .models.mandi_price import MandiPrice
from .models.crop_record import CropRecord

SEED_MANDI_DATA = [
    # Wheat (गेहूं)
    {"commodity": "Wheat (गेहूं)", "state": "Punjab", "district": "Ludhiana", "market": "Khanna APMC", "min_price": 2275.0, "max_price": 2450.0, "modal_price": 2380.0, "price_trend": "up", "arrival_date": "2026-11-28", "grade": "Sharbati"},
    {"commodity": "Wheat (गेहूं)", "state": "Madhya Pradesh", "district": "Sehore", "market": "Sehore APMC", "min_price": 2400.0, "max_price": 3100.0, "modal_price": 2850.0, "price_trend": "up", "arrival_date": "2026-11-29", "grade": "Sharbati Premium"},
    {"commodity": "Wheat (गेहूं)", "state": "Uttar Pradesh", "district": "Aligarh", "market": "Aligarh Mandi", "min_price": 2275.0, "max_price": 2390.0, "modal_price": 2320.0, "price_trend": "stable", "arrival_date": "2026-11-29", "grade": "Dara"},
    {"commodity": "Wheat (गेहूं)", "state": "Haryana", "district": "Karnal", "market": "Karnal APMC", "min_price": 2275.0, "max_price": 2410.0, "modal_price": 2350.0, "price_trend": "stable", "arrival_date": "2026-11-28", "grade": "FAQ"},
    
    # Mustard (सरसों)
    {"commodity": "Mustard (सरसों)", "state": "Rajasthan", "district": "Bharatpur", "market": "Bharatpur Mandi", "min_price": 5450.0, "max_price": 6100.0, "modal_price": 5850.0, "price_trend": "up", "arrival_date": "2026-11-29", "grade": "42% Oil"},
    {"commodity": "Mustard (सरसों)", "state": "Haryana", "district": "Rewari", "market": "Rewari Mandi", "min_price": 5300.0, "max_price": 5950.0, "modal_price": 5700.0, "price_trend": "stable", "arrival_date": "2026-11-28", "grade": "FAQ"},
    {"commodity": "Mustard (सरसों)", "state": "Madhya Pradesh", "district": "Morena", "market": "Morena APMC", "min_price": 5200.0, "max_price": 5800.0, "modal_price": 5600.0, "price_trend": "down", "arrival_date": "2026-11-29", "grade": "Standard"},

    # Cotton (कपास)
    {"commodity": "Cotton (कपास)", "state": "Gujarat", "district": "Rajkot", "market": "Rajkot APMC", "min_price": 6800.0, "max_price": 7650.0, "modal_price": 7300.0, "price_trend": "up", "arrival_date": "2026-11-29", "grade": "Medium Staple"},
    {"commodity": "Cotton (कपास)", "state": "Maharashtra", "district": "Yavatmal", "market": "Yavatmal APMC", "min_price": 6900.0, "max_price": 7500.0, "modal_price": 7250.0, "price_trend": "stable", "arrival_date": "2026-11-29", "grade": "FAQ"},
    {"commodity": "Cotton (कपास)", "state": "Telangana", "district": "Warangal", "market": "Warangal Market", "min_price": 7000.0, "max_price": 7700.0, "modal_price": 7400.0, "price_trend": "up", "arrival_date": "2026-11-28", "grade": "Long Staple"},

    # Paddy / Rice (धान / चावल)
    {"commodity": "Paddy Basmati (बासमती धान)", "state": "Punjab", "district": "Amritsar", "market": "Bhagtanwala APMC", "min_price": 3400.0, "max_price": 4150.0, "modal_price": 3850.0, "price_trend": "up", "arrival_date": "2026-11-29", "grade": "1121 Pusa"},
    {"commodity": "Paddy Basmati (बासमती धान)", "state": "Haryana", "district": "Kaithal", "market": "Kaithal Mandi", "min_price": 3300.0, "max_price": 4050.0, "modal_price": 3750.0, "price_trend": "stable", "arrival_date": "2026-11-29", "grade": "1509 Pusa"},
    {"commodity": "Paddy Common (धान सामान्य)", "state": "Andhra Pradesh", "district": "East Godavari", "market": "Kakinada Market", "min_price": 2183.0, "max_price": 2320.0, "modal_price": 2250.0, "price_trend": "stable", "arrival_date": "2026-11-28", "grade": "Grade A"},

    # Soybean (सोयाबीन)
    {"commodity": "Soybean (सोयाबीन)", "state": "Madhya Pradesh", "district": "Indore", "market": "Indore APMC", "min_price": 4200.0, "max_price": 4850.0, "modal_price": 4600.0, "price_trend": "down", "arrival_date": "2026-11-29", "grade": "Yellow"},
    {"commodity": "Soybean (सोयाबीन)", "state": "Maharashtra", "district": "Latur", "market": "Latur Mandi", "min_price": 4300.0, "max_price": 4900.0, "modal_price": 4650.0, "price_trend": "down", "arrival_date": "2026-11-29", "grade": "Standard"},

    # Vegetables (Onion, Potato, Tomato)
    {"commodity": "Onion (प्याज)", "state": "Maharashtra", "district": "Nashik", "market": "Lasalgaon APMC", "min_price": 2200.0, "max_price": 3600.0, "modal_price": 2900.0, "price_trend": "down", "arrival_date": "2026-11-29", "grade": "Red Big"},
    {"commodity": "Onion (प्याज)", "state": "Karnataka", "district": "Hubli", "market": "Hubli Mandi", "min_price": 2100.0, "max_price": 3400.0, "modal_price": 2750.0, "price_trend": "down", "arrival_date": "2026-11-28", "grade": "Medium"},
    {"commodity": "Potato (आलू)", "state": "Uttar Pradesh", "district": "Agra", "market": "Agra Mandi", "min_price": 1400.0, "max_price": 1950.0, "modal_price": 1700.0, "price_trend": "up", "arrival_date": "2026-11-29", "grade": "Chipsona"},
    {"commodity": "Tomato (टमाटर)", "state": "Karnataka", "district": "Kolar", "market": "Kolar APMC", "min_price": 1200.0, "max_price": 2200.0, "modal_price": 1800.0, "price_trend": "up", "arrival_date": "2026-11-29", "grade": "Hybrid"},
    {"commodity": "Gram Chana (चना)", "state": "Rajasthan", "district": "Bikaner", "market": "Bikaner Mandi", "min_price": 5700.0, "max_price": 6350.0, "modal_price": 6100.0, "price_trend": "stable", "arrival_date": "2026-11-29", "grade": "Desi"},
    {"commodity": "Sugarcane (गन्ना)", "state": "Uttar Pradesh", "district": "Muzaffarnagar", "market": "Muzaffarnagar APMC", "min_price": 370.0, "max_price": 395.0, "modal_price": 385.0, "price_trend": "stable", "arrival_date": "2026-11-29", "grade": "Early Variety"}
]

SEED_CROP_DATA = [
    {
        "crop_name": "Wheat",
        "hindi_name": "गेहूं",
        "season": "Rabi",
        "soil_type": "Well-drained loamy to clay loam soil",
        "water_requirement": "4-6 irrigations at critical stages (CRI, Tillering, Flowering, Grain filling)",
        "duration_days": 120,
        "common_pests": "Aphids (माहू), Termites (दीमक), Yellow Rust (पीला रतुआ), Loose Smut",
        "prevention_advisory": "Seed treatment with Carboxin + Thiram (2.5g/kg seed). For Yellow Rust, spray Propiconazole 25% EC @ 1ml/L at first sign.",
        "fertilizer_schedule": "Basal: 50kg DAP + 20kg MOP + 10kg Zinc Sulphate per acre. Top-dressing: 25kg Urea at 1st irrigation & 25kg Urea at 2nd irrigation."
    },
    {
        "crop_name": "Mustard",
        "hindi_name": "सरसों",
        "season": "Rabi",
        "soil_type": "Light to heavy loam, well-drained with pH 6.0 - 7.5",
        "water_requirement": "2-3 irrigations (Pre-flowering & pod formation)",
        "duration_days": 115,
        "common_pests": "Mustard Aphid (चेपा), White Rust (सफेद रोली), Alternaria Blight",
        "prevention_advisory": "Timely sowing by Oct 25 to evade peak aphid attack. Spray Imidacloprid 17.8% SL (0.5ml/L) or Dimethoate 30% EC (1.5ml/L) when aphids exceed 10-15 per plant.",
        "fertilizer_schedule": "Apply Sulphur 10kg/acre (essential for oil content) + 40kg Urea + 35kg DAP at sowing time."
    },
    {
        "crop_name": "Cotton",
        "hindi_name": "कपास",
        "season": "Kharif",
        "soil_type": "Deep black soils (Regur) or alluvial soils with good drainage",
        "water_requirement": "Drip irrigation or 5-6 surface irrigations during flowering and boll development",
        "duration_days": 160,
        "common_pests": "Pink Bollworm (गुलाबी सुंडी), Whitefly (सफेद मक्खी), Jassids, Leaf Curl Virus",
        "prevention_advisory": "Install pheromone traps @ 5 per acre for bollworm monitoring. Spray Neem oil 1500 ppm or Flonicamid 50 WG (0.4g/L) for whitefly.",
        "fertilizer_schedule": "NPK 120:60:60 kg/ha. Apply Magnesium Sulphate and Boron foliar spray at boll development stage."
    },
    {
        "crop_name": "Paddy (Rice)",
        "hindi_name": "धान",
        "season": "Kharif",
        "soil_type": "Clay or clay loams that hold standing water",
        "water_requirement": "Continuous shallow submergence (5cm) until 15 days before harvest",
        "duration_days": 130,
        "common_pests": "Stem Borer (तना छेदक), Brown Planthopper (भूरा माहू), Bacterial Leaf Blight, Blast",
        "prevention_advisory": "Seed treatment with Streptocycline (1g in 10L water). For Brown Planthopper, use Pymetrozine 50% WG @ 120g/acre.",
        "fertilizer_schedule": "Zinc deficiency is common: Apply Zinc Sulphate 21% @ 10kg/acre at puddling. Split Urea in 3 doses."
    },
    {
        "crop_name": "Soybean",
        "hindi_name": "सोयाबीन",
        "season": "Kharif",
        "soil_type": "Well-drained fertile black soils or loam",
        "water_requirement": "Rainfed; requires 2 protective irrigations if monsoon breaks",
        "duration_days": 95,
        "common_pests": "Girdle Beetle (गर्डल बीटल), Semi-looper caterpillar, Yellow Mosaic Virus",
        "prevention_advisory": "Inoculate seed with Rhizobium + PSB culture. Spray Chlorantraniliprole 18.5% SC @ 60ml/acre for caterpillar and girdle beetle.",
        "fertilizer_schedule": "Requires low nitrogen due to nodulation: 15kg Urea + 50kg Single Super Phosphate (SSP) + 15kg MOP per acre."
    },
    {
        "crop_name": "Tomato",
        "hindi_name": "टमाटर",
        "season": "Rabi/Kharif",
        "soil_type": "Rich sandy loam to clay loam rich in organic matter",
        "water_requirement": "Regular light irrigation at 5-7 days interval; avoid waterlogging",
        "duration_days": 110,
        "common_pests": "Fruit Borer (फल छेदक), Early Blight (अगेती झुलसा), Leaf Curl Virus (transmitted by Whitefly)",
        "prevention_advisory": "Mulching with silver-black film. Spray Mancozeb 75 WP (2g/L) for early blight. Spray Emamectin Benzoate 5% SG (0.5g/L) for fruit borer.",
        "fertilizer_schedule": "Apply FYM 10 tonnes/acre + 19:19:19 foliar spray + Calcium Nitrate to prevent blossom end rot."
    }
]

def seed_database(db: Session):
    """Seed initial data if tables are empty."""
    # Seed Mandi Prices
    if db.query(MandiPrice).count() == 0:
        for item in SEED_MANDI_DATA:
            db.add(MandiPrice(**item))
        db.commit()
        
    # Seed Crop Records
    if db.query(CropRecord).count() == 0:
        for crop in SEED_CROP_DATA:
            db.add(CropRecord(**crop))
        db.commit()
