// Every film: scenes with narration. Scene length follows the voice.
// say: spoken. Other keys: what is drawn.
export const FILMS = {
  'ai-wikipedia': { color: '#3366cc', credit: 'Screens: English Wikipedia pages, CC BY-SA 4.0', scenes: [
    { type: 'title', big: ['Wikipedia in the', 'age of AI'], say: 'A.I. can write a page in seconds. So why does Wikipedia still need people?' },
    { type: 'screen', shot: 'ai_llm', hit: 'hallucinated', label: 'It can make things up', say: 'Start with the problem. A chatbot predicts likely words. It can invent facts, and even invent sources that look real.' },
    { type: 'screen', shot: 'ai_policy', hit: 'strictly prohibited', label: 'English Wikipedia says no', say: 'That is why English Wikipedia does not allow A.I. to write or rewrite articles. There are only two exceptions.' },
    { type: 'points', head: 'What is allowed', items: ['Fix small mistakes in your own writing', 'Translate, following the translation guide', 'A person checks every change'], say: 'You may use it to fix small mistakes in your own writing, like spelling and grammar. And you may use it to translate from another Wikipedia, if you follow the guide. A person must check every change.' },
    { type: 'screen', shot: 'ai_signs', hit: 'Not all text featuring', label: 'A sign is only a clue', say: 'How do editors spot A.I. text? This page lists common signs. But a sign is only a clue. People can write that way too.' },
    { type: 'check', say: 'So do what careful editors do. Open the source. Find the claim. If the source does not say it, the claim should not stay.' },
    { type: 'screen', shot: 'ai_cleanup', hit: 'New participants', label: 'New people are welcome', say: 'If you enjoy this kind of work, the project called A.I. Cleanup welcomes new people.' },
    { type: 'end', big: 'People check. That is the point.', say: 'Other Wikipedias may have different rules, so read yours first. Now, on to the next lesson.' },
  ] },
  'wikidata-ai': { color: '#14866d', credit: 'Screens: Wikidata pages. Text CC BY-SA 4.0, data CC0', scenes: [
    { type: 'title', big: ['Give AI', 'real facts'], say: 'A.I. can sound sure, even when it is wrong. Wikidata can give it facts to stand on.' },
    { type: 'screen', shot: 'wd_item', hit: 'instance of', label: 'Property and value', say: 'Wikidata stores facts as small statements. This item is the writer Douglas Adams. Each statement has a property, and a value.' },
    { type: 'compare', say: 'A normal search matches words. But people ask in many different ways. A vector search tries to match the meaning.' },
    { type: 'vectors', say: 'Each item becomes a long list of numbers. Items with a similar meaning sit close together, like neighbours on a map.' },
    { type: 'screen', shot: 'wd_vec', hit: 'publicly available', label: 'Free for everyone', say: 'The Wikidata Vector Database is open to everyone. It is part of a project that launched in October, twenty twenty five.' },
    { type: 'screen', shot: 'wd_mcp', hit: 'standardized tools', label: 'Tools for AI assistants', say: 'Want to connect an A.I. assistant? The Wikidata M.C.P. gives it tools to search and query Wikidata.' },
    { type: 'points', head: 'Three good habits', items: ['Fetch fresh data from Wikidata', 'Show the item number', 'Let people check the source'], say: 'Keep three good habits. Fetch fresh data from Wikidata. Show the item number. And let people check the source.' },
    { type: 'end', big: 'Facts first. Words second.', say: 'Facts first. Words second. Now, watch the people who built it.' },
  ] },
  'wikifunctions': { color: '#b32424', credit: 'Screens: Wikifunctions and Meta-Wiki pages, CC BY-SA 4.0', scenes: [
    { type: 'title', big: ['Write it once.', 'Share it everywhere.'], say: 'Imagine describing a topic once, and reading it in many languages.' },
    { type: 'screen', shot: 'wf_abs', hit: 'language-independent', label: 'No single language', say: 'That is the goal of Abstract Wikipedia. The content is stored in a form that belongs to no single language.' },
    { type: 'trio', items: [['Wikidata', 'facts'], ['Wikifunctions', 'functions'], ['Abstract Wikipedia', 'content']], say: 'Three projects work together. Wikidata holds the facts. Wikifunctions holds the functions. Abstract Wikipedia holds the content.' },
    { type: 'machine', say: 'So what is a function? You put something in. It follows its steps. And you get something out.' },
    { type: 'screen', shot: 'wf_fn', hit: 'join two strings', label: 'A real function', say: 'This is a real one. Its job is simple. It joins two pieces of text into one.' },
    { type: 'screen', shot: 'wf_main', hit: 'Welcome to Wikifunctions', label: 'A free library', say: 'Wikifunctions is a free library of functions. Anyone can edit it, just like Wikipedia.' },
    { type: 'points', head: 'Ways to help', items: ['Add names in your language', 'Write a test', 'Write the code'], say: 'You can help in many ways. Add names in your own language. Write a test. Or write the code itself.' },
    { type: 'end', big: 'Small functions. Many languages.', say: 'Small functions, many languages. Next, meet Wikifunctions in seven minutes.' },
  ] },
  'spot-misinformation': { color: '#14866d', credit: 'Three questions: Civic Online Reasoning. Screens: Wikipedia, CC BY-SA 4.0', scenes: [
    { type: 'title', big: ['Can you trust', 'that post?'], say: 'A post makes you angry. You want to share it. Stop for one minute first.' },
    { type: 'tabs', say: 'Fact checkers do something simple. They leave the page, and open new tabs. This is called lateral reading.' },
    { type: 'points', head: 'Ask three questions', items: ['Who is behind this?', 'What is the evidence?', 'What do other sources say?'], say: 'Ask three questions. Who is behind this? What is the evidence? And what do other sources say?' },
    { type: 'screen', shot: 'mi_ver', hit: 'people can check', label: 'Claims you can check', say: 'Wikipedia has a rule like this. People must be able to check its claims in reliable sources.' },
    { type: 'screen', shot: 'mi_refs', hit: null, label: 'Open the references', say: 'So do not stop at the article. Go down to the references. Open one, and see if it really says that.' },
    { type: 'screen', shot: 'mi_per', hit: 'Context matters', label: 'Context matters', say: 'Not sure about a source? Editors keep a list of sources they often discuss. But context always matters.' },
    { type: 'end', big: 'One minute can stop a false story.', say: 'One minute of checking can stop a false story. Pass the habit on.' },
  ] },
  'wiki-loves-photos': { color: '#3366cc', credit: 'Screens: Wikimedia Commons. Text CC BY-SA 4.0, photos by their authors on Commons', scenes: [
    { type: 'title', big: ['Photograph', 'your world'], say: 'A photo on your phone could end up in a Wikipedia article.' },
    { type: 'screen', shot: 'ph_main', hit: 'freely usable', label: 'A free media library', say: 'It starts at Wikimedia Commons, a library of photos, sounds and videos that people are free to use.' },
    { type: 'screen', shot: 'ph_wlm', hit: 'public photo competition', label: 'A contest for everyone', say: 'Contests can get you started. Wiki Loves Monuments is a public photo contest about heritage places.' },
    { type: 'photo', say: 'Take a clear photo. Use daylight. Keep it straight. Then look for places and things that still have no picture.' },
    { type: 'screen', shot: 'ph_lic', hit: 'official policy', label: 'Choose a free licence', say: 'Next, choose a free licence. With Creative Commons Attribution, others may reuse your photo, even for business, and they must credit you.' },
    { type: 'screen', shot: 'ph_fop', hit: 'public place', label: 'Check your local law', say: 'Check your local law too. In some countries, you cannot freely share photos of modern buildings or art.' },
    { type: 'points', head: 'Before you upload', items: ['Use your own photo', 'Say clearly what it shows', 'Add a category'], say: 'Before you upload, make sure the photo is your own. Say clearly what it shows. And add a category.' },
    { type: 'end', big: 'Go and find your first photo.', say: 'Now go and find your first photo.' },
  ] },
  // Landing films
  'tour': { color: '#3366cc', credit: 'Example learner', scenes: [
    { type: 'screen', shot: 'ew_plan', hit: [80, 352, 440, 98], label: 'Plan your route', say: 'Tell us who you are, and how much time you have.' },
    { type: 'screen', shot: 'ew_join', hit: [270, 446, 485, 72], label: 'Pick your topics', say: 'Pick the topics you want to learn.' },
    { type: 'screen', shot: 'ew_lesson', hit: [84, 570, 735, 62], label: 'Learn by video', say: 'Watch each lesson. Your progress saves by itself.' },
    { type: 'screen', shot: 'ew_quiz', hit: [277, 295, 715, 250], label: 'Pass the quiz', say: 'Then pass a short quiz.' },
    { type: 'screen', shot: 'ew_cert', hit: [300, 130, 680, 420], label: 'Share your certificate', say: 'And share a certificate that anyone can check.' },
    { type: 'end', big: 'EduWiki Pathways', say: 'Your first stop is one click away.' },
  ] },
  'hero': { color: '#3366cc', music: 1, scenes: [
    { type: 'kinetic', words: ['Every article'], dur: 1.9, line: 0 }, { type: 'kinetic', words: ['Every photo'], dur: 1.9, line: 1 }, { type: 'kinetic', words: ['Every line of code'], dur: 1.9, line: 2 },
    { type: 'kinetic', words: ['Someone learned how'], dur: 2.4, line: 3 }, { type: 'mapfilm', dur: 4.6 }, { type: 'screen', shot: 'ew_courses', hit: [85, 362, 1100, 410], label: 'Courses', dur: 2.6 }, { type: 'screen', shot: 'ew_cert', hit: [300, 130, 680, 420], label: 'Certificates', dur: 2.6 }, { type: 'end', big: 'Now it is your turn.', dur: 3 },
  ] },
  'reel-ai': { color: '#3366cc', vertical: 1, scenes: [
    { type: 'kinetic', words: ['Can AI write', 'Wikipedia?'], say: 'Can A.I. write Wikipedia?', line: 0 },
    { type: 'kinetic', words: ['On English', 'Wikipedia: no'], say: 'On English Wikipedia, the answer is no.', line: 2 },
    { type: 'screen', shot: 'ai_policy', hit: 'strictly prohibited', label: 'The rule', say: 'Using it to write or rewrite an article is not allowed.' },
    { type: 'points', head: 'Two exceptions', items: ['Small fixes to your own writing', 'Translation, with care'], say: 'There are two exceptions. Small fixes to your own writing. And translation, with care.' },
    { type: 'check', say: 'Either way, a person must check it.' },
    { type: 'kinetic', words: ['Learn more', 'for free'], say: 'Learn the rest, free, on EduWiki Pathways.', line: 1 },
  ] },
};
// Tech films: two guides talk. lines: [who, words]. M = Mira, K = Kavi.
const T = (color, scenes) => ({ color, credit: 'Characters and drawings by EduWiki Pathways', scenes: [...scenes] });
Object.assign(FILMS, {
  'git-1': T('#b32424', [
    { type: 'talk', head: 'What is Git?', lines: [['K', 'Mira, I keep saving files called final, final two, and really final.'], ['M', 'Ha! Every coder has done that. Git fixes it.']] },
    { type: 'commits', lines: [['M', 'Git takes a snapshot of your work each time you ask. One snapshot is called a commit.'], ['K', 'So I can always go back?'], ['M', 'Yes. Every stop on this line is a place you can return to.']] },
    { type: 'branch', lines: [['M', 'You can also make a branch. It is your own side track.'], ['K', 'So I can try things, and the main line stays safe?'], ['M', 'Exactly.']] },
    { type: 'points', head: 'Three words to know', items: ['Commit: a saved snapshot', 'Branch: your side track', 'Push: send it to a server'], lines: [['K', 'Let me repeat. A commit is a snapshot. A branch is my side track. And push means send it to a server.'], ['M', 'Perfect.']] },
    { type: 'talk', head: 'Next: set up Git', lines: [['M', 'Now let us set up Git on your computer.']] } ]),
  'git-2': T('#b32424', [
    { type: 'talk', head: 'Set up Git', lines: [['K', 'I opened the terminal. It is just a black box.'], ['M', 'Do not worry. You type a line, and press enter. That is all.']] },
    { type: 'term', cmds: [['git --version', ['git version 2.x']]], lines: [['M', 'First, ask if Git is there. Type git, space, dash dash version.'], ['K', 'It answered with a number, so it is installed.']] },
    { type: 'term', cmds: [['git config --global user.name "Kavi"', []], ['git config --global user.email "kavi@example.org"', []]], lines: [['M', 'Next, tell Git your name.'], ['M', 'Then your email. Careful, both are public in every commit you share.']] },
    { type: 'term', cmds: [['git config --list', ['user.name=Kavi', 'user.email=kavi@example.org']]], lines: [['K', 'How do I know it worked?'], ['M', 'Ask Git to list its settings. There you are!']] },
    { type: 'points', head: 'You did it', items: ['Git is installed', 'Your name is set', 'Your email is set'], lines: [['K', 'Git is installed. My name is set. My email is set. That was easy!']] } ]),
  'ssh-1': T('#14866d', [
    { type: 'talk', head: 'Two keys, one lock', lines: [['K', 'Everyone says I need an S.S.H. key. Is it like a password?'], ['M', 'It is better. Think of a lock and a key.']] },
    { type: 'keys', lines: [['M', 'Your computer makes two parts. The public key is like a lock. You may give it to anyone.'], ['M', 'The private key opens that lock. It never leaves your computer.'], ['K', 'So the server has my lock, and only I have the key.']] },
    { type: 'points', head: 'Keep it safe', items: ['Never share the private key', 'Add a passphrase', 'Make a new key for each computer'], lines: [['M', 'Remember three rules. Never share the private key. Add a passphrase. And make a new key for each computer.']] },
    { type: 'talk', head: 'Next: make your key', lines: [['K', 'What if I shared it by mistake?'], ['M', 'Remove it from the server at once, and make a new one.']] } ]),
  'ssh-2': T('#14866d', [
    { type: 'talk', head: 'Make and add your key', lines: [['M', 'Ready to make your own key?'], ['K', 'Ready!']] },
    { type: 'term', cmds: [['ssh-keygen -t ed25519', ['Enter passphrase:', 'Your public key has been saved']]], lines: [['M', 'Run S.S.H. keygen, with the type E.D. two five five one nine. Then choose a passphrase.'], ['K', 'I cannot see what I type.'], ['M', 'That is normal. It is hidden on purpose.']] },
    { type: 'term', cmds: [['cat ~/.ssh/id_ed25519.pub', ['ssh-ed25519 AAAA...your-public-key']]], lines: [['M', 'Now show the public key. Its file name ends in dot pub. Copy that line, and only that one.']] },
    { type: 'steps', head: 'Add it in Gerrit', items: ['Click your name', 'Settings', 'SSH Keys', 'Paste and add'], lines: [['M', 'In Gerrit, click your name, then Settings, then S.S.H. Keys. Paste the line, and add it.']] },
    { type: 'term', cmds: [['ssh -p 29418 shell_user@gerrit.wikimedia.org', ['Welcome to Gerrit Code Review', 'Connection closed.']]], lines: [['M', 'Test it. Use your own shell user name. The first time, compare the fingerprint with the official page.'], ['K', 'Welcome to Gerrit! Then it closed. Is that an error?'], ['M', 'No. That means it works.']] } ]),
  'phab-1': T('#3366cc', [
    { type: 'talk', head: 'Report a bug people can fix', lines: [['K', 'I found a bug! I will just write, it does not work.'], ['M', 'Wait. Nobody can fix that. Let us help them see it.']] },
    { type: 'task', lines: [['M', 'First, search Phabricator. Someone may have reported it already.'], ['M', 'Then write a short title that says the problem.'], ['M', 'List the steps. Say what happens, and what should happen instead.']] },
    { type: 'steps', head: 'Open a bug report', items: ['Log in', 'Bookmark button', 'Report a Software Bug', 'Fill and create'], lines: [['M', 'To start, log in, click the bookmark button at the top right, and choose, Report a Software Bug.']] },
    { type: 'points', head: 'Good bug reports', items: ['One bug per task', 'Clear steps', 'Never post passwords'], lines: [['K', 'One bug for each task. Clear steps. And never post passwords.'], ['M', 'And if it is a security problem, choose, Report a Security Issue, so it stays private.']] } ]),
  'phab-2': T('#3366cc', [
    { type: 'talk', head: 'Comment, claim, follow', lines: [['K', 'I found a task I like. Can I start?'], ['M', 'Read everything first. The answer is often in the comments.']] },
    { type: 'steps', head: 'Before you start', items: ['Read it all', 'Check who is assigned', 'Look for patches', 'Say hello'], lines: [['M', 'Read it all. Check who is assigned. Look for patches. Then leave a short comment.']] },
    { type: 'chat', msgs: [['K', 'Hi! I can still see this bug today. May I work on it?'], ['M', 'Yes, please do!']], lines: [['K', 'Like this? Hi! I can still see this bug today. May I work on it?'], ['M', 'Lovely. It is kind, short, and useful.']] },
    { type: 'points', head: 'Stay in touch', items: ['Subscribe for updates', 'Share your patch link', 'Unassign if you get busy'], lines: [['M', 'Subscribe for updates. Share your patch. And if you get busy, unassign yourself, so others can help.']] } ]),
  'gerrit-1': T('#b32424', [
    { type: 'talk', head: 'The journey of a patch', lines: [['K', 'Where does my code go when I push it to Gerrit?'], ['M', 'On a little trip. Come, let us ride along.']] },
    { type: 'gates', lines: [['M', 'You push. Your patch waits at Gerrit. It is not live yet.'], ['M', 'A robot runs the tests. Then people read your code.'], ['M', 'When a maintainer gives plus two, it can be merged.']] },
    { type: 'message', lines: [['M', 'Each patch needs a good message. Start with a verb, and keep the first line short.'], ['M', 'Add Bug, and the task number. Git review adds the Change I.D. for you.']] },
    { type: 'talk', head: 'Next: push for real', lines: [['K', 'What if the tests fail?'], ['M', 'You fix it and send it again. It happens to everyone.']] } ]),
  'gerrit-2': T('#b32424', [
    { type: 'talk', head: 'Push your first patch', lines: [['K', 'I am nervous. What if I break Wikipedia?'], ['M', 'You cannot. We use the sandbox, a place made for practice.']] },
    { type: 'term', cmds: [['git clone https://gerrit.wikimedia.org/r/sandbox', ["Cloning into 'sandbox'..."]], ['cd sandbox', []], ['git review -s', []]], lines: [['M', 'Copy the project to your computer. This is called cloning.'], ['M', 'Go into the folder.'], ['M', 'Then run git review, dash s, to set things up.']] },
    { type: 'term', cmds: [['git checkout -b my-first-patch origin/master', ["Switched to a new branch 'my-first-patch'"]], ['git diff', ['+ Hello from Kavi']]], lines: [['M', 'Make a branch for your change. Now edit a file and save it.'], ['M', 'Git diff shows what you changed. A plus sign means a new line.']] },
    { type: 'term', cmds: [['git add README.md', []], ['git commit', ['1 file changed, 1 insertion(+)']], ['git review', ['remote: SUCCESS']]], lines: [['M', 'Add the file. Then commit, and write your message.'], ['M', 'Now the big moment. Run git review.'], ['K', 'Success! I can see my patch in Gerrit!']] },
    { type: 'points', head: 'Say it with me', items: ['Clone', 'Branch', 'Change and commit', 'git review'], lines: [['K', 'Clone. Branch. Change and commit. Git review!']] } ]),
  'review-1': T('#3366cc', [
    { type: 'talk', head: 'Read and answer comments', lines: [['K', 'Oh no. Someone left five comments on my patch.'], ['M', 'That is good news. Someone took time to read it.']] },
    { type: 'diff', lines: [['M', 'To comment, click a line of code, write, and save. Only you can see it now. It is a draft.'], ['M', 'To post it, press Reply, and then Send.'], ['K', 'So that is why nobody saw my comments!']] },
    { type: 'chat', msgs: [['M', 'Could this use the shared helper?'], ['K', 'Good idea. Done in the new patch set.']], lines: [['M', 'Answer every comment. Say what you changed, or ask a question.'], ['K', 'Good idea. Done in the new patch set.']] },
    { type: 'points', head: 'What the votes mean', items: ['Plus one: looks good to me', 'Plus two: approved', 'Minus one: needs work'], lines: [['M', 'Plus one means, looks good to me. Plus two means approved. Minus one means it needs work. It is about the code, not about you.']] } ]),
  'review-2': T('#3366cc', [
    { type: 'talk', head: 'Fix it and push again', lines: [['K', 'I fixed the code. Do I make a new patch?'], ['M', 'No. You update the same one.']] },
    { type: 'term', cmds: [['git add README.md', []], ['git commit --amend', ['Change-Id: I1a2b... (keep this line)']], ['git review', ['remote: SUCCESS']]], lines: [['M', 'Add your fix.'], ['M', 'Then commit with dash dash amend. Keep the Change I.D. line as it is.'], ['M', 'Run git review. Gerrit makes patch set two.']] },
    { type: 'patchsets', lines: [['M', 'The Change I.D. is like a ticket number. Same number, same patch.'], ['K', 'If I remove it, Gerrit thinks it is a new trip!']] },
    { type: 'term', cmds: [['git fetch origin', []], ['git rebase origin/master', ['Successfully rebased']]], lines: [['K', 'What does merge conflict mean?'], ['M', 'Someone changed the same lines. Fetch the newest code, rebase, fix the marked lines, and push again.']] },
    { type: 'talk', head: 'You are a contributor', lines: [['K', 'It merged!'], ['M', 'You are a Wikimedia code contributor now.']] } ]),
  'forge-1': T('#14866d', [
    { type: 'talk', head: 'GitHub: fork and pull request', lines: [['K', 'I want to fix a project on GitHub, but I cannot push to it.'], ['M', 'Then make your own copy. It is called a fork.']] },
    { type: 'fork', lines: [['M', 'Press Fork, and you get a copy you can change.'], ['M', 'Fix it on a branch. Then ask the owner to pull your change in. That is a pull request.']] },
    { type: 'term', cmds: [['git checkout -b fix-typo', []], ['git commit -am "Fix typo in README"', []], ['git push -u origin fix-typo', ['Create a pull request on GitHub']]], lines: [['M', 'Clone your fork, and make a branch.'], ['M', 'Change the file, and commit it.'], ['M', 'Push the branch. Then open the link to make the pull request.']] },
    { type: 'points', head: 'Before you push', items: ['Read the changes once more', 'No passwords or keys', 'Small and clear'], lines: [['M', 'Before you push, read the changes once more. No passwords. No keys. Small and clear.']] } ]),
  'forge-2': T('#14866d', [
    { type: 'talk', head: 'Wikimedia GitLab', lines: [['K', 'Is GitLab the same as GitHub?'], ['M', 'They are like cousins. Wikimedia runs its own GitLab, and many tools live there.']] },
    { type: 'trio', icons: ['+2', 'PR', 'MR'], items: [['Gerrit', 'change'], ['GitHub', 'pull request'], ['GitLab', 'merge request']], lines: [['M', 'On Gerrit you send a change. On GitHub, a pull request. On GitLab, a merge request. The idea is the same.']] },
    { type: 'term', cmds: [['git checkout -b work/kavi/fix-typo', []], ['git commit -am "Fix typo in README"', []], ['git push origin work/kavi/fix-typo', ['To create a merge request, visit: ...']]], lines: [['M', 'Use this branch name. Work, your user name, and the topic.'], ['M', 'Commit your change.'], ['M', 'Push it. GitLab prints a link to make the merge request.']] },
    { type: 'talk', head: 'Now you try', lines: [['K', 'I can do all three now!'], ['M', 'Then try the practice game. Nothing can break there.']] } ]),
});
Object.assign(FILMS, {
  'cite-1': T('#3366cc', [
    { type: 'talk', head: 'Cite like a pro', lines: [['K', 'I added a great fact, and someone removed it!'], ['M', 'Did you add a source?'], ['K', 'Um, no.']] },
    { type: 'check', lines: [['M', 'Readers must be able to check each fact. So find a source, open it, and make sure it really says that.']] },
    { type: 'points', head: 'Good sources', items: ['Published by someone independent', 'Known for checking facts', 'Says exactly what you wrote'], lines: [['M', 'A good source is independent, is known for checking facts, and says exactly what you wrote.']] },
    { type: 'steps', head: 'Add the citation', items: ['Click after the fact', 'Press Cite', 'Paste the link', 'Check and insert'], lines: [['M', 'Click right after the fact. Press Cite. Paste the link. Then check the details, and insert it.'], ['K', 'It fills in the title by itself!'], ['M', 'Yes, but always check it. It can be wrong.']] },
    { type: 'talk', head: 'Use it again', lines: [['K', 'Can I use the same source twice?'], ['M', 'Yes. Choose re-use, so the list stays short.']] } ]),
  'trans-1': T('#14866d', [
    { type: 'talk', head: 'Translate Wikipedia', lines: [['K', 'My language has so few articles. Can I translate some?'], ['M', 'Yes! There is a tool made for that.']] },
    { type: 'steps', head: 'Start a translation', items: ['Log in', 'Open Content Translation', 'Pick an article', 'Translate part by part'], lines: [['M', 'Log in, and open Content Translation. Pick an article. Then translate it, part by part, next to the original.']] },
    { type: 'chat', msgs: [['K', 'The machine did it. Can I publish now?'], ['M', 'Read every line first, and fix it.']], lines: [['K', 'The machine did it. Can I publish now?'], ['M', 'Not yet. Read every line first, and fix it. A person must make it sound natural.']] },
    { type: 'points', head: 'Before you publish', items: ['Check the facts and sources', 'Make it sound natural', 'Read your wiki’s rules'], lines: [['M', 'Check the facts and the sources. Make it sound natural. And read the rules of your own wiki.']] },
    { type: 'talk', head: 'Rules can differ', lines: [['M', 'On English Wikipedia, you need thirty days and five hundred edits to publish with this tool.'], ['K', 'Good to know before I start.']] } ]),
  'phone-1': T('#3366cc', [
    { type: 'talk', head: 'Edit on your phone', lines: [['K', 'I do not have a laptop. Can I still help Wikipedia?'], ['M', 'Of course. Your phone is enough.']] },
    { type: 'steps', head: 'Your first phone edit', items: ['Open an article', 'Tap the pencil', 'Fix a mistake', 'Say why and publish'], lines: [['M', 'Open an article. Tap the pencil. Fix a small mistake. Then say why, and publish.']] },
    { type: 'trio', icons: ['Aa', 'img', 'tag'], items: [['Descriptions', 'short facts'], ['Captions', 'for pictures'], ['Tags', 'what is shown']], lines: [['M', 'The Android app also has suggested edits. You can add short descriptions, captions and image tags.'], ['K', 'I can do that on the bus!']] },
    { type: 'points', head: 'Stay safe', items: ['Start small', 'Read before you publish', 'Protect your privacy'], lines: [['M', 'Start small. Read before you publish. And remember, every edit is public, so protect your privacy.']] },
    { type: 'talk', head: 'Now try one', lines: [['K', 'I fixed a spelling mistake. My first edit!'], ['M', 'Well done. Try another one tomorrow.']] } ]),
  'mwdev-1': T('#b32424', [
    { type: 'talk', head: 'MediaWiki on your computer', lines: [['K', 'I want to fix a MediaWiki bug. Where do I test it?'], ['M', 'On your own computer, with your own little wiki.']] },
    { type: 'term', cmds: [['php -v', ['PHP 8.x']], ['composer --version', ['Composer version 2.x']]], lines: [['M', 'You need P.H.P. eight point three or newer. Check your version.'], ['M', 'You also need Composer two.']] },
    { type: 'term', cmds: [['git clone https://gerrit.wikimedia.org/r/mediawiki/core.git mediawiki', ["Cloning into 'mediawiki'..."]], ['git clone https://gerrit.wikimedia.org/r/mediawiki/skins/Vector.git mediawiki/skins/Vector', []]], lines: [['M', 'Clone MediaWiki. This takes a few minutes.'], ['M', 'Then clone the Vector skin, so your wiki looks right.']] },
    { type: 'term', cmds: [['cd mediawiki', []], ['composer update', []], ['composer mw-install:sqlite', ['MediaWiki has been installed']], ['composer serve', ['http://localhost:4000']]], lines: [['M', 'Go into the folder.'], ['M', 'Let Composer get what MediaWiki needs.'], ['M', 'Install it with a small database.'], ['M', 'And start the server. Open local host, four thousand.'], ['K', 'My own wiki is running!']] },
    { type: 'points', head: 'Keep it at home', items: ['It is only for testing', 'The admin password is well known', 'Never put it on the internet'], lines: [['M', 'This wiki is only for testing. Its admin password is well known, so never put it on the internet.']] } ]),
  'edita-1': T('#14866d', [
    { type: 'talk', head: 'Run an edit-a-thon', lines: [['K', 'I want to bring people together to edit. How do I start?'], ['M', 'With one clear goal, and a small group.']] },
    { type: 'points', head: 'Plan it', items: ['Choose a topic and a goal', 'Make a list of articles', 'Book a place with good internet'], lines: [['M', 'Choose a topic and a goal. Make a list of articles to work on. And book a place with good internet.']] },
    { type: 'steps', head: 'Let people join', items: ['Make an event page', 'Turn on registration', 'Share the link', 'Thank people'], lines: [['M', 'Make an event page on a wiki that has the event tools. Turn on registration. Share the link. And afterwards, thank people.']] },
    { type: 'chat', msgs: [['K', 'What if someone gets stuck?'], ['M', 'Have helpers, and start with easy tasks.']], lines: [['K', 'What if someone gets stuck?'], ['M', 'Have helpers, and start with easy tasks. Ask people to make accounts before the day.']] },
    { type: 'talk', head: 'After the event', lines: [['K', 'How do I know it went well?'], ['M', 'Look at what got better, and who comes back.']] } ]),
});
