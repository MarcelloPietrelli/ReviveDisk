# ReviveDisk 💽

> **Software gratuito per Windows per recuperare file cancellati e partizioni formattate (NTFS, FAT32, exFAT, File Carving).**

[![Sito Web Ufficiale](https://img.shields.io/badge/Sito_Web-ReviveDisk-0ea5e9?style=flat-square)](https://marcellopietrelli.github.io/ReviveDisk/)
[![Download v1.0.0](https://img.shields.io/badge/Download-v1.0.0-22c55e?style=flat-square)](https://github.com/MarcelloPietrelli/ReviveDisk/releases/latest)
[![Licenza Freeware](https://img.shields.io/badge/Licenza-Freeware-blue?style=flat-square)](LICENSE.txt)
[![Piattaforma Windows](https://img.shields.io/badge/OS-Windows_10_%2F_11-informational?style=flat-square)](https://marcellopietrelli.github.io/ReviveDisk/download.html)

---

## 🌐 Sito Ufficiale e Documentazione
Visita il sito ufficiale con la guida completa, la documentazione dei comandi CLI e le FAQ in 8 lingue:  
👉 **[https://marcellopietrelli.github.io/ReviveDisk/](https://marcellopietrelli.github.io/ReviveDisk/)**

---

## ✨ Caratteristiche Principali

* **100% Gratuito:** Nessun limite artificiale di megabyte (zero blocchi a 500 MB) e nessuna versione a pagamento nascosta.
* **Sicurezza Totale:** Funzionamento in modalità rigorosa di **sola lettura** con blocco automatico della scrittura sullo stesso disco di origine.
* **Analisi dei Cluster Reale:** Ispezione della `$Bitmap` NTFS e della tabella FAT per mostrare lo stato di integrità dei file (*Ottimo*, *Discreto*, *Critico*).
* **Scansione Profonda (File Carving):** Recupero dai settori grezzi per dischi formattati (firme per JPG, PNG, PDF, Office, ZIP, MP4).
* **Doppia Interfaccia:** GUI intuitiva con anteprima immagini live e strumento da riga di comando (`ReviveDiskCLI.exe`) per automazioni e script.
* **Supporto Multilingua:** Rilevamento automatico e supporto per Italiano, Inglese, Spagnolo, Francese, Tedesco e Portoghese.

---

## 🚀 Download Rapido

Puoi scaricare il pacchetto portatile pronto all'uso (GUI + CLI) dalla sezione Releases:  
📦 **[Scarica l'ultima versione (.zip)](https://github.com/MarcelloPietrelli/ReviveDisk/releases/latest)**

> ⚠️ **Regola di sicurezza fondamentale:** Non scaricare ed estrarre mai ReviveDisk sullo stesso disco da cui hai perso i file (es. se hai perso dati su `C:\`, scaricalo su una chiavetta USB o su un disco secondario `D:\`).

---

## 📄 Licenza e Disclaimer

ReviveDisk è distribuito come **Freeware gratuito per uso personale e commerciale**.  
Consulta il file [`LICENSE.txt`](LICENSE.txt) per i termini d'uso completi e le limitazioni di garanzia (il software viene fornito "AS IS", senza garanzie esplicite o implicite).

---

## 💻 Esempio Rapido CLI

```bat
:: 1. Elenca i dischi collegati e verifica supporto TRIM
ReviveDiskCLI.exe /drives

:: 2. Mostra i file cancellati su E:\ senza salvare nulla
ReviveDiskCLI.exe E:\ /list

:: 3. Recupera tutti i file PDF cancellati da E:\Documenti in D:\Recupero
ReviveDiskCLI.exe E:\Documenti D:\Recupero /name:*.pdf
