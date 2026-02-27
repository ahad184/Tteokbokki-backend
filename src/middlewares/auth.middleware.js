const { requireAuth } = require("@clerk/express");

module.exports = requireAuth(); // this will protect your routes
