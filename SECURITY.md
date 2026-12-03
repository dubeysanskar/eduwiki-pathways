# Security

**Please do not open a public issue for a security problem.** Use the **Report a vulnerability** button in this repository's Security tab. Say what you found and how to repeat it.

What protects people:
- Sign-in is Wikimedia OAuth 2.0 with PKCE, identity only.
- Session tokens are stored as hashes.
- Quiz answers are checked on the server. Watch time is limited by real time.
- Super admins are set by account ID on the server, never by username.
- The test login is off in production.
