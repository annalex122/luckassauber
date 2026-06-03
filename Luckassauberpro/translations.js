// Luckassauber Portal - Translation Dictionary (EN & DE)

const translations = {
    en: {
        // Document & Global
        brand_name: "Luckassauber",
        portal_title: "Luckassauber Client Portal",
        
        // Login Page
        login_title: "Client Portal",
        login_subtitle: "Please log in to continue.",
        lbl_email: "Email Address",
        lbl_password: "Password",
        placeholder_email: "name@email.com",
        placeholder_password: "••••••••",
        btn_login: "Log In",
        error_empty_fields: "Please fill in all fields.",
        error_invalid_credentials: "Invalid email or password. Use test account: client@luckas.com / cleaner",
        success_login: "Welcome back! Redirecting to dashboard...",
        
        // Navigation & Sidebar
        nav_dashboard: "Dashboard",
        nav_book_service: "Book Service",
        nav_booking_history: "Booking History",
        nav_profile_settings: "Profile & Settings",
        nav_support_chat: "Support Chat",
        nav_logout: "Log Out",
        
        // Dashboard Home
        dash_welcome: "Welcome back,",
        dash_subtitle: "Here is your cleaning schedule overview.",
        dash_next_cleaning: "Next Cleaning",
        dash_active_bookings: "Active Bookings",
        dash_loyalty_tier: "Loyalty Tier",
        dash_tier_gold: "Gold Member (10% off active)",
        dash_loyalty_progress: "4 of 5 cleanings to next reward",
        
        dash_upcoming_title: "Upcoming Appointment",
        dash_no_upcoming: "No upcoming bookings. Book a service to get started!",
        dash_btn_reschedule: "Reschedule",
        dash_btn_cancel: "Cancel",
        dash_btn_book_now: "Book Cleaning Now",
        
        dash_history_title: "Recent Cleaning History",
        dash_history_col_date: "Date",
        dash_history_col_type: "Service Type",
        dash_history_col_status: "Status",
        dash_history_col_amount: "Amount",
        dash_status_completed: "Completed",
        dash_status_pending: "Pending",
        dash_status_cancelled: "Cancelled",
        
        // Booking Wizard
        book_title: "Book a Cleaning Service",
        book_step_1: "1. Service Type",
        book_step_2: "2. Home Specs",
        book_step_3: "3. Add-ons",
        book_step_4: "4. Schedule",
        book_step_5: "5. Review & Confirm",
        book_payment_disclaimer: "By confirming, you agree to book this cleaning appointment. Payment is settled after the cleaning is completed.",
        
        book_service_standard: "Standard Clean",
        book_service_standard_desc: "Regular home upkeep. Dusting, vacuuming, mopping, bathrooms, kitchen surface cleaning.",
        book_service_deep: "Deep Clean",
        book_service_deep_desc: "Intense detailing. Grout scrubbing, baseboards, behind appliances, and detailed sanitization.",
        book_service_move: "Move In / Out",
        book_service_move_desc: "Full sanitization of an empty home. Cabinet interiors, walls, ovens, and details for handovers.",
        book_service_office: "Office Clean",
        book_service_office_desc: "Workspace maintenance. Desks, trash bins, break rooms, sanitizing shared meeting rooms.",
        book_service_window: "Window Cleaning",
        book_service_window_desc: "Specialized window cleaning. Interior and exterior window surfaces, frames, and sills.",
        
        book_specs_sqm: "Home Size",
        book_specs_bedrooms: "Bedrooms",
        book_specs_bathrooms: "Bathrooms",
        book_specs_frequency: "Frequency",
        book_freq_one_time: "One-time Clean",
        book_freq_weekly: "Weekly",
        book_freq_biweekly: "Bi-weekly",
        book_freq_monthly: "Monthly",
        
        book_addons_title: "Enhance Your Clean",
        book_addon_oven: "Oven Interior",
        book_addon_fridge: "Fridge Interior",
        book_addon_windows: "Interior Windows",
        book_addon_cabinets: "Inside Cabinets",
        book_addon_balcony: "Balcony / Patio Sweep",
        book_addon_laundry: "Wash & Dry Load",
        book_addon_ironing: "Ironing Service",
        book_addon_eco: "100% Eco-Friendly Products",
        
        book_schedule_title: "Choose Date & Time",
        book_placeholder_instructions: "Any special instructions? (e.g. entry code, pets, focus areas)",
        book_lbl_date: "Select Date",
        book_lbl_time: "Select Start Time",
        
        book_review_summary: "Booking Summary",
        book_review_base: "Base Service Rate",
        book_review_addons: "Selected Extras",
        book_review_discount: "Frequency Discount",
        book_review_tax: "Tax (19% MwSt.)",
        book_review_total: "Total Estimate",
        book_btn_submit: "Confirm & Book Now",
        book_btn_next: "Next Step",
        book_btn_prev: "Previous",
        book_success_message: "Booking Successful! Cleaner assigned.",
        
        // Profile Page
        profile_title: "Profile & Settings",
        profile_personal_details: "Personal Details",
        profile_name: "Full Name",
        profile_phone: "Phone Number",
        profile_address_title: "Default Cleaning Address",
        profile_street: "Street & House Number",
        profile_city: "City & Postal Code",
        profile_btn_save: "Save Changes",
        profile_saved: "Profile changes saved successfully!",
        
        // Chat Support
        chat_title: "Luckassauber Support Chat",
        chat_agent_status: "Agent Online (Usually replies in minutes)",
        chat_input_placeholder: "Type your message here...",
        chat_welcome: "Hello! Thank you for contacting Luckassauber. How can we help you clean today? You can ask to reschedule a cleaning or ask about pricing.",
        chat_agent_name: "Lukas (Support)"
    },
    de: {
        // Document & Global
        brand_name: "Luckassauber",
        portal_title: "Luckassauber Kundenportal",
        
        // Login Page
        login_title: "Kundenportal",
        login_subtitle: "Bitte loggen Sie sich ein, um fortzufahren.",
        lbl_email: "E-Mail-Adresse",
        lbl_password: "Passwort",
        placeholder_email: "name@email.com",
        placeholder_password: "••••••••",
        btn_login: "Einloggen",
        error_empty_fields: "Bitte füllen Sie alle Felder aus.",
        error_invalid_credentials: "Ungültige E-Mail oder Passwort. Nutzen Sie den Testaccount: client@luckas.com / cleaner",
        success_login: "Willkommen zurück! Weiterleitung zum Dashboard...",
        
        // Navigation & Sidebar
        nav_dashboard: "Dashboard",
        nav_book_service: "Service buchen",
        nav_booking_history: "Buchungshistorie",
        nav_profile_settings: "Profil & Einstellungen",
        nav_support_chat: "Support-Chat",
        nav_logout: "Abmelden",
        
        // Dashboard Home
        dash_welcome: "Willkommen zurück,",
        dash_subtitle: "Hier ist Ihre Reinigungsübersicht.",
        dash_next_cleaning: "Nächste Reinigung",
        dash_active_bookings: "Aktive Buchungen",
        dash_loyalty_tier: "Treuestufe",
        dash_tier_gold: "Gold-Mitglied (10% Rabatt aktiv)",
        dash_loyalty_progress: "4 von 5 Reinigungen bis zur nächsten Prämie",
        
        dash_upcoming_title: "Nächster Termin",
        dash_no_upcoming: "Keine anstehenden Termine. Buchen Sie jetzt einen Service!",
        dash_btn_reschedule: "Verschieben",
        dash_btn_cancel: "Stornieren",
        dash_btn_book_now: "Jetzt Reinigung buchen",
        
        dash_history_title: "Letzte Reinigungen",
        dash_history_col_date: "Datum",
        dash_history_col_type: "Service-Typ",
        dash_history_col_status: "Status",
        dash_history_col_amount: "Betrag",
        dash_status_completed: "Abgeschlossen",
        dash_status_pending: "Ausstehend",
        dash_status_cancelled: "Storniert",
        
        // Booking Wizard
        book_title: "Reinigungsservice buchen",
        book_step_1: "1. Service-Typ",
        book_step_2: "2. Wohnungsdaten",
        book_step_3: "3. Zusatzleistungen",
        book_step_4: "4. Terminplan",
        book_step_5: "5. Prüfen & Bestätigen",
        book_payment_disclaimer: "Mit der Bestätigung stimmen Sie der Buchung dieses Reinigungstermins zu. Die Zahlung erfolgt nach Abschluss der Reinigung.",
        
        book_service_standard: "Standard-Reinigung",
        book_service_standard_desc: "Regelmäßige Pflege für Ihr Zuhause. Staub wischen, Staubsaugen, Wischen, Bad- und Küchenflächenreinigung.",
        book_service_deep: "Tiefenreinigung",
        book_service_deep_desc: "Intensive Detailreinigung. Fugen schrubben, Fußleisten, Reinigung hinter Geräten und gründliche Desinfektion.",
        book_service_move: "Ein- / Auszug",
        book_service_move_desc: "Komplette Desinfektion einer leeren Wohnung. Schrankinnenseiten, Wände, Backofen und Übergabedetails.",
        book_service_office: "Büroreinigung",
        book_service_office_desc: "Arbeitsplatzpflege. Schreibtische, Mülleimer, Pausenräume und Desinfektion von Besprechungsräumen.",
        book_service_window: "Fensterreinigung",
        book_service_window_desc: "Spezialisierte Fensterreinigung. Innen- und Außenfensterflächen, Rahmen und Fensterbänke.",
        
        book_specs_sqm: "Wohnungsgröße",
        book_specs_bedrooms: "Schlafzimmer",
        book_specs_bathrooms: "Badezimmer",
        book_specs_frequency: "Häufigkeit",
        book_freq_one_time: "Einmalige Reinigung",
        book_freq_weekly: "Wöchentlich",
        book_freq_biweekly: "Alle 2 Wochen",
        book_freq_monthly: "Monatlich",
        
        book_addons_title: "Reinigung erweitern",
        book_addon_oven: "Backofen-Innenreinigung",
        book_addon_fridge: "Kühlschrank-Innenreinigung",
        book_addon_windows: "Fenster-Innenreinigung",
        book_addon_cabinets: "Schrank-Innenreinigung",
        book_addon_balcony: "Balkon / Terrasse fegen",
        book_addon_laundry: "Wäsche waschen & trocknen",
        book_addon_ironing: "Bügelservice",
        book_addon_eco: "100% ökologische Produkte",
        
        book_schedule_title: "Datum & Uhrzeit wählen",
        book_placeholder_instructions: "Besondere Hinweise? (z.B. Türcode, Haustiere, Schwerpunktbereiche)",
        book_lbl_date: "Datum wählen",
        book_lbl_time: "Startzeit wählen",
        
        book_review_summary: "Zusammenfassung",
        book_review_base: "Basispreis Service",
        book_review_addons: "Gewählte Extras",
        book_review_discount: "Häufigkeitsrabatt",
        book_review_tax: "Steuer (19% MwSt.)",
        book_review_total: "Gesamtschätzung",
        book_btn_submit: "Jetzt kostenpflichtig buchen",
        book_btn_next: "Weiter",
        book_btn_prev: "Zurück",
        book_success_message: "Buchung erfolgreich! Reinigungskraft zugewiesen.",
        
        // Profile Page
        profile_title: "Profil & Einstellungen",
        profile_personal_details: "Persönliche Daten",
        profile_name: "Vollständiger Name",
        profile_phone: "Telefonnummer",
        profile_address_title: "Standard-Reinigungsadresse",
        profile_street: "Straße & Hausnummer",
        profile_city: "Stadt & Postleitzahl",
        profile_btn_save: "Änderungen speichern",
        profile_saved: "Profiländerungen erfolgreich gespeichert!",
        
        // Chat Support
        chat_title: "Luckassauber Support-Chat",
        chat_agent_status: "Mitarbeiter online (Antwortet meistens in Minuten)",
        chat_input_placeholder: "Schreiben Sie Ihre Nachricht...",
        chat_welcome: "Hallo! Vielen Dank, dass Sie sich an Luckassauber wenden. Wie können wir Ihnen heute bei der Reinigung helfen? Sie können z.B. Termine verschieben oder Preise anfragen.",
        chat_agent_name: "Lukas (Support)"
    }
};

// Apply translations dynamically to the page
function applyTranslations(lang) {
    localStorage.setItem("selected_language", lang);
    
    // Find all elements with data-i18n attribute
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
                if (element.type === "placeholder" || element.hasAttribute("placeholder")) {
                    element.setAttribute("placeholder", translations[lang][key]);
                } else {
                    element.value = translations[lang][key];
                }
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Handle attributes like placeholders separately
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.getAttribute("data-i18n-placeholder");
        if (translations[lang] && translations[lang][key]) {
            element.setAttribute("placeholder", translations[lang][key]);
        }
    });

    // Update document title if applicable
    const docTitleKey = document.querySelector("title")?.getAttribute("data-i18n");
    if (docTitleKey && translations[lang][docTitleKey]) {
        document.title = translations[lang][docTitleKey];
    }
}

// Get stored language or default to 'en'
function getCurrentLanguage() {
    return localStorage.getItem("selected_language") || "en";
}

// Set active class on language buttons
function updateLanguageButtonsUI(lang) {
    document.querySelectorAll(".lang-btn").forEach(btn => {
        if (btn.id === `btn-${lang}`) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

// Initialize Translations on Page Load
document.addEventListener("DOMContentLoaded", () => {
    const lang = getCurrentLanguage();
    applyTranslations(lang);
    updateLanguageButtonsUI(lang);

    // Bind click events to language buttons
    const btnEn = document.getElementById("btn-en");
    const btnDe = document.getElementById("btn-de");

    if (btnEn) {
        btnEn.addEventListener("click", () => {
            applyTranslations("en");
            updateLanguageButtonsUI("en");
            // Custom event in case other pages need to listen for language changes
            window.dispatchEvent(new CustomEvent("langChanged", { detail: { lang: "en" } }));
        });
    }

    if (btnDe) {
        btnDe.addEventListener("click", () => {
            applyTranslations("de");
            updateLanguageButtonsUI("de");
            window.dispatchEvent(new CustomEvent("langChanged", { detail: { lang: "de" } }));
        });
    }
});
