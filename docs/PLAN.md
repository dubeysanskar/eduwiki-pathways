# EduWiki Pathways: plan

**Goal.** A place to learn Wikimedia skills from community videos, with mentors and certificates.

**How it differs from WikiLearn.** WikiLearn (learn.wiki) hosts full Open edX courses. Pathways collects existing YouTube material, including the Road to Wiki cohorts and EduWiki workshops. Any mentor can build a course from it.

## Who does what
| Role | Can do |
|---|---|
| Mentee | Choose topics, take courses, rate, earn certificates, ask for a mentor |
| Mentor or teacher | All of that, plus create courses and answer mentees |
| Guest | Watch every lesson and play every game. Nothing is stored on the server |
| Admin | Review courses, edit any course and quiz, handle reports |
| Super admin | All of that, plus people, roles, suspensions, certificates, announcements and the log |

## Main rules
- Sign-in is Wikimedia OAuth 2.0 with PKCE, identity only.
- A lesson is done after 80% of its length. The server limits credit to twice the real time passed.
- The quiz pass mark is 70%, with 5 tries a day. Grading is on the server.
- A course needs 1 lesson, 3 questions and a review before it goes live.
- A learner can rate after one finished lesson. Nobody can rate their own course.
- Nothing loads from YouTube until the learner presses play.

## Next
1. Register the Wikimedia OAuth client and SMTP account.
2. Ask educators to check the starter quizzes.
3. Ask the EduWiki Hub about the name and a pilot.
4. Choose hosting, then add translations, captions and a discussion area.
