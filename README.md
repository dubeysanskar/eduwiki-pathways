# EduWiki Pathways

**Learn Wikimedia skills with short videos, games and mentors.**

[![CI](https://github.com/dubeysanskar/eduwiki-pathways/actions/workflows/ci.yml/badge.svg)](https://github.com/dubeysanskar/eduwiki-pathways/actions/workflows/ci.yml)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-3366cc.svg)](LICENSE)

EduWiki Pathways collects community videos into step by step courses on Wikipedia, Commons, Wikidata, teaching and code. Anyone can watch without an account. People who sign in with their Wikimedia account can save progress, take quizzes and earn certificates that anyone can check.

This is a volunteer project. It is not run by the Wikimedia Foundation.

## What it does

**For learners**
- 29 starter courses, and every lesson is open to guests
- Games with a pretend terminal for Git, SSH, Gerrit and more
- Points, levels, streaks and badges
- Certificates to share, print or check online

**For mentors and teachers**
- Build courses from listed or unlisted YouTube videos
- Split courses into modules, each with its own quiz
- Get ratings and guide mentees

**For the team**
- Admins review courses, edit quizzes and handle reports
- Super admins manage people, certificates and site news, with a log of actions

## Privacy
- Sign-in is Wikimedia OAuth, identity only. The site can never edit for you.
- Nothing loads from YouTube until you press play.
- Guests leave nothing on the server. Email is optional.

## Run it
You need Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local   # set ALLOW_DEV_LOGIN=true for test accounts
npm run seed
npm run dev                  # http://localhost:3100
```

`npm test` runs the tests. `npm run check-env` shows which settings are missing.

The narrated films are not in this repository yet. Without them those lessons show a note, and everything else works. [How the films are made](video-src/README.md).

## Go live
1. Register an OAuth 2.0 client at https://meta.wikimedia.org/wiki/Special:OAuthConsumerRegistration/propose/oauth2 with identity-only access and the callback `BASE_URL/api/auth/wikimedia/callback`.
2. Set the values from `.env.example` on your host. Keep secrets out of Git.
3. Use a hosted libSQL database, or a local file on a disk that is kept.
4. Run `npm run seed && npm run build && npm start`.

### Docker
Copy `.env.example` to `.env`, fill it in, and run `docker compose up -d`. Put an HTTPS proxy in front of it. `/api/health` shows whether the site is up.

### Toolforge
The Toolforge tool is [eduwiki-pathways](https://toolsadmin.wikimedia.org/tools/id/eduwiki-pathways). GitHub is the main repository; after the checks pass on `main`, CI copies the same commits to [gitlab.wikimedia.org/toolforge-repos/eduwiki-pathways-app](https://gitlab.wikimedia.org/toolforge-repos/eduwiki-pathways-app), which Toolforge builds from. Open issues and pull requests on GitHub, not GitLab. The `Procfile` starts the site on the Toolforge Build Service. This has not been tried yet. Ask Toolforge first whether YouTube and an outside database are allowed.

## Help out
Read [CONTRIBUTING.md](CONTRIBUTING.md). Report security problems as described in [SECURITY.md](SECURITY.md). The [plan](docs/PLAN.md) lists what comes next.

## Licence
Code: [MIT](LICENSE), by Sanskar Dubey. The finished films are © Sanskar Dubey and are not under MIT. Other people's work is listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
