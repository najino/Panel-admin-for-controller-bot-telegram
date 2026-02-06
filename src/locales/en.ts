export const en = {
  common: {
    appName: 'Bot Admin Panel',
    dashboard: 'Dashboard',
    users: 'Users',
    admins: 'Admins',
    warnings: 'Warnings',
    keywords: 'Keywords',
    botAdmin: 'Bot Admin',
    search: 'Search...',
    searchPlaceholder: 'Search users, admins...',
    profile: 'Profile',
    settings: 'Settings',
    logout: 'Logout',
    myAccount: 'My Account',
    notifications: 'Notifications',
    theme: {
      light: 'Light',
      dark: 'Dark',
      toggle: 'Toggle theme'
    },
    footer: {
      madeWith: 'Made with ☕ & ❤️ by Najino',
      copyright: '© 2026 Bot Admin Panel'
    },
    actions: {
      add: 'Add',
      edit: 'Edit',
      delete: 'Delete',
      cancel: 'Cancel',
      confirm: 'Confirm',
      save: 'Save',
      viewDetails: 'View Details'
    },
    status: {
      active: 'Active',
      muted: 'Muted',
      banned: 'Banned',
      superAdmin: 'Super Admin',
      moderator: 'Moderator'
    }
  },
  dashboard: {
    title: 'Dashboard',
    welcome: "Welcome back! Here's an overview of your bot moderation system",
    totalUsers: 'Total Users',
    allRegisteredUsers: 'All registered users',
    activeAdmins: 'Active Admins',
    managingCommunity: 'Managing the community',
    totalWarnings: 'Total Warnings',
    issuedWarnings: 'Issued warnings',
    forbiddenKeywords: 'Forbidden Keywords',
    autoModerationActive: 'Auto-moderation active',
    userStatus: 'User Status Distribution',
    userStatusDesc: 'Current status of all users',
    activeUsers: 'Active Users',
    mutedUsers: 'Muted Users',
    bannedUsers: 'Banned Users',
    moderationActivity: 'Moderation Activity',
    recentStats: 'Recent statistics',
    warningsIssued: 'Warnings Issued',
    allTime: 'All time',
    activeKeywords: 'Active Keywords',
    autoModeration: 'Auto moderation',
    activeModerators: 'Active Moderators',
    onlineNow: 'Online now',
    systemHealth: 'System Health',
    systemRunningSmooth: 'System is running smoothly',
    allSystemsOperational: 'All systems operational'
  },
  users: {
    title: 'User Management',
    subtitle: 'View and manage all bot users, their status, and actions',
    table: {
      username: 'Username',
      telegramId: 'Telegram ID',
      joinDate: 'Join Date',
      status: 'Status',
      warnings: 'Warnings',
      actions: 'Actions'
    },
    filters: {
      search: 'Search by username or Telegram ID...',
      status: 'Filter by status',
      sortBy: 'Sort by',
      all: 'All Users'
    },
    empty: {
      title: 'No users found',
      desc: 'No users match your current filters. Try adjusting your search criteria.'
    }
  },
  admins: {
    title: 'Admin Management',
    subtitle: 'Manage admin roles and permissions with granular control',
    addAdmin: 'Add Admin',
    stats: {
      total: 'Total Admins',
      super: 'Super Admins',
      mods: 'Moderators'
    },
    empty: {
      title: 'No admins found',
      desc: 'There are no administrators in the system yet. Add one to get started.',
      action: 'Add Admin'
    }
  },
  warnings: {
    title: 'Warning System',
    subtitle: 'Track and manage user warnings and automatic punishments',
    issueWarning: 'Issue Warning',
    stats: {
      total: 'Total Warnings',
      usersWithWarnings: 'Users with Warnings',
      critical: 'Critical (3+ Warnings)'
    },
    empty: {
      title: 'No warnings issued yet',
      desc: 'There are no warnings in the system. Warnings will appear here when issued to users.',
      action: 'Issue Warning'
    },
    dialog: {
      title: 'Issue Warning',
      desc: 'Issue a warning to a user. At 3 warnings, they will be automatically muted permanently.',
      userId: 'User ID',
      reason: 'Reason'
    }
  },
  keywords: {
    title: 'Keyword Moderation',
    subtitle: 'Manage forbidden keywords that automatically trigger warnings',
    list: {
      title: 'Forbidden Keywords',
      desc: 'Keywords that trigger automatic warnings when detected'
    },
    addKeyword: 'Add Keyword',
    stats: {
      total: 'Total Forbidden Keywords',
      desc: 'Automatically monitored in all messages'
    },
    search: 'Search keywords...',
    empty: {
      noKeywords: 'No keywords added yet',
      noResults: 'No keywords found',
      startAdd: 'Start by adding forbidden keywords to enable auto-moderation',
      adjust: 'Try adjusting your search criteria'
    },
    dialog: {
      title: 'Add Forbidden Keyword',
      desc: 'Add a keyword that will automatically issue a warning when used',
      label: 'Keyword',
      placeholder: 'Enter forbidden keyword'
    }
  }
};
