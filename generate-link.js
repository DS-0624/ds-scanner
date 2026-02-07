const { SignJWT } = require('jose');

// This secret must match the one in src/middleware.ts
const SECRET = new TextEncoder().encode('default_secret_dev_only');

async function createToken() {
  const token = await new SignJWT({ role: 'visitor', venueId: 1 })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('2h')
    .sign(SECRET);

  console.log('\n✅ HERE IS YOUR MAGIC LINK:');
  console.log(`http://localhost:3000/v/1?t=${token}\n`);
}

createToken();