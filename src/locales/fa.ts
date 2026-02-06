export const fa = {
  common: {
    appName: 'پنل مدیریت بات',
    dashboard: 'داشبورد',
    users: 'کاربران',
    admins: 'ادمین‌ها',
    warnings: 'اخطارها',
    keywords: 'کلمات کلیدی',
    botAdmin: 'پنل مدیریت بات',
    search: 'جستجو...',
    searchPlaceholder: 'جستجوی کاربران، ادمین‌ها...',
    profile: 'پروفایل',
    settings: 'تنظیمات',
    logout: 'خروج',
    myAccount: 'حساب کاربری',
    notifications: 'اعلان‌ها',
    theme: {
      light: 'روشن',
      dark: 'تاریک',
      toggle: 'تغییر تم'
    },
    footer: {
      madeWith: 'ساخته شده با ☕ و ❤️ توسط Najino',
      copyright: '© ۲۰۲۶ پنل مدیریت بات'
    },
    actions: {
      add: 'افزودن',
      edit: 'ویرایش',
      delete: 'حذف',
      cancel: 'لغو',
      confirm: 'تایید',
      save: 'ذخیره',
      viewDetails: 'مشاهده جزئیات'
    },
    status: {
      active: 'فعال',
      muted: 'بی‌صدا',
      banned: 'مسدود',
      superAdmin: 'سوپر ادمین',
      moderator: 'ناظم'
    }
  },
  dashboard: {
    title: 'داشبورد',
    welcome: 'خوش آمدید! در اینجا نمای کلی سیستم مدیریت بات خود را می‌بینید',
    totalUsers: 'کل کاربران',
    allRegisteredUsers: 'همه کاربران ثبت نام شده',
    activeAdmins: 'ادمین‌های فعال',
    managingCommunity: 'مدیریت انجمن',
    totalWarnings: 'کل اخطارها',
    issuedWarnings: 'اخطارهای صادر شده',
    forbiddenKeywords: 'کلمات ممنوعه',
    autoModerationActive: 'مدیریت خودکار فعال است',
    userStatus: 'توزیع وضعیت کاربران',
    userStatusDesc: 'وضعیت فعلی همه کاربران',
    activeUsers: 'کاربران فعال',
    mutedUsers: 'کاربران بی‌صدا',
    bannedUsers: 'کاربران مسدود',
    moderationActivity: 'فعالیت نظارتی',
    recentStats: 'آمارهای اخیر',
    warningsIssued: 'اخطارهای صادره',
    allTime: 'کل زمان',
    activeKeywords: 'کلمات کلیدی فعال',
    autoModeration: 'نظارت خودکار',
    activeModerators: 'ناظم‌های فعال',
    onlineNow: 'آنلاین',
    systemHealth: 'سلامت سیستم',
    systemRunningSmooth: 'سیستم به خوبی کار می‌کند',
    allSystemsOperational: 'همه سیستم‌ها عملیاتی هستند'
  },
  users: {
    title: 'مدیریت کاربران',
    subtitle: 'مشاهده و مدیریت همه کاربران بات، وضعیت‌ها و اقدامات',
    table: {
      username: 'نام کاربری',
      telegramId: 'آیدی تلگرام',
      joinDate: 'تاریخ عضویت',
      status: 'وضعیت',
      warnings: 'اخطارها',
      actions: 'عملیات'
    },
    filters: {
      search: 'جستجو با نام کاربری یا آیدی تلگرام...',
      status: 'فیلتر بر اساس وضعیت',
      sortBy: 'مرتب‌سازی',
      all: 'همه کاربران'
    },
    empty: {
      title: 'کاربری یافت نشد',
      desc: 'هیچ کاربری با فیلترهای فعلی مطابقت ندارد. معیارهای جستجو را تغییر دهید.'
    }
  },
  admins: {
    title: 'مدیریت ادمین‌ها',
    subtitle: 'مدیریت نقش‌ها و دسترسی‌های ادمین با کنترل دقیق',
    addAdmin: 'افزودن ادمین',
    stats: {
      total: 'کل ادمین‌ها',
      super: 'سوپر ادمین‌ها',
      mods: 'ناظم‌ها'
    },
    empty: {
      title: 'ادمینی یافت نشد',
      desc: 'هنوز هیچ ادمینی در سیستم وجود ندارد. برای شروع یکی اضافه کنید.',
      action: 'افزودن ادمین'
    }
  },
  warnings: {
    title: 'سیستم اخطاردهی',
    subtitle: 'پیگیری و مدیریت اخطارهای کاربران و جریمه‌های خودکار',
    issueWarning: 'صدور اخطار',
    stats: {
      total: 'کل اخطارها',
      usersWithWarnings: 'کاربران دارای اخطار',
      critical: 'بحرانی (۳+ اخطار)'
    },
    empty: {
      title: 'هنوز اخطاری صادر نشده',
      desc: 'هیچ اخطاری در سیستم وجود ندارد. اخطارها پس از صدور در اینجا نمایش داده می‌شوند.',
      action: 'صدور اخطار'
    },
    dialog: {
      title: 'صدور اخطار',
      desc: 'صدور اخطار برای کاربر. با دریافت ۳ اخطار، کاربر به صورت خودکار برای همیشه بی‌صدا می‌شود.',
      userId: 'شناسه کاربر',
      reason: 'دلیل'
    }
  },
  keywords: {
    title: 'مدیریت کلمات کلیدی',
    subtitle: 'مدیریت کلمات ممنوعه که به صورت خودکار باعث صدور اخطار می‌شوند',
    list: {
      title: 'کلمات ممنوعه',
      desc: 'کلماتی که هنگام شناسایی باعث اخطار خودکار می‌شوند'
    },
    addKeyword: 'افزودن کلمه',
    stats: {
      total: 'کل کلمات ممنوعه',
      desc: 'نظارت خودکار در تمام پیام‌ها'
    },
    search: 'جستجوی کلمات...',
    empty: {
      noKeywords: 'هنوز کلمه‌ای اضافه نشده',
      noResults: 'کلمه‌ای یافت نشد',
      startAdd: 'برای فعال‌سازی نظارت خودکار، کلمات ممنوعه را اضافه کنید',
      adjust: 'معیارهای جستجو را تغییر دهید'
    },
    dialog: {
      title: 'افزودن کلمه ممنوعه',
      desc: 'کلمه‌ای را اضافه کنید که استفاده از آن باعث صدور خودکار اخطار شود',
      label: 'کلمه کلیدی',
      placeholder: 'کلمه ممنوعه را وارد کنید'
    }
  }
};
