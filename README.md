# Hadith Reference (Open Data)

> [النسخة العربية (Arabic Version)](README.ar.md)

An open-source, structured database of Prophetic Hadiths, narrators (Isnad), and classical Hadith books. Built with English keys/schemas for seamless integration across apps, APIs, and research tools, while preserving the original authentic Arabic texts.

## Goals
- Provide clean, machine-readable JSON datasets for Hadith collections.
- Map chains of narration (Isnad) to verified narrator biographies (`narrators`).
- Separate diacritized (`arabic_text`) and plain (`plain_text`) texts for accurate search and indexing.

## Repository Structure
```text
hadith-reference/
├── data/
│   ├── books/          # Hadith collections (e.g., bukhari.json)
│   └── narrators/      # Narrator biographies (e.g., narrators.json)
├── schemas/            # JSON validation schemas
├── README.md
└── README.ar.md
