const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);

function createSessionMiddleware() {
  const sessionStore = new MySQLStore({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'smart_city_db',
    createDatabaseTable: true,
    clearExpired: true,
    checkExpirationInterval: 900000,
    expiration: 86400000
  });

  return session({
    key: 'smartcity.sid',
    secret: process.env.SESSION_SECRET || 'unsafe-default-secret-change-me',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: 'lax'
    }
  });
}

module.exports = createSessionMiddleware;
