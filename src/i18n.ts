import { AppLanguage } from './store/slices/preferencesSlice';

export type LanguageCode = 'en' | 'fr' | 'es' | 'ar';

export const languageToCode = (language: AppLanguage): LanguageCode => {
  switch (language) {
    case 'Français':
      return 'fr';
    case 'Español':
      return 'es';
    case 'العربية':
      return 'ar';
    default:
      return 'en';
  }
};

const translations = {
  en: {
    searchExperiences: 'Search experiences',
    searchStays: 'Search stays and experiences',
    filters: 'Filters',
    whereToGo: 'Where do you want to go?',
    featuredExperiences: 'Featured Experiences',
    viewAll: 'View All',
    fromNight: 'From ${{price}}/night',
    chooseLanguage: 'Choose Language',
    languageSubtitle: 'Switch the interface language for your trip planning.',
    close: 'Close',
    adminControlCenter: 'Admin Control Center',
    explorerDashboard: 'Explorer Dashboard',
    dashboardSubtitle: 'Monitor bookings, users, and travel inventory from one place.',
    users: 'Users',
    bookings: 'Bookings',
    pending: 'Pending',
    revenue: 'Revenue',
    guides: 'Guides',
    experiences: 'Experiences',
    quickManagement: 'Quick Management',
    recentBookings: 'Recent Bookings',
    recentUsers: 'Recent Users',
    adminLoginRequired: 'Admin login required',
    adminLoginText: 'Sign in with an admin account to open the dashboard.',
    accessDenied: 'Access denied',
    accessDeniedText: 'Your account does not have admin permissions.',
    backHome: 'Back to home',
    login: 'Log in',
    noBookings: 'No bookings yet.',
    noUsers: 'No users yet.',
    guests: 'guest(s)',
  },
  fr: {
    searchExperiences: 'Rechercher des experiences',
    searchStays: 'Chercher un séjour ou une activité',
    filters: 'Filtres',
    whereToGo: 'Ou voulez-vous aller ?',
    featuredExperiences: 'Experiences en vedette',
    viewAll: 'Tout voir',
    fromNight: 'A partir de ${{price}}/nuit',
    chooseLanguage: 'Choisir la langue',
    languageSubtitle: 'Changez la langue de l interface pour planifier votre voyage.',
    close: 'Fermer',
    adminControlCenter: 'Centre admin',
    explorerDashboard: 'Tableau de bord Explorer',
    dashboardSubtitle: 'Suivez reservations, utilisateurs et inventaire depuis un seul endroit.',
    users: 'Utilisateurs',
    bookings: 'Reservations',
    pending: 'En attente',
    revenue: 'Revenus',
    guides: 'Guides',
    experiences: 'Experiences',
    quickManagement: 'Gestion rapide',
    recentBookings: 'Reservations recentes',
    recentUsers: 'Utilisateurs recents',
    adminLoginRequired: 'Connexion admin requise',
    adminLoginText: 'Connectez-vous avec un compte admin pour ouvrir le tableau de bord.',
    accessDenied: 'Acces refuse',
    accessDeniedText: 'Votre compte n a pas les permissions admin.',
    backHome: 'Retour accueil',
    login: 'Connexion',
    noBookings: 'Aucune reservation.',
    noUsers: 'Aucun utilisateur.',
    guests: 'voyageur(s)',
  },
  es: {
    searchExperiences: 'Buscar experiencias',
    searchStays: 'Buscar estancias y experiencias',
    filters: 'Filtros',
    whereToGo: 'A donde quieres ir?',
    featuredExperiences: 'Experiencias destacadas',
    viewAll: 'Ver todo',
    fromNight: 'Desde ${{price}}/noche',
    chooseLanguage: 'Elegir idioma',
    languageSubtitle: 'Cambia el idioma de la interfaz para planificar tu viaje.',
    close: 'Cerrar',
    adminControlCenter: 'Centro de admin',
    explorerDashboard: 'Panel de Explorer',
    dashboardSubtitle: 'Supervisa reservas, usuarios e inventario desde un solo lugar.',
    users: 'Usuarios',
    bookings: 'Reservas',
    pending: 'Pendientes',
    revenue: 'Ingresos',
    guides: 'Guias',
    experiences: 'Experiencias',
    quickManagement: 'Gestion rapida',
    recentBookings: 'Reservas recientes',
    recentUsers: 'Usuarios recientes',
    adminLoginRequired: 'Inicio admin requerido',
    adminLoginText: 'Inicia sesion con una cuenta admin para abrir el panel.',
    accessDenied: 'Acceso denegado',
    accessDeniedText: 'Tu cuenta no tiene permisos de administrador.',
    backHome: 'Volver al inicio',
    login: 'Iniciar sesion',
    noBookings: 'No hay reservas.',
    noUsers: 'No hay usuarios.',
    guests: 'persona(s)',
  },
  ar: {
    searchExperiences: 'ابحث عن التجارب',
    searchStays: 'ابحث عن إقامات وتجارب',
    filters: 'تصفية',
    whereToGo: 'إلى أين تريد الذهاب؟',
    featuredExperiences: 'تجارب مميزة',
    viewAll: 'عرض الكل',
    fromNight: 'ابتداء من ${{price}}/ليلة',
    chooseLanguage: 'اختر اللغة',
    languageSubtitle: 'غيّر لغة الواجهة لتخطيط رحلتك.',
    close: 'إغلاق',
    adminControlCenter: 'مركز الإدارة',
    explorerDashboard: 'لوحة Explorer',
    dashboardSubtitle: 'راقب الحجوزات والمستخدمين والمحتوى من مكان واحد.',
    users: 'المستخدمون',
    bookings: 'الحجوزات',
    pending: 'قيد الانتظار',
    revenue: 'الإيرادات',
    guides: 'المرشدون',
    experiences: 'التجارب',
    quickManagement: 'إدارة سريعة',
    recentBookings: 'أحدث الحجوزات',
    recentUsers: 'أحدث المستخدمين',
    adminLoginRequired: 'تسجيل دخول الإدارة مطلوب',
    adminLoginText: 'سجل الدخول بحساب مدير لفتح اللوحة.',
    accessDenied: 'تم رفض الوصول',
    accessDeniedText: 'حسابك لا يملك صلاحيات المدير.',
    backHome: 'العودة للرئيسية',
    login: 'تسجيل الدخول',
    noBookings: 'لا توجد حجوزات.',
    noUsers: 'لا يوجد مستخدمون.',
    guests: 'ضيف',
  },
} as const;

export const useTranslation = (language: AppLanguage) => {
  const code = languageToCode(language);

  return {
    code,
    isRtl: code === 'ar',
    t: (key: keyof typeof translations.en, params?: Record<string, string | number>) => {
      let value: string = translations[code][key] ?? translations.en[key];

      Object.entries(params ?? {}).forEach(([paramKey, paramValue]) => {
        value = value.replace(`{{${paramKey}}}`, String(paramValue));
      });

      return value;
    },
  };
};
