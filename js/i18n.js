/**
 * Basic Gym — Internationalization (i18n)
 * Supports: French (fr), English (en), Arabic (ar)
 * Includes wall quotes translations
 */
const I18N = {
  fr: {
    // Navigation
    'nav.logoMain': 'BASIC GYM',
    'nav.logoSub': 'STRONG & FIT',
    'nav.home': 'Accueil',
    'nav.services': 'Services',
    'nav.about': 'À Propos',
    'nav.contact': 'Contact',

    // Wall Quotes
    'quotes.quote1': 'Focus. Your body will thank you later',
    'quotes.quote2': 'Remember why you started',
    'quotes.quote3': 'Turn a bad day into a good workout',

    // Hero / Home
    'hero.locationBadge': 'JIJEL, ALGÉRIE',
    'hero.title1': 'BASIC GYM',
    'hero.title2': 'STRONG & FIT',
    'hero.desc': 'Salle de sport sérieuse. Horaires dédiés hommes/femmes. Équipement complet. Vestiaires et douches sur place.',
    'hero.rating': '4.8/5 · Avis locaux',
    'hero.ctaServices': 'Voir services & horaires',
    'hero.ctaContact': 'Nous contacter',
    'hero.maps': 'Ouvrir dans Maps',

    // Home Features
    'home.featuresTitle': 'Ce que nous offrons',
    'home.featuresSubtitle': 'Tout ce dont vous avez besoin pour un entraînement sérieux',
    'home.feature1.title': 'Musculation & Poids Libres',
    'home.feature1.desc': 'Zone complète : haltères, barres olympiques, racks, bancs, plateforme deadlift.',
    'home.feature2.title': 'Cardio & Conditionnement',
    'home.feature2.desc': 'Tapis de course, vélos, rameurs, air bikes, ski erg, battle ropes.',
    'home.feature3.title': 'Séances Femmes Dédiées',
    'home.feature3.desc': 'Créneaux dédiés aux femmes. Horaires actuels sur Instagram & Facebook.',
    'home.feature4.title': 'Vestiaires & Douches',
    'home.feature4.desc': 'Installations propres, séparées hommes/femmes. Serviettes non fournies.',

    // Home Schedule Preview
    'home.scheduleTitle': 'Structure des horaires',
    'home.scheduleSubtitle': 'Créneaux distincts hommes / femmes — détails complets sur la page Services',
    'home.scheduleMen': 'HOMMES',
    'home.scheduleWomen': 'FEMMES',
    'home.daySat': 'Samedi',
    'home.daySun': 'Dimanche',
    'home.dayMon': 'Lundi',
    'home.dayTue': 'Mardi',
    'home.dayWed': 'Mercredi',
    'home.dayThu': 'Jeudi',
    'home.dayFri': 'Vendredi',
    'home.closed': 'Fermé',

    // Shared schedule note (women)
    'schedule.womenNote': 'Horaires actuels partagés directement sur Instagram (@basic.gym.jijel) et Facebook.',

    // Home Preview Cards
    'home.previewServices.title': 'Services & Programmes',
    'home.previewServices.desc': 'Zones d\'entraînement et horaires complets hommes & femmes.',
    'home.previewAbout.title': 'À Propos & Galerie',
    'home.previewAbout.desc': 'Notre histoire, localisation, photos de la salle.',

    // Services Page
    'services.pageBadge': 'NOS SERVICES',
    'services.pageTitle': 'Services & Programmes',
    'services.pageSubtitle': 'Tout l\'équipement et l\'encadrement pour progresser sérieusement',
    'services.zonesTitle': 'Zones d\'entraînement',
    'services.areasSubtitle': 'Des espaces dédiés pour chaque type d\'entraînement',
    'services.zone1.title': 'Poids Libres & Force',
    'services.zone1.f1': 'Haltères, barres & disques',
    'services.zone1.f2': 'Racks à squat & bancs',
    'services.zone1.f3': 'Zone de pelouse synthétique',
    'services.zone2.title': 'Machines & Cardio',
    'services.zone2.f1': 'Machines de force à charge d\'assiettes',
    'services.zone2.f2': 'Stations câbles & isolation',
    'services.zone2.f3': 'Tapis de course & vélos fixes',
    'services.zone3.title': 'Séances Hommes & Femmes',
    'services.zone3.f1': 'Horaires d\'entraînement dédiés et séparés pour hommes et femmes',
    'services.zone3.f2': 'Horaires actuels partagés directement sur Instagram (@basic.gym.jijel) et Facebook',
    'services.zone4.title': 'Localisation & Actualités à Jijel',
    'services.zone4.f1': 'Situé à Jijel (Plus Code : RQC9+J8M)',
    'services.zone4.f2': 'Itinéraire Google Maps direct et réseaux sociaux pour les annonces',
    'services.coachingTitle': 'Coaching & Encadrement',
    'services.coachingSubtitle': 'Des programmes adaptés à votre niveau et vos objectifs',
    'services.coaching1.title': 'Coaching Personnalisé',
    'services.coaching1.desc': 'Programmation sur mesure, correction technique, suivi de progression, bilans réguliers.',
    'services.coaching1.cta': 'Demander un coach',
    'services.coaching2.title': 'Bilan Forme & Objectifs',
    'services.coaching2.desc': 'Évaluation composition corporelle, test force/endurance, définition objectifs réalistes.',
    'services.coaching2.cta': 'Réserver un bilan',
    'services.coaching3.title': 'Programmes Autonomes',
    'services.coaching3.desc': 'Fiches programmes affichées (Force, Hypertrophie, Perte de poids, Débutant).',
    'services.coaching3.cta': 'Voir les programmes',
    'services.membershipTitle': 'Formules d\'Abonnement',
    'services.membershipSubtitle': 'Tarifs à définir par le gérant — structure prête à l\'emploi',
    'services.plan1.name': 'Pass Mensuel',
    'services.plan1.f1': 'Accès illimité aux créneaux de votre catégorie',
    'services.plan1.f2': 'Toutes zones d\'entraînement',
    'services.plan1.f3': 'Vestiaires & douches',
    'services.plan1.f4': 'Programmes d\'entraînement affichés',
    'services.plan1.f5': 'Sans engagement long terme',
    'services.plan1.cta': 'S\'inscrire',
    'services.plan2.name': 'Pass Multi-Mois',
    'services.plan2.f1': 'Tout le Pass Mensuel',
    'services.plan2.f2': 'Tarif dégressif avantageux',
    'services.plan2.f3': 'Bilan forme offert à l\'inscription',
    'services.plan2.f4': '1 séance coaching / mois incluse',
    'services.plan2.f5': 'Réservation prioritaire aux cours',
    'services.plan2.cta': 'Choisir cette formule',
    'services.plan3.name': 'Pass Jour / Séance',
    'services.plan3.f1': 'Accès complet pour la journée',
    'services.plan3.f2': 'Idéal visiteurs occasionnels',
    'services.plan3.f3': 'Vestiaires & douches inclus',
    'services.plan3.f4': 'Aucun engagement',
    'services.plan3.f5': 'Achat direct sur place',
    'services.plan3.cta': 'Essayer une séance',
    'services.periodMonth': '/ mois',
    'services.periodMonths': '/ 3–12 mois',
    'services.periodSession': '/ séance',
    'services.badgePopular': 'Le plus populaire',
    'services.pricingNote': '* Tarifs indicatifs — Le gérant définira les prix exacts. Contactez-nous pour les offres actuelles.',
    'services.slotsTitle': 'Créneaux & Affluence',
    'services.scheduleSubtitle': 'Quand venir s\'entraîner selon vos préférences',
    'services.slot1.time': 'Matin — 06:00–10:00',
    'services.slot1.desc': 'Idéal pour débuter la journée. Affluence modérée. Meilleur créneau force.',
    'services.slot2.time': 'Midi — 12:00–14:00',
    'services.slot2.desc': 'Pause déjeuner efficace. Salle plus calme. Accès rapide aux machines.',
    'services.slot3.time': 'Après-midi — 16:30–19:00',
    'services.slot3.desc': 'Pic d\'affluence hommes. Ambiance motivante. Attente possible sur certains postes.',
    'services.slot4.time': 'Soir tard — 21:00–23:00',
    'services.slot4.desc': 'Plus calme. Idéal pour séances longues ou techniques. Éclairage tamisé.',
    'services.bigScheduleTitle': 'Horaires Hebdomadaires Complets',
    'services.bigScheduleSubtitle': 'Tous les jours de la semaine — créneaux hommes et femmes',
    'services.scheduleMenTitle': 'HOMMES',
    'services.scheduleWomenTitle': 'FEMMES',
    'services.daySat': 'Samedi',
    'services.daySun': 'Dimanche',
    'services.dayMon': 'Lundi',
    'services.dayTue': 'Mardi',
    'services.dayWed': 'Mercredi',
    'services.dayThu': 'Jeudi',
    'services.dayFri': 'Vendredi',
    'services.closed': 'Fermé',

    // About Page
    'about.pageBadge': 'NOTRE HISTOIRE',
    'about.pageTitle': 'À Propos de Basic Gym',
    'about.pageSubtitle': 'Une salle ancrée à Jijel, construite pour l\'essentiel : l\'effort, la constance, le résultat',
    'about.storyTitle': 'Notre Histoire',
    'about.storyP1': 'Basic Gym est né d\'une conviction simple : à Jijel, il manquait un lieu d\'entraînement sérieux, sans superflu, où l\'on vient pour travailler — pas pour se montrer. Pas de gadgets marketing, pas de frais cachés, pas de machines inutiles qui prennent la poussière.',
    'about.storyP2': 'Située à côté de la Rue des Frères Mekideche, au cœur de Jijel (Plus Code : RQC9+J8M), la salle ouvre ses portes de 6h du matin à 23h le soir, six jours sur sept. Que vous soyez lève-tôt avant le travail, travailleur de nuit, ou entre deux rendez-vous, vous trouverez toujours un créneau. Le vendredi, horaires continus 6h–11h30 et 16h30–23h.',
    'about.storyP3': 'Nous avons voulu un endroit brut, fonctionnel, où l\'équipement est choisi pour son efficacité prouvée. Les vestiaires et douches sur place, séparés hommes/femmes, permettent d\'enchaîner directement vers vos obligations. L\'ambiance est studieuse, respectueuse, propice à la progression.',
    'about.statHours': 'Amplitude quotidienne',
    'about.statSeparate': 'Espaces séparés',
    'about.statFacilities': 'Vestiaires & Douches',
    'about.statLocation': 'Jijel Centre',
    'about.mapTitle': 'Trouver Basic Gym Jijel',
    'about.mapSubtitle': 'Nous sommes situés au cœur de Jijel, facilement accessibles en voiture ou à pied.',
    'about.mapLocationLine': 'Près de la Rue des Frères Mekideche • Centre-ville de Jijel (Le Marché) • Plus Code : RQC9+J8M',
    'about.mapAddress': 'Près de la Rue des Frères Mekideche, Centre-ville de Jijel (Le Marché) • Plus Code : RQC9+J8M',
    'about.mapNote': 'À proximité de la Rue des Frères Mekideche, au cœur de Jijel.',
    'about.galleryTitle': 'Galerie — Basic Gym Jijel',
    'about.gallerySubtitle': 'Photos réelles de la salle — cliquez pour agrandir',
    'about.gallery1': 'Plate-Loaded Strength Machines',
    'about.gallery2': 'Squat Rack & Turf Zone',
    'about.gallery3': 'Gym Entrance & Branding',
    'about.gallery4': 'Cable & Isolation Machine',
    'about.gallery5': 'Dumbbells & Treadmills',
    'about.gallery6': 'Strength Machines & Training Floor',
    'about.ctaTitle': 'Prêt à Commencer ?',
    'about.ctaDesc': 'Venez visiter, testez une séance, ou inscrivez-vous directement.',
    'about.ctaBtn': 'Contact / Inscription',

    // Contact Page
    'contact.pageBadge': 'CONTACT & HORAIRES',
    'contact.pageTitle': 'Contact & Horaires Complets',
    'contact.pageSubtitle': 'Localisation, tableaux détaillés hommes/femmes, réseaux sociaux',
    'contact.locationTitle': 'Notre Adresse',
    'contact.addressLine1': 'Basic Gym Jijel',
    'contact.addressLine2': 'À côté de la Rue des Frères Mekideche, Centre-ville de Jijel (Le Marché) • Plus Code : <strong>RQC9+J8M</strong>',
    'contact.addressLine3': 'Jijel, Algérie',
    'contact.openMaps': 'Ouvrir dans Google Maps',
    'contact.scheduleTitle': 'Horaires Complets — Hommes & Femmes',
    'contact.tabMen': 'HOMMES',
    'contact.tabWomen': 'FEMMES',
    'contact.tableDay': 'Jour',
    'contact.tableHours': 'Horaires',
    'contact.tableType': 'Type',
    'contact.daySat': 'Samedi',
    'contact.daySun': 'Dimanche',
    'contact.dayMon': 'Lundi',
    'contact.dayTue': 'Mardi',
    'contact.dayWed': 'Mercredi',
    'contact.dayThu': 'Jeudi',
    'contact.dayFri': 'Vendredi',
    'contact.typeSplit': 'Deux créneaux',
    'contact.typeNonstop': 'Non-stop',
    'contact.typeSingle': 'Créneau unique',
    'contact.typeClosed': '—',
    'contact.closed': 'Fermé',
    'contact.scheduleNote': 'Fermeture annuelle : 1 semaine en août (dates communiquées sur place et réseaux sociaux). Horaires sujets à modification pour jours fériés.',
    'contact.contactsTitle': 'Nous Contacter',
    'contact.contactsSubtitle': 'Trois façons simples de nous rejoindre — choisissez la vôtre',
    'contact.instagramLabel': 'Instagram',
    'contact.facebookLabel': 'Facebook',
    'contact.mapsLabel': 'Google Maps',
    'contact.mapsValue': 'Rue des Frères Mekideche • RQC9+J8M',
    'contact.phoneLabel': 'Téléphone / WhatsApp',
    'contact.emailLabel': 'Email',
    'contact.contactsNote': '* Remplacez les numéros et email par vos vrais contacts dans le code HTML.',

    // Footer
    'footer.tagline': 'Jijel, Algérie — Entraînement sérieux, sans compromis.',
    'footer.navTitle': 'Navigation',
    'footer.infoTitle': 'Informations',
    'footer.address': 'Rue des Frères Mekideche • Centre-ville de Jijel (Le Marché) • Plus Code : RQC9+J8M',
    'footer.hours': 'Hommes: 6h-23h (sam-ven) | Femmes: horaires sur Instagram & Facebook',
    'footer.socialTitle': 'Suivez-nous',
    'footer.copyright': '© 2025 Basic Gym Jijel. Tous droits réservés.',

    // Validation Messages
    'validation.required': 'Ce champ est requis',
    'validation.email': 'Format d\'email invalide',
    'validation.phone': 'Numéro de téléphone invalide',
    'validation.consent': 'Vous devez accepter pour continuer',
    'validation.category': 'Veuillez choisir une catégorie'
  },

  en: {
    // Navigation
    'nav.logoMain': 'BASIC GYM',
    'nav.logoSub': 'STRONG & FIT',
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',

    // Wall Quotes
    'quotes.quote1': 'Focus. Your body will thank you later',
    'quotes.quote2': 'Remember why you started',
    'quotes.quote3': 'Turn a bad day into a good workout',

    // Hero / Home
    'hero.locationBadge': 'JIJEL, ALGERIA',
    'hero.title1': 'BASIC GYM',
    'hero.title2': 'STRONG & FIT',
    'hero.desc': 'Serious gym. Dedicated men/women schedules. Full equipment. On-site lockers & showers.',
    'hero.rating': '4.8/5 · Local reviews',
    'hero.ctaServices': 'View Services & Hours',
    'hero.ctaContact': 'Contact Us',
    'hero.maps': 'Open in Maps',

    // Home Features
    'home.featuresTitle': 'What We Offer',
    'home.featuresSubtitle': 'Everything you need for serious training',
    'home.feature1.title': 'Strength & Free Weights',
    'home.feature1.desc': 'Complete zone: dumbbells, Olympic bars, racks, benches, deadlift platform.',
    'home.feature2.title': 'Cardio & Conditioning',
    'home.feature2.desc': 'Treadmills, bikes, rowers, air bikes, ski erg, battle ropes.',
    'home.feature3.title': 'Dedicated Women\'s Sessions',
    'home.feature3.desc': 'Dedicated women\'s slots. Current timetables on Instagram & Facebook.',
    'home.feature4.title': 'Lockers & Showers',
    'home.feature4.desc': 'Clean facilities, separated men/women. Towels not provided.',

    // Home Schedule Preview
    'home.scheduleTitle': 'Schedule Structure',
    'home.scheduleSubtitle': 'Separate men/women slots — full details on Services page',
    'home.scheduleMen': 'MEN',
    'home.scheduleWomen': 'WOMEN',
    'home.daySat': 'Saturday',
    'home.daySun': 'Sunday',
    'home.dayMon': 'Monday',
    'home.dayTue': 'Tuesday',
    'home.dayWed': 'Wednesday',
    'home.dayThu': 'Thursday',
    'home.dayFri': 'Friday',
    'home.closed': 'Closed',

    // Shared schedule note (women)
    'schedule.womenNote': 'Current timetables shared directly on Instagram (@basic.gym.jijel) and Facebook.',

    // Home Preview Cards
    'home.previewServices.title': 'Services & Programs',
    'home.previewServices.desc': 'Training zones and full men & women schedule.',
    'home.previewAbout.title': 'About & Gallery',
    'home.previewAbout.desc': 'Our story, location, gym photos.',

    // Services Page
    'services.pageBadge': 'OUR SERVICES',
    'services.pageTitle': 'Services & Programs',
    'services.pageSubtitle': 'All the equipment and guidance to progress seriously',
    'services.zonesTitle': 'Training Zones',
    'services.areasSubtitle': 'Dedicated spaces for every type of training',
    'services.zone1.title': 'Free Weights & Strength',
    'services.zone1.f1': 'Dumbbells, barbells & plates',
    'services.zone1.f2': 'Squat racks & benches',
    'services.zone1.f3': 'Synthetic turf zone',
    'services.zone2.title': 'Machines & Cardio',
    'services.zone2.f1': 'Plate-loaded strength machines',
    'services.zone2.f2': 'Cable & isolation stations',
    'services.zone2.f3': 'Treadmills & stationary bikes',
    'services.zone3.title': 'Men\'s & Women\'s Sessions',
    'services.zone3.f1': 'Dedicated, separate training schedules for men and women',
    'services.zone3.f2': 'Current timetables shared directly on Instagram (@basic.gym.jijel) and Facebook',
    'services.zone4.title': 'Jijel Location & Updates',
    'services.zone4.f1': 'Located in Jijel (Plus Code: RQC9+J8M)',
    'services.zone4.f2': 'Direct Google Maps directions and social channels for announcements',
    'services.coachingTitle': 'Coaching & Guidance',
    'services.coachingSubtitle': 'Programs adapted to your level and goals',
    'services.coaching1.title': 'Personal Coaching',
    'services.coaching1.desc': 'Custom programming, technique correction, progress tracking, regular assessments.',
    'services.coaching1.cta': 'Request a Coach',
    'services.coaching2.title': 'Fitness Assessment & Goals',
    'services.coaching2.desc': 'Body composition analysis, strength/endurance testing, realistic goal setting.',
    'services.coaching2.cta': 'Book Assessment',
    'services.coaching3.title': 'Self-Guided Programs',
    'services.coaching3.desc': 'Program sheets displayed (Strength, Hypertrophy, Fat Loss, Beginner).',
    'services.coaching3.cta': 'View Programs',
    'services.membershipTitle': 'Membership Plans',
    'services.membershipSubtitle': 'Prices set by manager — structure ready to use',
    'services.plan1.name': 'Monthly Pass',
    'services.plan1.f1': 'Unlimited access to your category slots',
    'services.plan1.f2': 'All training zones',
    'services.plan1.f3': 'Lockers & showers',
    'services.plan1.f4': 'Displayed workout programs',
    'services.plan1.f5': 'No long-term commitment',
    'services.plan1.cta': 'Sign Up',
    'services.plan2.name': 'Multi-Month Pass',
    'services.plan2.f1': 'Everything in Monthly Pass',
    'services.plan2.f2': 'Discounted recurring rate',
    'services.plan2.f3': 'Free fitness assessment on signup',
    'services.plan2.f4': '1 coaching session / month included',
    'services.plan2.f5': 'Priority class booking',
    'services.plan2.cta': 'Choose This Plan',
    'services.plan3.name': 'Day / Session Pass',
    'services.plan3.f1': 'Full day access',
    'services.plan3.f2': 'Ideal for occasional visitors',
    'services.plan3.f3': 'Lockers & showers included',
    'services.plan3.f4': 'No commitment',
    'services.plan3.f5': 'Purchase on-site',
    'services.plan3.cta': 'Try a Session',
    'services.periodMonth': '/ month',
    'services.periodMonths': '/ 3–12 months',
    'services.periodSession': '/ session',
    'services.badgePopular': 'Most Popular',
    'services.pricingNote': '* Indicative prices — Manager sets exact rates. Contact us for current offers.',
    'services.slotsTitle': 'Time Slots & Crowd Levels',
    'services.scheduleSubtitle': 'When to come train according to your preferences',
    'services.slot1.time': 'Morning — 06:00–10:00',
    'services.slot1.desc': 'Best to start the day. Moderate crowd. Optimal strength slot.',
    'services.slot2.time': 'Midday — 12:00–14:00',
    'services.slot2.desc': 'Efficient lunch break. Quieter gym. Quick machine access.',
    'services.slot3.time': 'Afternoon — 16:30–19:00',
    'services.slot3.desc': 'Men\'s peak hours. Motivating vibe. Possible wait on some stations.',
    'services.slot4.time': 'Late Evening — 21:00–23:00',
    'services.slot4.desc': 'Quieter. Ideal for long or technical sessions. Dimmed lighting.',
    'services.bigScheduleTitle': 'Weekly Schedule — Full Details',
    'services.bigScheduleSubtitle': 'Every day of the week — men and women slots',
    'services.scheduleMenTitle': 'MEN',
    'services.scheduleWomenTitle': 'WOMEN',
    'services.daySat': 'Saturday',
    'services.daySun': 'Sunday',
    'services.dayMon': 'Monday',
    'services.dayTue': 'Tuesday',
    'services.dayWed': 'Wednesday',
    'services.dayThu': 'Thursday',
    'services.dayFri': 'Friday',
    'services.closed': 'Closed',

    // About Page
    'about.pageBadge': 'OUR STORY',
    'about.pageTitle': 'About Basic Gym',
    'about.pageSubtitle': 'A gym rooted in Jijel, built for the essentials: effort, consistency, results',
    'about.storyTitle': 'Our Story',
    'about.storyP1': 'Basic Gym was born from a simple conviction: Jijel lacked a serious, no-frills training place where you come to work — not to pose. No marketing gimmicks, no hidden fees, no useless machines gathering dust.',
    'about.storyP2': 'Located next to Rue des Frères Mekideche, in the heart of Jijel (Plus Code: RQC9+J8M), the gym opens from 6 AM to 11 PM, six days a week. Whether you\'re an early riser before work, night shift worker, or between appointments, you\'ll always find a slot. Friday: continuous 6–11:30 AM and 4:30–11 PM.',
    'about.storyP3': 'We wanted a raw, functional space where equipment is chosen for proven effectiveness. On-site lockers and showers, separated men/women, let you head straight to your obligations. The atmosphere is studious, respectful, conducive to progress.',
    'about.statHours': 'Daily Range',
    'about.statSeparate': 'Separate Spaces',
    'about.statFacilities': 'Lockers & Showers',
    'about.statLocation': 'Central Jijel',
    'about.mapTitle': 'Find Basic Gym Jijel',
    'about.mapSubtitle': 'We are located in the heart of Jijel, easily accessible by car or on foot.',
    'about.mapLocationLine': 'Near Rue des Frères Mekideche • Downtown Jijel (Le Marché) • Plus Code: RQC9+J8M',
    'about.mapAddress': 'Near Rue des Frères Mekideche, Downtown Jijel (Le Marché) • Plus Code: RQC9+J8M',
    'about.mapNote': 'Next to Rue des Frères Mekideche, in the heart of Jijel.',
    'about.galleryTitle': 'Gallery — Basic Gym Jijel',
    'about.gallerySubtitle': 'Real photos of the gym — click to enlarge',
    'about.gallery1': 'Plate-Loaded Strength Machines',
    'about.gallery2': 'Squat Rack & Turf Zone',
    'about.gallery3': 'Gym Entrance & Branding',
    'about.gallery4': 'Cable & Isolation Machine',
    'about.gallery5': 'Dumbbells & Treadmills',
    'about.gallery6': 'Strength Machines & Training Floor',
    'about.ctaTitle': 'Ready to Start?',
    'about.ctaDesc': 'Visit us, try a session, or sign up directly.',
    'about.ctaBtn': 'Contact / Sign Up',

    // Contact Page
    'contact.pageBadge': 'CONTACT & SCHEDULE',
    'contact.pageTitle': 'Contact & Full Schedule',
    'contact.pageSubtitle': 'Location, detailed men/women tables, social links',
    'contact.locationTitle': 'Our Address',
    'contact.addressLine1': 'Basic Gym Jijel',
    'contact.addressLine2': 'Next to Rue des Frères Mekideche, Downtown Jijel (Le Marché) • Plus Code: <strong>RQC9+J8M</strong>',
    'contact.addressLine3': 'Jijel, Algeria',
    'contact.openMaps': 'Open in Google Maps',
    'contact.scheduleTitle': 'Full Schedule — Men & Women',
    'contact.tabMen': 'MEN',
    'contact.tabWomen': 'WOMEN',
    'contact.tableDay': 'Day',
    'contact.tableHours': 'Hours',
    'contact.tableType': 'Type',
    'contact.daySat': 'Saturday',
    'contact.daySun': 'Sunday',
    'contact.dayMon': 'Monday',
    'contact.dayTue': 'Tuesday',
    'contact.dayWed': 'Wednesday',
    'contact.dayThu': 'Thursday',
    'contact.dayFri': 'Friday',
    'contact.typeSplit': 'Two slots',
    'contact.typeNonstop': 'Non-stop',
    'contact.typeSingle': 'Single slot',
    'contact.typeClosed': '—',
    'contact.closed': 'Closed',
    'contact.scheduleNote': 'Annual closure: 1 week in August (dates announced on-site & social media). Hours subject to change for public holidays.',
    'contact.contactsTitle': 'Contact Us',
    'contact.contactsSubtitle': 'Three ways to reach us — choose yours',
    'contact.instagramLabel': 'Instagram',
    'contact.facebookLabel': 'Facebook',
    'contact.mapsLabel': 'Google Maps',
    'contact.mapsValue': 'Rue des Frères Mekideche • RQC9+J8M',
    'contact.phoneLabel': 'Phone / WhatsApp',
    'contact.emailLabel': 'Email',
    'contact.contactsNote': '* Replace phone numbers and email with your real contacts in the HTML code.',

    // Footer
    'footer.tagline': 'Jijel, Algeria — Serious training, no compromise.',
    'footer.navTitle': 'Navigation',
    'footer.infoTitle': 'Information',
    'footer.address': 'Rue des Frères Mekideche • Downtown Jijel (Le Marché) • Plus Code: RQC9+J8M',
    'footer.hours': 'Men: 6am-11pm (Sat-Fri) | Women: timetables on Instagram & Facebook',
    'footer.socialTitle': 'Follow Us',
    'footer.copyright': '© 2025 Basic Gym Jijel. All rights reserved.',

    // Validation Messages
    'validation.required': 'This field is required',
    'validation.email': 'Invalid email format',
    'validation.phone': 'Invalid phone number',
    'validation.consent': 'You must agree to continue',
    'validation.category': 'Please choose a category'
  },

  ar: {
    // Navigation
    'nav.logoMain': 'BASIC GYM',
    'nav.logoSub': 'STRONG & FIT',
    'nav.home': 'الرئيسية',
    'nav.services': 'خدماتنا',
    'nav.about': 'من نحن',
    'nav.contact': 'اتصل بنا',

    // Wall Quotes
    'quotes.quote1': 'ركز. جسدك سيشكرك لاحقاً',
    'quotes.quote2': 'تذكر لماذا بدأت',
    'quotes.quote3': 'حول يوماً سيئاً إلى تمرين جيد',

    // Hero / Home
    'hero.locationBadge': 'جيجل، الجزائر',
    'hero.title1': 'BASIC GYM',
    'hero.title2': 'STRONG & FIT',
    'hero.desc': 'نادي جاد. جداول مخصصة للرجال/النساء. معدات كاملة. غرف تغيير ودوش في الموقع.',
    'hero.rating': '٤.٨/٥ · تقييمات محلية',
    'hero.ctaServices': 'عرض الخدمات والمواعيد',
    'hero.ctaContact': 'تواصل معنا',
    'hero.maps': 'افتح في الخرائط',

    // Home Features
    'home.featuresTitle': 'ما نقدمه',
    'home.featuresSubtitle': 'كل ما تحتاجه لتدريب جاد',
    'home.feature1.title': 'القوة والأوزان الحرة',
    'home.feature1.desc': 'منطقة كاملة: دمبلز، قضبان أولمبية، رفوف، مقاعد، منصة رافعة الميت.',
    'home.feature2.title': 'القلب والتكييف',
    'home.feature2.desc': 'أجهزة جري، دراجات، مجداف، دراجات هوائية، سكي إرج، حبال معركة.',
    'home.feature3.title': 'حصص مخصصة للنساء',
    'home.feature3.desc': 'فترات مخصصة للنساء. المواعيد الحالية على إنستغرام وفيسبوك.',
    'home.feature4.title': 'غرف تغيير ودوش',
    'home.feature4.desc': 'مرافق نظيفة، منفصلة للرجال/النساء. المناشف غير مقدمة.',

    // Home Schedule Preview
    'home.scheduleTitle': 'هيكل الجدول',
    'home.scheduleSubtitle': 'فترات منفصلة للرجال/النساء — التفاصيل الكاملة في صفحة الخدمات',
    'home.scheduleMen': 'الرجال',
    'home.scheduleWomen': 'النساء',
    'home.daySat': 'السبت',
    'home.daySun': 'الأحد',
    'home.dayMon': 'الإثنين',
    'home.dayTue': 'الثلاثاء',
    'home.dayWed': 'الأربعاء',
    'home.dayThu': 'الخميس',
    'home.dayFri': 'الجمعة',
    'home.closed': 'مغلق',

    // Shared schedule note (women)
    'schedule.womenNote': 'المواعيد الحالية تُشارك مباشرة على إنستغرام (@basic.gym.jijel) وفيسبوك.',

    // Home Preview Cards
    'home.previewServices.title': 'الخدمات والبرامج',
    'home.previewServices.desc': 'مناطق التدريب وجدول مواعيد الرجال والنساء الكامل.',
    'home.previewAbout.title': 'من نحن والمعرض',
    'home.previewAbout.desc': 'قصتنا، الموقع، صور النادي.',

    // Services Page
    'services.pageBadge': 'خدماتنا',
    'services.pageTitle': 'الخدمات والبرامج',
    'services.pageSubtitle': 'كل المعدات والإشراف للتقدم بجدية',
    'services.zonesTitle': 'مناطق التدريب',
    'services.areasSubtitle': 'مساحات مخصصة لكل نوع من التدريب',
    'services.zone1.title': 'الأوزان الحرة والقوة',
    'services.zone1.f1': 'دمبلز وقضبان وأقراص',
    'services.zone1.f2': 'رفوف القرفصاء والمقاعد',
    'services.zone1.f3': 'منطقة العشب الصناعي',
    'services.zone2.title': 'الآلات والقلب',
    'services.zone2.f1': 'آلات قوة بأوزان الأطباق',
    'services.zone2.f2': 'محطات الكابلات والعزل',
    'services.zone2.f3': 'أجهزة المشي والدراجات الثابتة',
    'services.zone3.title': 'حصص الرجال والنساء',
    'services.zone3.f1': 'جداول تدريب مخصصة ومنفصلة للرجال والنساء',
    'services.zone3.f2': 'المواعيد الحالية تُشارك مباشرة على إنستغرام (@basic.gym.jijel) وفيسبوك',
    'services.zone4.title': 'موقع جيجل والتحديثات',
    'services.zone4.f1': 'يقع في جيجل (رمز الموقع: RQC9+J8M)',
    'services.zone4.f2': 'اتجاهات مباشرة على خرائط جوجل وقنوات التواصل الاجتماعي للإعلانات',
    'services.coachingTitle': 'التدريب والإشراف',
    'services.coachingSubtitle': 'برامج مصممة لمستواك وأهدافك',
    'services.coaching1.title': 'تدريب شخصي',
    'services.coaching1.desc': 'برمجة مخصصة، تصحيح تقنية، متابعة تقدم، تقييمات دورية.',
    'services.coaching1.cta': 'طلب مدرب',
    'services.coaching2.title': 'تقييم لياقة وأهداف',
    'services.coaching2.desc': 'تحليل تركيب الجسم، اختبار قوة/تحمل، تحديد أهداف واقعية.',
    'services.coaching2.cta': 'حجز تقييم',
    'services.coaching3.title': 'برامج ذاتية التوجيه',
    'services.coaching3.desc': 'بطاقات برامج معروضة (قوة، تضخيم، خسارة دهون، مبتدئ).',
    'services.coaching3.cta': 'عرض البرامج',
    'services.membershipTitle': 'باقات الاشتراك',
    'services.membershipSubtitle': 'الأسعار يحددها المدير — هيكل جاهز للاستخدام',
    'services.plan1.name': 'باقة شهرية',
    'services.plan1.f1': 'وصول غير محدود لفترات فئتك',
    'services.plan1.f2': 'جميع مناطق التدريب',
    'services.plan1.f3': 'غرف تغيير ودوش',
    'services.plan1.f4': 'برامج تدريب معروضة',
    'services.plan1.f5': 'بدون التزام طويل الأمد',
    'services.plan1.cta': 'اشترك الآن',
    'services.plan2.name': 'باقة متعددة الأشهر',
    'services.plan2.f1': 'كل ميزات الباقة الشهرية',
    'services.plan2.f2': 'سعر متكرر مخفض',
    'services.plan2.f3': 'تقييم لياقة مجاني عند التسجيل',
    'services.plan2.f4': 'جلسة تدريب/شهر مشمولة',
    'services.plan2.f5': 'حجز أولوي للحصص',
    'services.plan2.cta': 'اختر هذه الباقة',
    'services.plan3.name': 'باقة يوم / حصة',
    'services.plan3.f1': 'وصول كامل لليوم',
    'services.plan3.f2': 'مثالي للزوار العرضيين',
    'services.plan3.f3': 'غرف تغيير ودوش مشمولة',
    'services.plan3.f4': 'بدون التزام',
    'services.plan3.f5': 'شراء في الموقع',
    'services.plan3.cta': 'جرب حصة',
    'services.periodMonth': '/ شهر',
    'services.periodMonths': '/ ٣–١٢ شهر',
    'services.periodSession': '/ حصة',
    'services.badgePopular': 'الأكثر طلباً',
    'services.pricingNote': '* أسعار تقريبية — المدير يحدد الأسعار الدقيقة. تواصل معنا للعروض الحالية.',
    'services.slotsTitle': 'الفترات والازدحام',
    'services.scheduleSubtitle': 'متى تأتي للتدريب حسب تفضيلاتك',
    'services.slot1.time': 'صباحاً — ٠٦:٠٠–١٠:٠٠',
    'services.slot1.desc': 'مثالي لبدء اليوم. ازدحام معتدل. أفضل فترة للقوة.',
    'services.slot2.time': 'ظهراً — ١٢:٠٠–١٤:٠٠',
    'services.slot2.desc': 'استراحة غداء فعالة. صالة أهدأ. وصول سريع للأجهزة.',
    'services.slot3.time': 'بعد الظهر — ١٦:٣٠–١٩:٠٠',
    'services.slot3.desc': 'ساعات ذروة الرجال. أجواء محفزة. انتظار محتمل على بعض الأجهزة.',
    'services.slot4.time': 'مساء متأخر — ٢١:٠٠–٢٣:٠٠',
    'services.slot4.desc': 'أكثر هدوءاً. مثالي للجلسات الطويلة أو التقنية. إضاءة خافتة.',
    'services.bigScheduleTitle': 'الجدول الأسبوعي الكامل',
    'services.bigScheduleSubtitle': 'كل أيام الأسبوع — فترات رجال ونساء',
    'services.scheduleMenTitle': 'الرجال',
    'services.scheduleWomenTitle': 'النساء',
    'services.daySat': 'السبت',
    'services.daySun': 'الأحد',
    'services.dayMon': 'الإثنين',
    'services.dayTue': 'الثلاثاء',
    'services.dayWed': 'الأربعاء',
    'services.dayThu': 'الخميس',
    'services.dayFri': 'الجمعة',
    'services.closed': 'مغلق',

    // About Page
    'about.pageBadge': 'قصتنا',
    'about.pageTitle': 'من نحن — Basic Gym',
    'about.pageSubtitle': 'نادي متجذر في جيجل، صُنع للجوهر: الجهد، الاستمرارية، النتيجة',
    'about.storyTitle': 'قصتنا',
    'about.storyP1': 'وُلد Basic Gym من قناعة بسيطة: تفتقر جيجل لمكان تدريب جاد بلا كماليات، تأتي إليه للعمل — لا للظهور. لا حيل تسويقية، لا رسوم مخفية، لا آلات عديمة الفائدة تجمع الغبار.',
    'about.storyP2': 'يقع بجانب شارع الإخوة مقيدش، في قلب جيجل (رمز بلس: RQC9+J8M)، يفتح النادي من ٦ صباحاً إلى ١١ مساءً، ستة أيام أسبوعياً. سواء كنت مبكراً قبل العمل، عاملاً ليلاً، أو بين مواعيد، ستجد دائماً فترة. الجمعة: فترات مستمرة ٦–١١:٣٠ و ٤:٣٠–١١.',
    'about.storyP3': 'أردنا مكاناً خاماً، وظيفياً، تُختار معداته لفعاليتها المثبتة. غرف التغيير والدوش في الموقع، منفصلة رجال/نساء، تتيح التوجه مباشرة للالتزامات. الأجواء دراسية، محترمة، محفزة للتقدم.',
    'about.statHours': 'نطاق يومي',
    'about.statSeparate': 'مساحات منفصلة',
    'about.statFacilities': 'غرف تغيير ودوش',
    'about.statLocation': 'وسط جيجل',
    'about.mapTitle': 'إيجاد Basic Gym جيجل',
    'about.mapSubtitle': 'نحن موجودون في قلب جيجل، سهل الوصول بالسيارة أو سيراً على الأقدام.',
    'about.mapLocationLine': 'بجانب شارع الإخوة مقيدش • وسط مدينة جيجل (المارشي) • رمز الموقع: RQC9+J8M',
    'about.mapAddress': 'بجانب شارع الإخوة مقيدش، وسط مدينة جيجل (المارشي) • رمز الموقع: RQC9+J8M',
    'about.mapNote': 'بجانب شارع الإخوة مقيدش، في قلب جيجل.',
    'about.galleryTitle': 'معرض الصور — Basic Gym جيجل',
    'about.gallerySubtitle': 'صور حقيقية للنادي — اضغط للتكبير',
    'about.gallery1': 'أجهزة القوة بالأوزان الحرة',
    'about.gallery2': 'قفص القرفصاء ومساحة العشب',
    'about.gallery3': 'مدخل النادي والهوية البصرية',
    'about.gallery4': 'جهاز الكابل والعزل',
    'about.gallery5': 'الدمبل وأجهزة المشي',
    'about.gallery6': 'أجهزة القوة وقاعة التدريب',
    'about.ctaTitle': 'مستعد للبدء؟',
    'about.ctaDesc': 'زر النادي، جرب حصة، أو سجل مباشرة.',
    'about.ctaBtn': 'تواصل / سجل',

    // Contact Page
    'contact.pageBadge': 'اتصل وجدول',
    'contact.pageTitle': 'اتصل بنا والجدول الكامل',
    'contact.pageSubtitle': 'الموقع، جداول مفصلة رجال/نساء، شبكة التواصل',
    'contact.locationTitle': 'عنواننا',
    'contact.addressLine1': 'Basic Gym جيجل',
    'contact.addressLine2': 'بجانب شارع الإخوة مقيدش، وسط مدينة جيجل (المارشي) • رمز الموقع: <strong>RQC9+J8M</strong>',
    'contact.addressLine3': 'جيجل، الجزائر',
    'contact.openMaps': 'افتح في خرائط جوجل',
    'contact.scheduleTitle': 'الجدول الكامل — رجال ونساء',
    'contact.tabMen': 'الرجال',
    'contact.tabWomen': 'النساء',
    'contact.tableDay': 'اليوم',
    'contact.tableHours': 'الساعات',
    'contact.tableType': 'النوع',
    'contact.daySat': 'السبت',
    'contact.daySun': 'الأحد',
    'contact.dayMon': 'الإثنين',
    'contact.dayTue': 'الثلاثاء',
    'contact.dayWed': 'الأربعاء',
    'contact.dayThu': 'الخميس',
    'contact.dayFri': 'الجمعة',
    'contact.typeSplit': 'فترتان',
    'contact.typeNonstop': 'مستمر',
    'contact.typeSingle': 'فترة واحدة',
    'contact.typeClosed': '—',
    'contact.closed': 'مغلق',
    'contact.scheduleNote': 'إغلاق سنوي: أسبوع في أغسطس (التواريخ تعلن في الموقع والشبكات). الساعات قابلة للتعديل للأعياد.',
    'contact.contactsTitle': 'تواصل معنا',
    'contact.contactsSubtitle': 'ثلاث طرق بسيطة للوصول إلينا — اختر طريقتك',
    'contact.instagramLabel': 'إنستغرام',
    'contact.facebookLabel': 'فيسبوك',
    'contact.mapsLabel': 'خرائط جوجل',
    'contact.mapsValue': 'شارع الإخوة مقيدش • RQC9+J8M',
    'contact.phoneLabel': 'هاتف / واتساب',
    'contact.emailLabel': 'بريد إلكتروني',
    'contact.contactsNote': '* استبدل أرقام الهواتف والبريد الإلكتروني ببياناتك الحقيقية في كود HTML.',

    // Footer
    'footer.tagline': 'جيجل، الجزائر — تدريب جاد، لا مساومة.',
    'footer.navTitle': 'التنقل',
    'footer.infoTitle': 'معلومات',
    'footer.address': 'شارع الإخوة مقيدش • وسط مدينة جيجل (المارشي) • رمز الموقع: RQC9+J8M',
    'footer.hours': 'رجال: ٦-٢٣ (سبت-جمعة) | نساء: المواعيد على إنستغرام وفيسبوك',
    'footer.socialTitle': 'تابعنا',
    'footer.copyright': '© ٢٠٢٥ Basic Gym جيجل. جميع الحقوق محفوظة.',

    // Validation Messages
    'validation.required': 'هذا الحقل مطلوب',
    'validation.email': 'بريد إلكتروني غير صالح',
    'validation.phone': 'رقم هاتف غير صالح',
    'validation.consent': 'يجب الموافقة للمتابعة',
    'validation.category': 'يرجى اختيار الفئة'
  }
};

// Current language state
let currentLang = 'fr';

// Get translation
function t(key) {
  return I18N[currentLang]?.[key] || I18N.fr[key] || key;
}

// Set language
function setLanguage(lang) {
  if (!I18N[lang]) return false;

  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Update all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);

    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      if (el.hasAttribute('placeholder') || el.getAttribute('data-i18n-placeholder')) {
        el.placeholder = translation;
      } else {
        el.value = translation;
      }
    } else if (el.tagName === 'OPTION') {
      el.textContent = translation;
    } else {
      el.innerHTML = translation;
    }
  });

  // Update language switcher buttons
  document.querySelectorAll('.nav-lang-btn').forEach(btn => {
    const btnLang = btn.getAttribute('data-lang');
    const isActive = btnLang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive);
  });

  // Update active nav link (preserve current page)
  updateActiveNavLink();

  // Dispatch custom event for other scripts
  document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));

  // Save to localStorage
  localStorage.setItem('basicgym-lang', lang);

  return true;
}

// Initialize language from localStorage or default
function initLanguage() {
  const saved = localStorage.getItem('basicgym-lang');
  const preferred = saved || 'fr';
  setLanguage(preferred);
}

// Update active nav link based on current page
function updateActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === path);
  });
}

// Language switcher click handler
function handleLangSwitch(e) {
  const btn = e.target.closest('.nav-lang-btn');
  if (btn) {
    setLanguage(btn.getAttribute('data-lang'));
  }
}

// Export for use in other scripts
window.I18N = {
  t,
  setLanguage,
  initLanguage,
  getCurrentLang: () => currentLang,
  translations: I18N
};