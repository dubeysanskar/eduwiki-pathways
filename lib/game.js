// Points are for fun. They never give certificates or rights.
export const LEVELS = [[0, 'Passenger'], [60, 'Explorer'], [180, 'Navigator'], [400, 'Conductor'], [800, 'Line master'], [1500, 'Network legend']];
export const xpOf = (s) => s.lessons * 10 + s.quizzes * 20 + s.certs * 100 + s.ratings * 5 + s.plays.reduce((n, p) => n + p.stars * 10, 0);
export function levelOf(xp) {
  let i = 0;
  while (LEVELS[i + 1] && xp >= LEVELS[i + 1][0]) i++;
  const next = LEVELS[i + 1];
  return { number: i + 1, name: LEVELS[i][1], next: next ? next[1] : null, left: next ? next[0] - xp : 0, percent: next ? Math.round(((xp - LEVELS[i][0]) / (next[0] - LEVELS[i][0])) * 100) : 100 };
}
export const dayOf = (t) => new Date(t).toISOString().slice(0, 10);
/** Days in a row, ending today or yesterday. days: newest first. */
export function streakOf(days, now = Date.now()) {
  const set = new Set(days);
  let t = set.has(dayOf(now)) ? now : now - 864e5, n = 0;
  while (set.has(dayOf(t))) { n++; t -= 864e5; }
  return n;
}
export const badgesOf = (s) => [
  ['First stop', 'Finish 1 lesson', s.lessons >= 1], ['Ten stops', 'Finish 10 lessons', s.lessons >= 10], ['Quiz whiz', 'Pass 3 module quizzes', s.quizzes >= 3],
  ['Certified', 'Earn 1 certificate', s.certs >= 1], ['Collector', 'Earn 3 certificates', s.certs >= 3], ['Player', 'Finish 1 game', s.plays.length >= 1],
  ['Terminal hero', 'Finish every game', s.plays.length >= Object.keys(GAMES).length], ['Perfect run', 'Get 3 stars in a game', s.plays.some((p) => p.stars === 3)], ['On a roll', 'Learn 3 days in a row', streakOf(s.days) >= 3],
].map(([name, how, got]) => ({ name, how, got }));

const cmd = (ask, show, ok, out = '') => ({ type: 'cmd', ask, show, ok, out });
const pick = (ask, right, ...wrong) => ({ type: 'pick', ask, right, wrong });
const order = (ask, ...items) => ({ type: 'order', ask, items });
export const GAMES = {
  git: { name: 'Git garage', course: 'git-from-zero', guide: 'kavi', text: 'Set up Git and save your first snapshot.', rounds: [
    cmd('Check that Git is installed.', 'git --version', '^git (--version|version|-v)$', 'git version 2.x'),
    cmd('Tell Git your name is Kavi.', 'git config --global user.name "Kavi"', '^git config --global user\\.name ["\']?kavi["\']?$'),
    cmd('You changed README.md. See the changes.', 'git diff', '^git (diff|status)( readme\\.md)?$', '+ Hello from Kavi'),
    cmd('Make README.md part of the next snapshot.', 'git add README.md', '^git add (readme\\.md|\\.|-a|--all)$'),
    cmd('Save the snapshot. The message is: Add hello', 'git commit -m "Add hello"', '^git commit (-m|--message)[ =]?["\']add hello["\']$', '1 file changed'),
    pick('What is a commit?', 'A saved snapshot of your work', 'A password', 'A kind of computer') ] },
  ssh: { name: 'Key quest', course: 'ssh-keys-step-by-step', guide: 'mira', text: 'Make a key and open the gate. Keep the secret part secret.', rounds: [
    pick('Which key may you share?', 'The public key', 'The private key', 'Both keys'),
    cmd('Make a new ed25519 key.', 'ssh-keygen -t ed25519', '^ssh-keygen -t ed25519( -c .+)?$', 'Your public key has been saved'),
    cmd('Show your public key.', 'cat ~/.ssh/id_ed25519.pub', '^(cat|less|more|type) ~?/?\\.?.*id_ed25519\\.pub$', 'ssh-ed25519 AAAA...'),
    order('Put the Gerrit steps in order.', 'Click your name', 'Open Settings', 'Choose SSH Keys', 'Paste and add the key'),
    cmd('Test Gerrit. Your shell user is kavi.', 'ssh -p 29418 kavi@gerrit.wikimedia.org', '^ssh (-v )?-p ?29418 (-v )?kavi@gerrit\\.wikimedia\\.org$', 'Welcome to Gerrit Code Review'),
    pick('You posted your private key by mistake. What first?', 'Remove its public key from every server and make a new pair', 'Hope nobody saw it', 'Change your photo') ] },
  phab: { name: 'Bug detective', course: 'phabricator-step-by-step', guide: 'kavi', text: 'Turn a messy complaint into a report people can fix.', rounds: [
    pick('Choose the best title.', 'Search box is hidden on phones', 'It is broken', 'Please help!!!'),
    order('Put the report in a good order.', 'Search for the same bug', 'Write a clear title', 'List the steps', 'Say what should happen'),
    pick('You found a security problem. Which form?', 'Report a Security Issue', 'A normal bug report', 'A public comment'),
    pick('Best comment before you start a task?', 'I can still see this bug today. May I work on it?', 'mine', 'Why is this not fixed yet?'),
    pick('You have no time to finish. What now?', 'Unassign yourself and say so', 'Keep it just in case', 'Close it as done') ] },
  gerrit: { name: 'Patch express', course: 'gerrit-first-push', guide: 'mira', text: 'Drive a patch from your computer to Gerrit.', rounds: [
    cmd('Clone the practice project, sandbox.', 'git clone https://gerrit.wikimedia.org/r/sandbox', '^git clone "?(https://gerrit\\.wikimedia\\.org/r/|ssh://\\S+@gerrit\\.wikimedia\\.org:29418/)sandbox"?$', "Cloning into 'sandbox'..."),
    cmd('Go into the folder.', 'cd sandbox', '^cd \\.?/?sandbox/?$'),
    cmd('Set up git-review.', 'git review -s', '^git[ -]review (-s|--setup)$'),
    cmd('Make a branch called my-first-patch from origin/master.', 'git checkout -b my-first-patch origin/master', '^git (checkout -b|switch -c) my-first-patch origin/master$', 'Switched to a new branch'),
    pick('Best first line of a commit message?', 'Show an error when the title is empty', 'Fixed stuff.', 'Update'),
    order('Put the trip in order.', 'Push to Gerrit', 'Robot tests run', 'People review', 'Change is merged'),
    cmd('Send your commit to Gerrit.', 'git review', '^git[ -]review$', 'remote: SUCCESS') ] },
  review: { name: 'Review rescue', course: 'gerrit-reviews', guide: 'kavi', text: 'Answer comments and save your patch.', rounds: [
    pick('You saved a comment, but nobody can see it. Why?', 'It is a draft. Press Reply, then Send', 'Gerrit is broken', 'You need a new account'),
    pick('A reviewer says: Could this use the shared helper?', 'Good idea, done in the new patch set', 'No.', 'You do it'),
    cmd('You fixed README.md. Add it.', 'git add README.md', '^git add (readme\\.md|\\.|-a|--all)$'),
    cmd('Update the same commit.', 'git commit --amend', '^git commit (-a )?--amend( --no-edit)?$', 'Change-Id kept'),
    cmd('Send the new patch set.', 'git review', '^git[ -]review$', 'remote: SUCCESS'),
    order('Fix a merge conflict.', 'Fetch the newest code', 'Rebase', 'Fix the marked lines', 'Push again') ] },
  forge: { name: 'Fork in the road', course: 'github-and-gitlab', guide: 'mira', text: 'Master pull requests and merge requests.', rounds: [
    pick('You cannot push to a project. What do you make?', 'A fork', 'A new laptop', 'A complaint'),
    cmd('Make a branch called fix-typo.', 'git checkout -b fix-typo', '^git (checkout -b|switch -c) fix-typo$', 'Switched to a new branch'),
    cmd('Push it to origin.', 'git push -u origin fix-typo', '^git push (-u |--set-upstream )?origin fix-typo$', 'Create a pull request'),
    pick('What is it called on GitLab?', 'A merge request', 'A pull request', 'A patch set'),
    pick('Wikimedia GitLab branch name for user kavi?', 'work/kavi/fix-typo', 'kavi-branch-final-2', 'main'),
    order('Put it in order.', 'Fork', 'Branch', 'Commit and push', 'Open the request') ] },
  cite: { name: 'Source hunt', course: 'cite-sources', guide: 'mira', text: 'Find the best source and add it the right way.', rounds: [
    pick('Which source is best for a fact about a river?', 'A science book from a known publisher', 'A comment on a video', 'Your own blog'),
    order('Add a citation.', 'Click after the fact', 'Press Cite', 'Paste the link', 'Check it and insert'),
    pick('The tool filled in the wrong author. What do you do?', 'Fix it before you insert it', 'Leave it', 'Delete the fact'),
    pick('You need the same source again. What do you choose?', 'Re-use the citation', 'Type it all again', 'Skip the source'),
    pick('The source does not say what the article says. What now?', 'Change the text or find a better source', 'Keep it, nobody checks', 'Hide the link') ] },
  translate: { name: 'Language bridge', course: 'translate-wikipedia', guide: 'kavi', text: 'Carry an article safely into another language.', rounds: [
    order('Translate an article.', 'Log in', 'Open Content Translation', 'Pick an article', 'Translate and check it'),
    pick('The machine translation looks fine. What next?', 'Read every line and fix it', 'Publish at once', 'Translate it back twice'),
    pick('What must come along with the facts?', 'The sources', 'The fonts', 'The adverts'),
    pick('Who can publish with this tool on English Wikipedia?', 'People with 30 days and 500 edits', 'Anyone at all', 'Only staff') ] },
  phone: { name: 'Pocket editor', course: 'edit-on-your-phone', guide: 'kavi', text: 'Make small, safe edits with just a phone.', rounds: [
    order('Make a phone edit.', 'Open an article', 'Tap the pencil', 'Fix a mistake', 'Say why and publish'),
    pick('Which is a good first edit?', 'Fix a spelling mistake', 'Rewrite the whole page', 'Delete a section'),
    pick('What does a short description do?', 'Says what the page is about in a few words', 'Advertises a shop', 'Replaces the article'),
    pick('Who can see your edit?', 'Everyone', 'Only you', 'Only admins') ] },
  wiki: { name: 'Wiki workshop', course: 'mediawiki-on-your-computer', guide: 'mira', text: 'Build your own little wiki with real commands.', rounds: [
    cmd('Check your PHP version.', 'php -v', '^php (-v|--version)$', 'PHP 8.x'),
    cmd('Clone MediaWiki core into a folder called mediawiki.', 'git clone https://gerrit.wikimedia.org/r/mediawiki/core.git mediawiki', '^git clone "?https://gerrit\\.wikimedia\\.org/r/mediawiki/core(\\.git)?"? mediawiki$', "Cloning into 'mediawiki'..."),
    cmd('Go into that folder.', 'cd mediawiki', '^cd \\.?/?mediawiki/?$'),
    cmd('Get what MediaWiki needs.', 'composer update', '^composer (update|install)$', 'Done'),
    cmd('Install it with SQLite.', 'composer mw-install:sqlite', '^composer (run )?mw-install:sqlite$', 'MediaWiki has been installed'),
    cmd('Start the server.', 'composer serve', '^composer (run )?serve$', 'http://localhost:4000'),
    pick('Should you put this test wiki on the internet?', 'No, its admin password is well known', 'Yes', 'Only at night') ] },
  event: { name: 'Event day', course: 'run-an-edit-a-thon', guide: 'mira', text: 'Plan an edit-a-thon people enjoy.', rounds: [
    order('Plan the event.', 'Choose a goal', 'Make a list of articles', 'Open registration', 'Meet and edit'),
    pick('What does the place need most?', 'Good internet', 'A big stage', 'Loud music'),
    pick('When should people make accounts?', 'Before the day', 'After the event', 'Never'),
    pick('Best task for a new editor?', 'A small fix', 'A long new article', 'A rule change'),
    pick('How do you know it went well?', 'Articles improved and people came back', 'The poster was big', 'It was sunny') ] },
};
export const tidy = (s) => String(s || '').trim().replace(/^\$\s*/, '').replace(/\s+/g, ' ').toLowerCase();
export function rightAnswer(round, a) {
  if (round.type === 'cmd') return new RegExp(round.ok).test(tidy(a));
  if (round.type === 'pick') return a === round.right;
  return Array.isArray(a) && a.length === round.items.length && a.every((x, i) => x === round.items[i]);
}
export const starsFor = (slips) => (slips === 0 ? 3 : slips <= 2 ? 2 : 1);
