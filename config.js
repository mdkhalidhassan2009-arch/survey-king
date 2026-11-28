
"use strict";

// Survey King Configuration

const CONFIG = {
  appName: "Survey King",
  version: "1.0.0",
  mode: "DEMO",

  settings: {
    registrationEnabled: true,
    loginEnabled: true,
    surveysEnabled: true,
    realPaymentsEnabled: false
  },

  limits: {
    minimumPasswordLength: 12,
    maximumLoginAttempts: 5
  },

  rewards: {
    currency: "DEMO POINTS",
    realMoney: false
  },

  support: {
    email: "support@example.com"
  }
};

// Export configuration
if (typeof module !== "undefined" && module.exports) {
  module.exports = CONFIG;
}
