const durationToMilliseconds = (duration) => {
  const match = /^(\d+)\s*(s|m|h|d)$/i.exec(duration || "");
  if (!match) {
    throw new Error("JWT_EXPIRES_IN must use seconds, minutes, hours or days (for example 1d)");
  }

  const units = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };

  return Number(match[1]) * units[match[2].toLowerCase()];
};

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
  maxAge: durationToMilliseconds(process.env.JWT_EXPIRES_IN),
});

module.exports = { cookieOptions, durationToMilliseconds };
