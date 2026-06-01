const session = require("express-session");
const { RedisStore } = require("connect-redis");

const { redisClient } = require("./redis");

const sessionMiddleware = session({
  store: new RedisStore({
    client: redisClient,
    prefix: "sess:",
  }),

  secret: process.env.SESSION_SECRET || "mysessionsecret",

  resave: false,

  saveUninitialized: false,

  cookie: {
    secure: false, // TRUE in production HTTPS
    httpOnly: true,
    maxAge: 1000 * 60 * 60, // 1 hour
  },
});

module.exports = sessionMiddleware;
