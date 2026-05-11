/* ============================================================
   i18n.js — Système de traduction FR / EN
   Réseau Alien Species Corse
   ============================================================ */

const translations = {
    fr: {
        // Navigation
        nav_home: "Accueil",
        nav_about: "Qui sommes-nous ?",
        nav_report: "Signaler",
        nav_register: "S'inscrire",

        // Hero
        hero_title: "Réseau Alien Species Corse",
        hero_subtitle: "Réseau collaboratif de surveillance des espèces marines invasives en Méditerranée",
        hero_report: "Signaler une observation !",
        hero_learn: "En savoir plus",

        // About
        about_title: "Qui sommes-nous ?",
        about_mission_title: "Notre Mission",
        about_mission_text: "Le Réseau Alien a pour vocation de recenser les espèces marines venues d'autres mers et océans, et considérées comme invasives en Méditerranée. Mis en place conjointement par l'Université de Corse, l'Office de l'Environnement de la Corse (OEC) et le comité régional de la FFESSM, notre réseau s'appuie sur la science participative pour surveiller et comprendre la progression de ces espèces exotiques envahissantes (EEE).",
        about_threat_title: "La Menace",
        about_threat_text: "Le principal vecteur de diffusion de ces espèces est l'activité humaine. Véritable autoroute des mers chaudes, le canal de Suez constitue une porte d'entrée privilégiée vers la Méditerranée. Les eaux de ballastage des navires et les ancrages sont autant de moyens de transport pour ces envahisseurs. Faune ou flore, l'expansion de certaines espèces peut impacter directement les ressources et avoir des conséquences dramatiques sur l'écosystème et sur l'activité humaine.",
        about_partners_title: "Nos Partenaires",
        about_ffessm_title: "La Commission Bio FFESSM",
        about_ffessm_text: "La FFESSM structure l'observation de la vie sous-marine à travers sa Commission Environnement et Biologie. Elle propose des stages de découverte, des collaborations avec les scientifiques, et des formations diplômantes (FB1, FB2, FB3 & INBS). En Corse, l'équipe d'animation est pilotée par Daniel Buron (Président, référent DORIS), Karine Lerissel (Vice-présidente) et Marjorie Dupré-Poiget (Suppléante, référente CROMIS).",

        // Formulaire d'observation
        report_title: "🚨 Signaler une observation d'alien !",
        report_subtitle: "Vous avez observé une espèce marine invasive ? Aidez-nous à la documenter !",
        step1_title: "Votre identité",
        step2_title: "Localisation de l'observation",
        step3_title: "Identification de l'espèce",
        step4_title: "Photo & Commentaires",
        
        label_lastname: "Nom *",
        label_firstname: "Prénom *",
        label_email: "Email *",
        label_lat: "Latitude *",
        label_lon: "Longitude *",
        label_genus: "Genre *",
        label_species: "Espèce *",
        label_common: "Nom vernaculaire",
        label_photos: "Photo(s) de l'observation * (obligatoire)",
        label_date: "Date de l'observation *",
        label_depth: "Profondeur estimée (m)",
        label_notes: "Notes & Commentaires",
        
        btn_next: "Suivant",
        btn_prev: "Précédent",
        btn_submit: "Envoyer le signalement",
        btn_gps: "Utiliser ma position GPS",
        btn_new_obs: "Nouveau signalement",
        
        map_hint: "Vous pouvez aussi cliquer sur la carte pour positionner votre observation",
        photo_placeholder: "Appuyez pour prendre ou sélectionner une photo",
        photo_required_note: "⚠️ Au moins une photo est obligatoire pour valider le signalement",

        // Succès
        success_title: "Signalement envoyé avec succès !",
        success_text: "Merci pour votre contribution à la surveillance des espèces invasives en Méditerranée. Notre équipe examinera votre observation dans les meilleurs délais.",

        // Inscription
        register_title: "Rejoignez le réseau",
        register_subtitle: "Inscrivez-vous pour recevoir les actualités et contribuer au suivi des espèces invasives.",
        btn_register: "S'inscrire",
        register_success: "Inscription enregistrée ! Vous recevrez prochainement des nouvelles du réseau.",

        // Footer
        footer_contact: "Contact",
        footer_partners: "Partenaires",
        footer_links: "Liens utiles",

        // Validation
        error_required: "Ce champ est obligatoire",
        error_email: "Adresse email invalide",
        error_photo: "Au moins une photo est obligatoire",
        error_coords: "Veuillez indiquer les coordonnées GPS",

        // Signalements
        nav_sightings: "Signalements",
        sightings_title: "📍 Derniers signalements",
        sightings_subtitle: "Observations récentes d'espèces invasives signalées par notre réseau",
        sighting_new: "Nouveau",
        sighting_map_btn: "Voir sur la carte",
        sighting1_credit: "Crédit photo : Céline Barrier",

        // Toast
        toast_gps_ok: "Position GPS récupérée !",
        toast_gps_error: "Impossible d'obtenir la position GPS",
        toast_send_ok: "Signalement envoyé avec succès !",
        toast_send_error: "Erreur lors de l'envoi. Réessayez.",
        toast_register_ok: "Inscription enregistrée !",
    },

    en: {
        // Navigation
        nav_home: "Home",
        nav_about: "About Us",
        nav_report: "Report",
        nav_register: "Sign Up",

        // Hero
        hero_title: "Alien Species Network Corsica",
        hero_subtitle: "Collaborative network for monitoring invasive marine species in the Mediterranean",
        hero_report: "Report an alien sighting!",
        hero_learn: "Learn more",

        // About
        about_title: "About Us",
        about_mission_title: "Our Mission",
        about_mission_text: "The Alien Network aims to identify marine species originating from other seas and oceans that are considered invasive in the Mediterranean. Established jointly by the University of Corsica, the Corsican Office for the Environment (OEC) and the regional committee of the FFESSM, our network relies on citizen science to monitor and understand the spread of these invasive alien species (IAS).",
        about_threat_title: "The Threat",
        about_threat_text: "The main vector for the spread of these species is human activity. A true highway of warm seas, the Suez Canal is a privileged gateway to the Mediterranean. Ship ballast water and anchorages serve as transport means for these invaders. Whether fauna or flora, the expansion of certain species can directly impact resources and have dramatic consequences on the ecosystem and human activities.",
        about_partners_title: "Our Partners",
        about_ffessm_title: "FFESSM Bio Commission",
        about_ffessm_text: "The FFESSM structures underwater observation through its Environment and Biology Commission. It offers discovery workshops, collaborations with scientists, and certified training (FB1, FB2, FB3 & INBS). In Corsica, the team is led by Daniel Buron (President, DORIS representative), Karine Lerissel (Vice-president) and Marjorie Dupré-Poiget (Deputy, CROMIS representative).",

        // Observation form
        report_title: "🚨 Report an alien sighting!",
        report_subtitle: "Have you spotted an invasive marine species? Help us document it!",
        step1_title: "Your Identity",
        step2_title: "Observation Location",
        step3_title: "Species Identification",
        step4_title: "Photo & Comments",
        
        label_lastname: "Last Name *",
        label_firstname: "First Name *",
        label_email: "Email *",
        label_lat: "Latitude *",
        label_lon: "Longitude *",
        label_genus: "Genus *",
        label_species: "Species *",
        label_common: "Common Name",
        label_photos: "Photo(s) of the observation * (mandatory)",
        label_date: "Observation Date *",
        label_depth: "Estimated Depth (m)",
        label_notes: "Notes & Comments",
        
        btn_next: "Next",
        btn_prev: "Previous",
        btn_submit: "Submit Report",
        btn_gps: "Use my GPS position",
        btn_new_obs: "New report",
        
        map_hint: "You can also click on the map to set your observation location",
        photo_placeholder: "Tap to take or select a photo",
        photo_required_note: "⚠️ At least one photo is required to validate the report",

        // Success
        success_title: "Report submitted successfully!",
        success_text: "Thank you for your contribution to invasive species monitoring in the Mediterranean. Our team will review your observation shortly.",

        // Registration
        register_title: "Join the Network",
        register_subtitle: "Sign up to receive updates and contribute to invasive species monitoring.",
        btn_register: "Sign Up",
        register_success: "Registration complete! You will receive network updates soon.",

        // Footer
        footer_contact: "Contact",
        footer_partners: "Partners",
        footer_links: "Useful Links",

        // Validation
        error_required: "This field is required",
        error_email: "Invalid email address",
        error_photo: "At least one photo is required",
        error_coords: "Please provide GPS coordinates",

        // Sightings
        nav_sightings: "Sightings",
        sightings_title: "📍 Latest Sightings",
        sightings_subtitle: "Recent observations of invasive species reported by our network",
        sighting_new: "New",
        sighting_map_btn: "View on map",
        sighting1_credit: "Photo credit: Céline Barrier",

        // Toast
        toast_gps_ok: "GPS position acquired!",
        toast_gps_error: "Unable to get GPS position",
        toast_send_ok: "Report submitted successfully!",
        toast_send_error: "Error sending report. Please try again.",
        toast_register_ok: "Registration successful!",
    }
};

/* ── Gestionnaire i18n ────────────────────────────────────── */
class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('alien_lang') || 'fr';
    }

    get lang() {
        return this.currentLang;
    }

    toggle() {
        this.currentLang = this.currentLang === 'fr' ? 'en' : 'fr';
        localStorage.setItem('alien_lang', this.currentLang);
        this.apply();
        return this.currentLang;
    }

    setLang(lang) {
        this.currentLang = lang;
        localStorage.setItem('alien_lang', lang);
        this.apply();
    }

    t(key) {
        return translations[this.currentLang]?.[key] || translations['fr']?.[key] || key;
    }

    apply() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const text = this.t(key);
            if (text) {
                el.textContent = text;
            }
        });

        // Mettre à jour les placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const text = this.t(key);
            if (text) {
                el.placeholder = text;
            }
        });

        // Mettre à jour le label du bouton de langue
        const langLabel = document.getElementById('langLabel');
        if (langLabel) {
            langLabel.textContent = this.currentLang === 'fr' ? 'EN' : 'FR';
        }

        // Mettre à jour l'attribut lang du HTML
        document.documentElement.lang = this.currentLang;
    }
}

// Instance globale
const i18n = new I18n();
