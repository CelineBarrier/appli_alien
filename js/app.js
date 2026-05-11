/* ============================================================
   app.js — Logique applicative
   Réseau Alien Species Corse
   ============================================================
   Fonctionnalités :
   - Navigation mobile (burger menu)
   - Formulaire d'observation multi-étapes avec validation
   - Géolocalisation GPS + Carte Leaflet interactive
   - Upload et preview de photos
   - Envoi par email via EmailJS (ou mailto fallback)
   - Stockage local des observations (IndexedDB / localStorage)
   - Formulaire d'inscription
   - Notifications toast
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ══════════════════════════════════════════════════════════
    // INITIALISATION
    // ══════════════════════════════════════════════════════════

    // Appliquer la langue sauvegardée
    i18n.apply();

    // Date par défaut = aujourd'hui
    const dateInput = document.getElementById('obs_date');
    if (dateInput) {
        dateInput.value = new Date().toISOString().split('T')[0];
    }

    // ══════════════════════════════════════════════════════════
    // NAVIGATION MOBILE
    // ══════════════════════════════════════════════════════════

    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle?.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Fermer le menu au clic sur un lien
    navLinks?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // Navbar sticky avec changement de style au scroll
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(26, 26, 46, 0.98)';
        } else {
            navbar.style.background = 'rgba(26, 26, 46, 0.95)';
        }
    });

    // ══════════════════════════════════════════════════════════
    // BOUTON LANGUE
    // ══════════════════════════════════════════════════════════

    const langToggle = document.getElementById('langToggle');
    langToggle?.addEventListener('click', () => {
        i18n.toggle();
    });

    // ══════════════════════════════════════════════════════════
    // CARTE LEAFLET
    // ══════════════════════════════════════════════════════════

    let map = null;
    let marker = null;

    function initMap() {
        if (map) return; // Déjà initialisée

        map = L.map('map', {
            center: [42.15, 9.10], // Centre de la Corse
            zoom: 8,
            zoomControl: true,
        });

        // Couche satellite/océan
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 18,
        }).addTo(map);

        // Clic sur la carte = positionner le marqueur
        map.on('click', (e) => {
            setMarker(e.latlng.lat, e.latlng.lng);
            document.getElementById('obs_lat').value = e.latlng.lat.toFixed(6);
            document.getElementById('obs_lon').value = e.latlng.lng.toFixed(6);
        });
    }

    function setMarker(lat, lng) {
        if (marker) {
            marker.setLatLng([lat, lng]);
        } else {
            marker = L.marker([lat, lng], {
                draggable: true,
            }).addTo(map);

            marker.on('dragend', () => {
                const pos = marker.getLatLng();
                document.getElementById('obs_lat').value = pos.lat.toFixed(6);
                document.getElementById('obs_lon').value = pos.lng.toFixed(6);
            });
        }
        map.setView([lat, lng], Math.max(map.getZoom(), 12));
    }

    // Mise à jour du marqueur quand on tape les coordonnées manuellement
    ['obs_lat', 'obs_lon'].forEach(id => {
        document.getElementById(id)?.addEventListener('change', () => {
            const lat = parseFloat(document.getElementById('obs_lat').value);
            const lon = parseFloat(document.getElementById('obs_lon').value);
            if (!isNaN(lat) && !isNaN(lon) && map) {
                setMarker(lat, lon);
            }
        });
    });

    // ══════════════════════════════════════════════════════════
    // GPS
    // ══════════════════════════════════════════════════════════

    const gpsBtn = document.getElementById('gpsBtn');
    gpsBtn?.addEventListener('click', () => {
        if (!navigator.geolocation) {
            showToast(i18n.t('toast_gps_error'), 'error');
            return;
        }

        gpsBtn.classList.add('loading');
        gpsBtn.innerHTML = '<span class="spinner"></span> GPS...';

        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const lat = pos.coords.latitude;
                const lon = pos.coords.longitude;
                document.getElementById('obs_lat').value = lat.toFixed(6);
                document.getElementById('obs_lon').value = lon.toFixed(6);

                if (map) {
                    setMarker(lat, lon);
                }

                gpsBtn.classList.remove('loading');
                gpsBtn.innerHTML = `<i class="fas fa-check"></i> <span data-i18n="btn_gps">${i18n.t('btn_gps')}</span>`;
                showToast(i18n.t('toast_gps_ok'), 'success');
            },
            (err) => {
                gpsBtn.classList.remove('loading');
                gpsBtn.innerHTML = `<i class="fas fa-crosshairs"></i> <span data-i18n="btn_gps">${i18n.t('btn_gps')}</span>`;
                showToast(i18n.t('toast_gps_error'), 'error');
                console.error('GPS Error:', err);
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        );
    });

    // ══════════════════════════════════════════════════════════
    // FORMULAIRE MULTI-ÉTAPES
    // ══════════════════════════════════════════════════════════

    let currentStep = 1;
    const totalSteps = 4;

    function showStep(step) {
        document.querySelectorAll('.form-step').forEach(el => {
            el.classList.remove('active');
        });
        const target = document.querySelector(`.form-step[data-step="${step}"]`);
        if (target) {
            target.classList.add('active');
        }

        // Mettre à jour la barre de progression
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            progressFill.style.width = `${(step / totalSteps) * 100}%`;
        }

        // Mettre à jour les indicateurs de step
        document.querySelectorAll('.step-dot').forEach(dot => {
            const dotStep = parseInt(dot.getAttribute('data-step'));
            dot.classList.remove('active', 'completed');
            if (dotStep === step) {
                dot.classList.add('active');
            } else if (dotStep < step) {
                dot.classList.add('completed');
            }
        });

        currentStep = step;

        // Initialiser la carte quand on arrive à l'étape 2
        if (step === 2) {
            setTimeout(() => {
                initMap();
                if (map) map.invalidateSize();
            }, 100);
        }

        // Scroll vers le haut du formulaire
        document.getElementById('observer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Boutons Suivant
    document.querySelectorAll('.btn-next').forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                showStep(currentStep + 1);
            }
        });
    });

    // Boutons Précédent
    document.querySelectorAll('.btn-prev').forEach(btn => {
        btn.addEventListener('click', () => {
            showStep(currentStep - 1);
        });
    });

    // Clic sur les step-dots
    document.querySelectorAll('.step-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const targetStep = parseInt(dot.getAttribute('data-step'));
            if (targetStep < currentStep) {
                showStep(targetStep);
            }
        });
    });

    // ══════════════════════════════════════════════════════════
    // VALIDATION DES ÉTAPES
    // ══════════════════════════════════════════════════════════

    function validateStep(step) {
        let valid = true;
        const stepEl = document.querySelector(`.form-step[data-step="${step}"]`);
        if (!stepEl) return true;

        // Supprimer les erreurs précédentes
        stepEl.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        stepEl.querySelectorAll('.error-msg').forEach(el => el.remove());

        switch (step) {
            case 1:
                valid = validateRequired(stepEl, 'obs_nom') && valid;
                valid = validateRequired(stepEl, 'obs_prenom') && valid;
                valid = validateEmail(stepEl, 'obs_email') && valid;
                break;
            case 2:
                valid = validateRequired(stepEl, 'obs_lat') && valid;
                valid = validateRequired(stepEl, 'obs_lon') && valid;
                break;
            case 3:
                valid = validateRequired(stepEl, 'obs_genre') && valid;
                valid = validateRequired(stepEl, 'obs_espece') && valid;
                break;
            case 4:
                valid = validatePhotos() && valid;
                valid = validateRequired(stepEl, 'obs_date') && valid;
                break;
        }

        if (!valid) {
            // Vibration sur mobile si disponible
            if (navigator.vibrate) navigator.vibrate(200);
        }

        return valid;
    }

    function validateRequired(container, fieldId) {
        const field = document.getElementById(fieldId);
        if (!field || !field.value.trim()) {
            showFieldError(field, i18n.t('error_required'));
            return false;
        }
        return true;
    }

    function validateEmail(container, fieldId) {
        const field = document.getElementById(fieldId);
        if (!field || !field.value.trim()) {
            showFieldError(field, i18n.t('error_required'));
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value.trim())) {
            showFieldError(field, i18n.t('error_email'));
            return false;
        }
        return true;
    }

    function validatePhotos() {
        const photoInput = document.getElementById('obs_photos');
        if (!photoInput || photoInput.files.length === 0) {
            showToast(i18n.t('error_photo'), 'error');
            const upload = document.getElementById('photoUpload');
            if (upload) {
                upload.style.borderColor = 'var(--danger)';
                setTimeout(() => { upload.style.borderColor = ''; }, 3000);
            }
            return false;
        }
        return true;
    }

    function showFieldError(field, message) {
        if (!field) return;
        field.classList.add('error');
        
        // Supprimer un message d'erreur existant
        const existing = field.parentElement.querySelector('.error-msg');
        if (existing) existing.remove();
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-msg visible';
        errorDiv.textContent = message;
        field.parentElement.appendChild(errorDiv);
        
        // Focus sur le premier champ en erreur
        field.focus();

        // Retirer l'erreur quand on tape
        field.addEventListener('input', function handler() {
            field.classList.remove('error');
            const err = field.parentElement.querySelector('.error-msg');
            if (err) err.remove();
            field.removeEventListener('input', handler);
        }, { once: true });
    }

    // ══════════════════════════════════════════════════════════
    // UPLOAD PHOTOS & PREVIEW
    // ══════════════════════════════════════════════════════════

    const photoInput = document.getElementById('obs_photos');
    const photoPreview = document.getElementById('photoPreview');
    const photoPlaceholder = document.getElementById('photoPlaceholder');
    let selectedFiles = [];

    photoInput?.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        selectedFiles = [...selectedFiles, ...files];
        updatePhotoPreview();
    });

    function updatePhotoPreview() {
        if (!photoPreview) return;
        photoPreview.innerHTML = '';

        if (selectedFiles.length > 0 && photoPlaceholder) {
            photoPlaceholder.style.display = 'none';
        } else if (photoPlaceholder) {
            photoPlaceholder.style.display = 'block';
        }

        selectedFiles.forEach((file, idx) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const thumb = document.createElement('div');
                thumb.className = 'photo-thumb';
                thumb.innerHTML = `
                    <img src="${e.target.result}" alt="Photo ${idx + 1}">
                    <button type="button" class="remove-photo" data-idx="${idx}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                photoPreview.appendChild(thumb);

                // Supprimer une photo
                thumb.querySelector('.remove-photo').addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    selectedFiles.splice(idx, 1);
                    updatePhotoPreview();
                });
            };
            reader.readAsDataURL(file);
        });
    }

    // ══════════════════════════════════════════════════════════
    // SOUMISSION DU FORMULAIRE D'OBSERVATION
    // ══════════════════════════════════════════════════════════

    const observationForm = document.getElementById('observationForm');
    
    observationForm?.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateStep(4)) return;

        const submitBtn = observationForm.querySelector('.btn-submit');
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="spinner"></span>';
        submitBtn.disabled = true;

        // Collecter les données
        const observation = {
            nom: document.getElementById('obs_nom').value.trim(),
            prenom: document.getElementById('obs_prenom').value.trim(),
            email: document.getElementById('obs_email').value.trim(),
            latitude: document.getElementById('obs_lat').value,
            longitude: document.getElementById('obs_lon').value,
            genre: document.getElementById('obs_genre').value.trim(),
            espece: document.getElementById('obs_espece').value.trim(),
            nom_vernaculaire: document.getElementById('obs_vernaculaire').value.trim(),
            date_observation: document.getElementById('obs_date').value,
            profondeur: document.getElementById('obs_profondeur').value,
            notes: document.getElementById('obs_notes').value.trim(),
            timestamp: new Date().toISOString(),
            photos_count: selectedFiles.length,
        };

        // Sauvegarder localement
        saveObservation(observation);

        // Envoyer par email
        const emailSent = await sendObservationEmail(observation);

        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;

        if (emailSent) {
            showToast(i18n.t('toast_send_ok'), 'success');
        } else {
            // Fallback : ouvrir mailto
            openMailtoFallback(observation);
            showToast(i18n.t('toast_send_ok'), 'info');
        }

        // Afficher le message de succès
        observationForm.style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
    });

    // Bouton nouveau signalement
    document.getElementById('newObsBtn')?.addEventListener('click', () => {
        observationForm.reset();
        selectedFiles = [];
        updatePhotoPreview();
        observationForm.style.display = 'block';
        document.getElementById('successMessage').style.display = 'none';
        showStep(1);
        dateInput.value = new Date().toISOString().split('T')[0];
        if (marker && map) {
            map.removeLayer(marker);
            marker = null;
        }
    });

    // ══════════════════════════════════════════════════════════
    // ENVOI EMAIL (EmailJS ou Fallback mailto)
    // ══════════════════════════════════════════════════════════

    async function sendObservationEmail(obs) {
        // Tenter d'utiliser EmailJS si configuré
        // NOTE: Pour activer EmailJS, créez un compte sur https://www.emailjs.com/
        // et remplacez les ID ci-dessous
        const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
        const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
        const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

        if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID') {
            // EmailJS non configuré, utiliser le fallback
            return false;
        }

        try {
            await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                to_email: 'barrier_c@univ-corse.fr, MONNIER_B@univ-corse.fr',
                from_name: `${obs.prenom} ${obs.nom}`,
                from_email: obs.email,
                species: `${obs.genre} ${obs.espece}`,
                common_name: obs.nom_vernaculaire || '—',
                latitude: obs.latitude,
                longitude: obs.longitude,
                date: obs.date_observation,
                depth: obs.profondeur || '—',
                notes: obs.notes || '—',
                photos_count: obs.photos_count,
                google_maps_link: `https://www.google.com/maps?q=${obs.latitude},${obs.longitude}`,
            }, EMAILJS_PUBLIC_KEY);
            return true;
        } catch (err) {
            console.error('EmailJS error:', err);
            return false;
        }
    }

    function openMailtoFallback(obs) {
        const subject = encodeURIComponent(
            `[Alien Species Corse] Signalement: ${obs.genre} ${obs.espece}`
        );

        const body = encodeURIComponent(
            `=== SIGNALEMENT ESPÈCE INVASIVE ===\n\n` +
            `Observateur : ${obs.prenom} ${obs.nom}\n` +
            `Email : ${obs.email}\n\n` +
            `--- Espèce ---\n` +
            `Genre : ${obs.genre}\n` +
            `Espèce : ${obs.espece}\n` +
            `Nom vernaculaire : ${obs.nom_vernaculaire || '—'}\n\n` +
            `--- Localisation ---\n` +
            `Latitude : ${obs.latitude}\n` +
            `Longitude : ${obs.longitude}\n` +
            `Google Maps : https://www.google.com/maps?q=${obs.latitude},${obs.longitude}\n\n` +
            `--- Détails ---\n` +
            `Date d'observation : ${obs.date_observation}\n` +
            `Profondeur : ${obs.profondeur || '—'} m\n` +
            `Notes : ${obs.notes || '—'}\n` +
            `Photos : ${obs.photos_count} fichier(s) à joindre\n\n` +
            `⚠️ IMPORTANT : Veuillez joindre vos photos en pièce jointe à cet email.\n\n` +
            `--- Envoyé via l'application Alien Species Corse ---\n` +
            `Horodatage : ${obs.timestamp}`
        );

        const mailto = `mailto:barrier_c@univ-corse.fr,MONNIER_B@univ-corse.fr?subject=${subject}&body=${body}`;
        window.open(mailto, '_blank');
    }

    // ══════════════════════════════════════════════════════════
    // STOCKAGE LOCAL (Base de données observations)
    // ══════════════════════════════════════════════════════════

    function saveObservation(obs) {
        try {
            const stored = JSON.parse(localStorage.getItem('alien_observations') || '[]');
            stored.push(obs);
            localStorage.setItem('alien_observations', JSON.stringify(stored));
            console.log(`✅ Observation sauvegardée localement (#${stored.length})`);
        } catch (err) {
            console.error('Erreur sauvegarde locale:', err);
        }
    }

    function getObservations() {
        try {
            return JSON.parse(localStorage.getItem('alien_observations') || '[]');
        } catch {
            return [];
        }
    }

    // ══════════════════════════════════════════════════════════
    // FORMULAIRE D'INSCRIPTION
    // ══════════════════════════════════════════════════════════

    const registerForm = document.getElementById('registerForm');
    
    registerForm?.addEventListener('submit', (e) => {
        e.preventDefault();

        const nom = document.getElementById('reg_nom').value.trim();
        const prenom = document.getElementById('reg_prenom').value.trim();
        const email = document.getElementById('reg_email').value.trim();

        if (!nom || !prenom || !email) {
            showToast(i18n.t('error_required'), 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast(i18n.t('error_email'), 'error');
            return;
        }

        // Sauvegarder l'inscription localement
        try {
            const members = JSON.parse(localStorage.getItem('alien_members') || '[]');
            members.push({ nom, prenom, email, date: new Date().toISOString() });
            localStorage.setItem('alien_members', JSON.stringify(members));
        } catch (err) {
            console.error('Erreur sauvegarde membre:', err);
        }

        // Envoyer par mailto
        const subject = encodeURIComponent('[Alien Species Corse] Nouvelle inscription');
        const body = encodeURIComponent(
            `Nouvelle inscription au réseau Alien Species Corse :\n\n` +
            `Nom : ${nom}\nPrénom : ${prenom}\nEmail : ${email}\n\n` +
            `Date : ${new Date().toLocaleString()}`
        );
        
        // Ouvrir discrètement le mailto (ou via fetch si EmailJS configuré)
        const mailtoLink = `mailto:barrier_c@univ-corse.fr,MONNIER_B@univ-corse.fr?subject=${subject}&body=${body}`;
        
        // Créer un iframe invisible pour ouvrir le mailto sans quitter la page
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = mailtoLink;
        document.body.appendChild(iframe);
        setTimeout(() => document.body.removeChild(iframe), 1000);

        // Afficher le succès
        registerForm.style.display = 'none';
        document.getElementById('registerSuccess').style.display = 'block';
        showToast(i18n.t('toast_register_ok'), 'success');
    });

    // ══════════════════════════════════════════════════════════
    // NOTIFICATIONS TOAST
    // ══════════════════════════════════════════════════════════

    function showToast(message, type = 'info') {
        // Supprimer les toasts existants
        document.querySelectorAll('.toast').forEach(t => t.remove());

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        // Afficher avec animation
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        // Masquer après 4s
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }

    // Rendre showToast accessible globalement
    window.showToast = showToast;

    // ══════════════════════════════════════════════════════════
    // ANIMATIONS D'ENTRÉE (Intersection Observer)
    // ══════════════════════════════════════════════════════════

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Ajouter les animations aux sections
    document.querySelectorAll('.about-card, .section-title, .section-subtitle').forEach(el => {
        el.classList.add('fade-in');
        fadeObserver.observe(el);
    });

    // ══════════════════════════════════════════════════════════
    // SMOOTH SCROLL POUR LES ANCRES
    // ══════════════════════════════════════════════════════════

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const navHeight = document.getElementById('navbar')?.offsetHeight || 60;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
        });
    });

    // ══════════════════════════════════════════════════════════
    // LOG D'INITIALISATION
    // ══════════════════════════════════════════════════════════

    const storedObs = getObservations();
    console.log(`🐙 Réseau Alien Species Corse — Initialisé`);
    console.log(`📋 ${storedObs.length} observation(s) en base locale`);
    console.log(`🌍 Langue : ${i18n.lang}`);

});
