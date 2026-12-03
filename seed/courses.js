// Public library: playlists of public YouTube videos. Each lesson credits its channel.
// Quiz options: the first one is correct here. The seed script shuffles them.
import films from './films.json' with { type: 'json' };

const own = (file, title, about) => ({ file, title, about: `${about}\n\nOriginal lesson by EduWiki Pathways. The narration is a computer voice.`, seconds: films[file] });

export const COURSES = [
  { slug: 'start-editing-wikipedia', title: 'Start editing Wikipedia', topic: 'wikipedia', level: 'beginner',
    summary: 'Make your first edits with the Visual Editor, then add headings, lists and sources.',
    videos: ['xTADiNLFQcE', 'bk6zeR4lDVQ', 'l2Ebiw4-OrQ', 'N5ghERcRRHo', 'xsUqqs_yBjk', 'bSl_gB13rOI'],
    quiz: [
      ['What is the Visual Editor?', ['An editor that shows the page much as readers see it', 'A tool for drawing pictures', 'A program only admins can use', 'A video editor'], 'It lets you edit without writing wiki markup.'],
      ['Why do articles need citations?', ['So readers can check where facts come from', 'To make pages longer', 'To advertise websites', 'To thank the author'], 'Verifiability is a core policy.'],
      ['Which is usually the best source for a fact?', ['An independent, reliable published source', 'Your own blog', 'An anonymous forum post', 'Another Wikipedia article'], 'Wikipedia articles should not cite other Wikipedia articles.'],
      ['What should an article sound like?', ['Neutral', 'Persuasive', 'Promotional', 'Personal'], 'Neutral point of view is a core policy.'],
      ['Where can you see all earlier versions of a page?', ['View history', 'Talk page', 'Sandbox', 'Main Page'], 'Each saved edit is kept in the page history.'],
    ] },
  { slug: 'share-media-on-commons', title: 'Share media on Wikimedia Commons', topic: 'commons', level: 'beginner',
    summary: 'Upload your photos, choose a free licence and use Commons in class.',
    videos: ['wBdSxCLz380', 'hFzd8RnM6ro', 'xMBeODoSZlE', '6S0bmk8Wp0c', 'cwe-7T-yHLA', 'vtEMBaOmzrI'],
    quiz: [
      ['What kind of files does Commons accept?', ['Free-to-use educational media', 'Any file from the web', 'Only photos', 'Only files used on Wikipedia'], 'Files must be freely licensed or in the public domain.'],
      ['Is a photo found on a search engine free to upload?', ['Not unless its licence allows it', 'Yes, always', 'Yes, if it is small', 'Yes, if you name the website'], 'Most images online are under copyright.'],
      ['Which licence is fine for Commons?', ['CC BY-SA 4.0', 'CC BY-NC 4.0', 'CC BY-ND 4.0', 'All rights reserved'], 'Non-commercial and no-derivatives licences are not accepted.'],
      ['What do categories do?', ['Help people find related files', 'Hide files', 'Make files private', 'Change the licence'], 'Good categories make files easier to find.'],
      ['Is fair use content allowed on Commons?', ['No', 'Yes', 'Only for logos', 'Only for teachers'], 'Commons does not accept fair use files.'],
    ] },
  { slug: 'wikidata-first-steps', title: 'Wikidata: first steps', topic: 'wikidata', level: 'beginner',
    summary: 'Learn what items, properties and statements are, and add your first facts.',
    videos: ['m_9_23jXPoE', 'Ve6807080X0', 'tx2J0zIIcPI', 'ERICpqHH7Nw'],
    quiz: [
      ['What does a Wikidata item ID start with?', ['Q', 'P', 'W', 'D'], 'Items use Q and properties use P.'],
      ['What does a property ID start with?', ['P', 'Q', 'L', 'X'], 'For example, P31 is “instance of”.'],
      ['Which licence covers Wikidata’s structured data?', ['CC0', 'CC BY-NC', 'CC BY-ND', 'All rights reserved'], 'Data can be reused without restriction.'],
      ['What is a statement made of?', ['A property and a value', 'Two photos', 'A title and an essay', 'A username and a date'], 'It can also have qualifiers and references.'],
      ['Why add a reference to a statement?', ['To show where the fact comes from', 'To change the label', 'To lock the item', 'To hide the fact'], 'References let others check the data.'],
    ] },
  { slug: 'query-wikidata-with-sparql', title: 'Query Wikidata with SPARQL', topic: 'wikidata', level: 'intermediate',
    summary: 'Ask Wikidata real questions with the Wikidata Query Service.',
    videos: ['TXdjxnjCvng', '1jHoUkj_mKw', 'b3ft3CzkLYk', 'kJph4q0Im98'],
    quiz: [
      ['What is SPARQL?', ['A query language for linked data', 'A photo format', 'A wiki skin', 'A licence'], 'It queries RDF data.'],
      ['How is a variable written?', ['With a ? in front, like ?item', 'With a # in front', 'In capital letters', 'In quotes'], 'For example ?item or ?name.'],
      ['What does wdt:P31 mean?', ['instance of', 'date of birth', 'image', 'country'], 'P31 is “instance of”.'],
      ['What does LIMIT 10 do?', ['Returns at most 10 results', 'Runs 10 times', 'Waits 10 seconds', 'Deletes 10 rows'], 'Useful while testing.'],
      ['Which keyword keeps rows even when a value is missing?', ['OPTIONAL', 'FILTER', 'SELECT', 'ORDER BY'], 'OPTIONAL does not drop rows with no match.'],
    ] },
  { slug: 'proofread-on-wikisource', title: 'Proofread on Wikisource', topic: 'wikisource', level: 'beginner',
    summary: 'Turn scanned books into searchable text that anyone can read.',
    videos: ['3PbNiJu8H0Y', '0DPg9Gw3-jE', 'I9c4uJQiYS4'],
    quiz: [
      ['What is Wikisource?', ['A free library of source texts', 'A news site', 'A dictionary', 'A code host'], 'It holds texts that are free to share.'],
      ['What does proofreading check?', ['That the text matches the scan', 'That the author was right', 'That the book is popular', 'That the cover is in colour'], 'The scan is the reference.'],
      ['What does OCR do?', ['Reads text from an image', 'Compresses video', 'Translates books', 'Adds links'], 'OCR output usually needs correcting.'],
      ['Should you modernise old spelling in the text?', ['No, keep what the source says', 'Yes, always', 'Only in titles', 'Only for fun'], 'Wikisource reproduces the original.'],
      ['After proofreading, what normally comes next?', ['A second person validates the page', 'The scan is deleted', 'The page is locked for ever', 'Nothing can change'], 'Validation is a second check.'],
    ] },
  { slug: 'teach-with-wikipedia', title: 'Teach with Wikipedia', topic: 'eduwiki', level: 'beginner',
    summary: 'Hear why educators teach with Wikipedia and how to begin your own class project.',
    videos: ['WxCjD5Yu308', 'PfymS0fjejU', 'Qh57hTM-54k', 'gH11w0IGz8E', 'NUQtGz1wVj8'],
    quiz: [
      ['What is a good way to begin a class project?', ['Start small', 'Ask for 100 articles on day one', 'Skip the rules', 'Let one student do it all'], 'Start small and then grow.'],
      ['Which skill does editing Wikipedia build?', ['Judging sources', 'Copying text', 'Writing adverts', 'Hiding mistakes'], 'Students must find and weigh sources.'],
      ['May students paste text from a textbook?', ['No, it breaks copyright', 'Yes', 'Yes, with a smile', 'Only on Fridays'], 'They should write in their own words and cite.'],
      ['Where can students practise safely?', ['In a sandbox', 'On the Main Page', 'On another user’s page', 'Nowhere'], 'A sandbox is a personal practice page.'],
      ['If a student edit is reverted, what is best?', ['Read why and discuss it', 'Keep undoing', 'Make a new account', 'Give up'], 'Talk pages are for discussion.'],
    ] },
  { slug: 'safe-and-inclusive-wikis', title: 'Safe and inclusive Wikimedia spaces', topic: 'community', level: 'beginner',
    summary: 'Use the Universal Code of Conduct and plan safe activities for children.',
    videos: ['jNHsN6RKBmg', '6LMYT6wx7-4'],
    quiz: [
      ['Who does the Universal Code of Conduct apply to?', ['Everyone in Wikimedia projects and spaces', 'Only admins', 'Only staff', 'Only new users'], 'It is a shared minimum for all.'],
      ['Does it cover in-person events?', ['Yes', 'No', 'Only in Europe', 'Only large ones'], 'It covers online and offline spaces.'],
      ['Is sharing someone’s private details without consent acceptable?', ['No, this is called doxing', 'Yes', 'Yes, on talk pages', 'Yes, if true'], 'It is listed as harassment.'],
      ['What should a child avoid posting on a user page?', ['Personal details such as their school and address', 'Favourite colours', 'Languages spoken', 'Subjects they like'], 'Protect privacy first.'],
      ['Someone is unsafe right now. What comes first?', ['Contact emergency help', 'Start a poll', 'Edit the article', 'Wait a week'], 'Urgent threats need urgent help.'],
    ] },
  { slug: 'run-wiki-programs', title: 'Run wiki programs', topic: 'programs', level: 'intermediate',
    summary: 'Track an edit-a-thon with the Dashboard and find articles to improve with PetScan.',
    videos: ['fzSeF3OUG-I', 'MRaYZ6Ba-U8'],
    quiz: [
      ['What does the Programs and Events Dashboard do?', ['Tracks participants and their edits', 'Deletes pages', 'Hosts videos', 'Sends money'], 'Organisers use it to follow results.'],
      ['What is PetScan for?', ['Building lists of pages from categories and other filters', 'Scanning photos', 'Checking spelling', 'Blocking users'], 'It combines filters to make lists.'],
      ['If you use AI while editing, who is responsible for the edit?', ['The person who saves it', 'The AI', 'Nobody', 'The next reader'], 'Humans must check the facts.'],
      ['What can AI-written text get wrong?', ['It can invent facts and sources', 'Nothing', 'Only commas', 'Only dates'], 'Always check each source.'],
      ['What is a helpful measure for an edit-a-thon?', ['Articles improved and editors who return', 'The number of chairs', 'The size of the poster', 'The weather'], 'Measure results, not decoration.'],
    ] },
  { slug: 'phabricator-and-first-tasks', title: 'Phabricator and your first task', topic: 'phabricator', level: 'beginner',
    summary: 'Find a task, set up SSH keys and understand how technical work is tracked.',
    videos: ['_yr5z9Ix2f8', 'dWBvRgt4aFs'],
    quiz: [
      ['What is Phabricator used for at Wikimedia?', ['Tracking tasks and bugs', 'Hosting photos', 'Writing articles', 'Sending newsletters'], 'Tasks have IDs such as T12345.'],
      ['Which part of an SSH key pair must stay secret?', ['The private key', 'The public key', 'Both', 'Neither'], 'You only upload the public key.'],
      ['Before starting on a task, what should you do?', ['Read all comments and check who is assigned', 'Close it', 'Change its priority', 'Rename it'], 'Someone may already be working on it.'],
      ['What helps in a bug report?', ['Steps to reproduce the problem', 'Only a title', 'A complaint', 'Your password'], 'Others must be able to see the bug.'],
      ['What does “good first task” mean?', ['Suitable for newcomers', 'Urgent', 'Secret', 'Finished'], 'These are smaller, well-described tasks.'],
    ] },
  { slug: 'git-and-gerrit', title: 'Git and Gerrit basics', topic: 'gerrit', level: 'beginner',
    summary: 'Learn commits, CI and code review before sending your first patch.',
    videos: ['iWzyI5QJ3Uw', 'Zi6GZ7yYjSo', 'D3bfrIveHEE'],
    quiz: [
      ['What is Gerrit?', ['A code review system', 'A text editor', 'A database', 'A wiki'], 'Changes are reviewed before merging.'],
      ['What ties patch sets to one Gerrit change?', ['The Change-Id', 'The file name', 'The branch colour', 'The date'], 'Keep the same Change-Id when you amend.'],
      ['How do you update a change after review?', ['Amend the commit and push again', 'Make a new account', 'Delete the repo', 'Email a zip file'], 'This makes a new patch set.'],
      ['What does CI do?', ['Runs tests automatically', 'Writes code for you', 'Merges everything', 'Counts stars'], 'CI stands for continuous integration.'],
      ['Which footer links a commit to a task?', ['Bug: T12345', 'Task-name: hello', 'Link: me', 'Star: 5'], 'Use Bug: followed by the task ID.'],
    ] },
  { slug: 'road-to-wiki-cohort-1', title: 'Road to Wiki 1: developer foundations', topic: 'mediawiki', level: 'intermediate',
    summary: 'WikiClub Tech Cohort 1 sessions: JavaScript, PHP, SQL, Python and the MediaWiki API.',
    videos: ['OaEObj1gYzE', 'tCrpfVF1rp4', 'aVBnr_uD1gs', 'uiZkMpf9bgU', 'Z-fA5AiBVTo', '7KEo7bz06hc', 'Vf92YWuMq3c'],
    quiz: [
      ['Which language is MediaWiki’s server code mainly written in?', ['PHP', 'Java', 'Ruby', 'C#'], 'The front end uses JavaScript.'],
      ['Which SQL command reads rows?', ['SELECT', 'DROP', 'INSERT', 'ALTER'], 'SELECT does not change data.'],
      ['What does the MediaWiki Action API use as its entry point?', ['api.php', 'index.css', 'main.py', 'home.html'], 'For example /w/api.php.'],
      ['What is Flask?', ['A small Python web framework', 'A database', 'A CSS tool', 'A wiki'], 'Many tools use it.'],
      ['What format is commonly returned by the API?', ['JSON', 'MP4', 'DOCX', 'PSD'], 'Use format=json.'],
    ] },
  { slug: 'road-to-wiki-cohort-2', title: 'Road to Wiki 2: inside MediaWiki', topic: 'mediawiki', level: 'advanced',
    summary: 'WikiClub Tech Cohort 2 sessions: databases, MediaWiki architecture, JavaScript and Vue.',
    videos: ['vqvwOQZCQ8o', 'W1-Lhksz88o', '7L1mj6DL8K0', 'WTPkiQ-Tv2o', 'ybnxUZteqbc', 'Y13oaTiIl0I', '43hXZGgdL3E', 'RNlM0JTulu4'],
    quiz: [
      ['What lets MediaWiki add features without changing core?', ['Extensions', 'Favicons', 'Cookies', 'Redirects'], 'Extensions use hooks and services.'],
      ['What does a skin control?', ['How the site looks', 'Who can log in', 'The database type', 'The licence'], 'Vector and Minerva are skins.'],
      ['What is Codex?', ['Wikimedia’s design system', 'A database', 'A licence', 'A bot'], 'Its components are built with Vue.'],
      ['Why add an index to a table?', ['To find rows faster', 'To hide rows', 'To change colours', 'To back up data'], 'Indexes speed up lookups.'],
      ['What protects a query from SQL injection?', ['Escaping or binding values', 'Long names', 'More tables', 'Capital letters'], 'Use MediaWiki’s query builders.'],
    ] },
  { slug: 'build-wikimedia-tools', title: 'Build a Wikimedia tool', topic: 'tools', level: 'intermediate',
    summary: 'Try PAWS notebooks, learn about OAuth and deploy an app on Toolforge.',
    videos: ['AUZkioRI-aA', '3ghnYIWBxbM', 'OIH_Mh5qJYs'],
    quiz: [
      ['What is Toolforge?', ['Hosting for community tools', 'A photo contest', 'A skin', 'A dictionary'], 'It runs on Wikimedia Cloud Services.'],
      ['What is PAWS?', ['Notebooks that run in the browser', 'A pet project list', 'A code review site', 'A wiki skin'], 'It is based on Jupyter.'],
      ['Why use OAuth?', ['Users sign in without giving you their password', 'It makes pages faster', 'It hides edits', 'It removes logins'], 'Never ask for wiki passwords.'],
      ['Where should a client secret live?', ['On the server, out of public code', 'In the README', 'In the page HTML', 'On a talk page'], 'Keep secrets out of repositories.'],
      ['Which permission should a tool request?', ['Only what it needs', 'Everything', 'Admin rights', 'Random ones'], 'Less access means less risk.'],
    ] },
  { slug: 'wikipedia-in-the-age-of-ai', title: 'Wikipedia in the age of AI', topic: 'wikipedia', level: 'beginner',
    summary: 'What AI may and may not do on Wikipedia, how editors spot it, and why people still check.',
    videos: [own('ai-wikipedia', 'Start here: AI and Wikipedia', 'Read more: https://en.wikipedia.org/wiki/Wikipedia:Writing_articles_with_large_language_models'), '14eXH0x44oo', 'QXSbD091zNs', 'K53p40WDVIs', 'qvJLJNPOC3k'],
    quiz: [
      ['May you use AI to write a new English Wikipedia article?', ['No', 'Yes, always', 'Yes, if it is short', 'Yes, with a photo'], 'English Wikipedia does not allow AI to write or rewrite article content, apart from two exceptions.'],
      ['Which use of AI is allowed on English Wikipedia, with human review?', ['Fixing grammar in your own writing', 'Writing a whole section', 'Making up sources', 'Improving style and flow'], 'Small corrections to your own writing are allowed. Improving style or flow is not.'],
      ['What is a hallucination?', ['A false statement made up by AI', 'A spelling error', 'A deleted page', 'A talk page'], 'AI can state false things with confidence.'],
      ['Text shows one sign of AI writing. What does that prove?', ['Nothing by itself', 'It is AI', 'The editor must be blocked', 'The page must go'], 'A sign is only a clue. People can write that way too.'],
      ['What is the best check of a claim?', ['Open the source and find it', 'Ask the same chatbot', 'Count the words', 'Look at the font'], 'The source must support the claim.'],
    ] },
  { slug: 'wikidata-for-ai', title: 'Wikidata for AI', topic: 'wikidata', level: 'intermediate',
    summary: 'Learn how vector search and MCP help AI systems find real facts in Wikidata.',
    videos: [own('wikidata-ai', 'Start here: give AI real facts', 'Read more: https://www.wikidata.org/wiki/Wikidata:Vector_Database'), 'gl1r1XV0SLw', 'x1NzvEjeG8A', 'RDywUmdBJMw'],
    quiz: [
      ['What does vector search try to match?', ['Meaning', 'Letter case', 'Page size', 'Font'], 'Items with similar meaning sit close together.'],
      ['What is a vector here?', ['A list of numbers', 'A photo', 'A password', 'A wiki page'], 'Each item becomes a long list of numbers.'],
      ['What does the Wikidata MCP do?', ['Gives AI tools to search and query Wikidata', 'Deletes items', 'Draws maps', 'Sends email'], 'It connects AI models to Wikidata.'],
      ['After finding an item, what should an app do?', ['Fetch the latest data from Wikidata', 'Guess the rest', 'Hide the item number', 'Remove references'], 'Wikidata changes all the time.'],
      ['Why show the item number?', ['So people can check the fact', 'To look clever', 'To make it longer', 'To hide the source'], 'A Q number leads to the item and its references.'],
    ] },
  { slug: 'wikifunctions-and-abstract-wikipedia', title: 'Wikifunctions and Abstract Wikipedia', topic: 'tools', level: 'beginner',
    summary: 'Meet the projects that aim to turn one description into articles in many languages.',
    videos: [own('wikifunctions', 'Start here: write it once', 'Read more: https://meta.wikimedia.org/wiki/Abstract_Wikipedia'), 'bHy63VOp0RQ', '72-b99lsimQ', 'ViOkEYQLggM'],
    quiz: [
      ['What is Wikifunctions?', ['A free library of functions', 'A photo library', 'A news site', 'A game'], 'Anyone can edit it.'],
      ['What does a function do?', ['Takes an input and gives an output', 'Stores photos', 'Blocks users', 'Counts visitors'], 'It follows a set of steps.'],
      ['How does Abstract Wikipedia store content?', ['In a form that belongs to no single language', 'Only in English', 'As photos', 'As audio'], 'Functions then turn it into sentences.'],
      ['Which project holds the facts?', ['Wikidata', 'Commons', 'Wikisource', 'Phabricator'], 'Wikidata stores structured facts.'],
      ['Can people who do not code help?', ['Yes, for example by adding names in their language', 'No', 'Only admins', 'Only staff'], 'Labels and tests are useful too.'],
    ] },
  { slug: 'spot-misinformation', title: 'Spot misinformation', topic: 'community', level: 'beginner',
    summary: 'Learn the quick checks used by fact checkers and by careful Wikipedia editors.',
    videos: [own('spot-misinformation', 'Start here: can you trust that post?', 'The three questions come from Civic Online Reasoning by the Digital Inquiry Group.'), 'SHNprb2hgzU', 'ZzcjS1aDojA', 'Al9G4jXZan4', 'GoQG6Tin-1E', 'ih4dY9i9JKE'],
    quiz: [
      ['What is lateral reading?', ['Leaving a page to see what other sources say', 'Reading faster', 'Reading sideways text', 'Reading only titles'], 'Fact checkers open new tabs.'],
      ['Which is a good first question?', ['Who is behind this?', 'How many likes?', 'Is it long?', 'Is it funny?'], 'Find out who made the claim.'],
      ['A post makes you angry. What should you do first?', ['Stop and check', 'Share it', 'Edit Wikipedia', 'Delete your account'], 'Strong feelings can make us skip checks.'],
      ['How can you use a Wikipedia article well?', ['Open its references', 'Read only the first line', 'Copy it', 'Trust every word'], 'The references let you check claims.'],
      ['Is a source good for every topic?', ['No, context matters', 'Yes', 'Yes, if famous', 'Yes, if old'], 'A source can be strong on one topic and weak on another.'],
    ] },
  { slug: 'photograph-your-world', title: 'Photograph your world', topic: 'commons', level: 'beginner',
    summary: 'Take better photos, share them with a free licence and join Wiki Loves contests.',
    videos: [own('wiki-loves-photos', 'Start here: photograph your world', 'Read more: https://commons.wikimedia.org/wiki/Commons:Wiki_Loves_Monuments'), '1MlP6vnfETc', '4sbrolNOi7c', 'cwe-7T-yHLA', 'HDydAHg_i9Y'],
    quiz: [
      ['What is Wiki Loves Monuments about?', ['Photos of cultural heritage', 'Food recipes', 'Song writing', 'Coding'], 'It is a public photo contest.'],
      ['What must people do when they reuse your CC BY photo?', ['Credit you', 'Pay you', 'Ask every time', 'Hide your name'], 'Attribution is the condition.'],
      ['Can a business reuse a CC BY photo?', ['Yes, with credit', 'Never', 'Only once', 'Only online'], 'CC BY allows commercial use.'],
      ['Why check freedom of panorama?', ['Some countries limit sharing photos of buildings or art', 'It sets the camera', 'It adds colour', 'It picks a category'], 'The law is different in each country.'],
      ['What helps others find your photo?', ['A clear description and category', 'A secret title', 'A watermark', 'A tiny size'], 'Good details make files easy to find.'],
    ] },
];

// Step by step tech courses, taught by Mira and Kavi.
const film = (file, title) => own(file, title, 'Mira and Kavi explain it step by step.');
const tech = (slug, title, topic, summary, modules, quiz) => ({ slug, title, topic, level: 'beginner', summary, modules, quiz });
COURSES.push(
  tech('git-from-zero', 'Git from zero', 'gerrit', 'Never used a terminal? Mira and Kavi show you what Git is and help you set it up.', [
    { title: 'What Git is', videos: [film('git-1', 'What is Git?'), 'r8jQ9hVA2qs'], quiz: [
      ['What is a commit?', ['A saved snapshot', 'A username', 'A website'], 'Git saves a snapshot each time you commit.'], ['What is a branch for?', ['Trying things on a side track', 'Deleting files', 'Sending email'], 'The main line stays safe.'], ['What does push do?', ['Sends commits to a server', 'Closes the terminal', 'Makes a folder'], 'Push shares your commits.']] },
    { title: 'Set up Git', videos: [film('git-2', 'Set up Git'), 't2-l3WvWvqg', 'pa0igZG6LXU'], quiz: [
      ['Which command shows the Git version?', ['git --version', 'git start', 'git hello'], 'It also proves that Git is installed.'], ['What does user.email set?', ['The email in your commits', 'Your password', 'Your phone'], 'It is public in commits you share.'], ['How do you see your settings?', ['git config --list', 'git push', 'git clone'], 'It lists what Git knows.']] },
  ], [['Which order is right?', ['Change, add, commit', 'Commit, change, add', 'Add, commit, change'], 'First change the file, then add it, then commit.'], ['Why write a commit message?', ['To tell people why you changed it', 'To make it longer', 'Git needs your age'], 'Messages help everyone later.'], ['What does git diff show?', ['What you changed', 'Who is online', 'Your keys'], 'Plus lines are new, minus lines are removed.'], ['Are commit names and emails public when you share them?', ['Yes', 'No', 'Only on Mondays'], 'Choose an email you are happy to show.']]),
  tech('ssh-keys-step-by-step', 'SSH keys, step by step', 'gerrit', 'Make a safe key, add it to Gerrit and test the connection.', [
    { title: 'How keys work', videos: [film('ssh-1', 'Two keys, one lock')], quiz: [
      ['Which part stays on your computer?', ['The private key', 'The public key', 'Neither'], 'Never share it.'], ['What is a passphrase for?', ['It protects your private key', 'It is your username', 'It speeds up Git'], 'A stolen file alone is then not enough.'], ['Your private key leaked. What do you do?', ['Remove its public key and make a new pair', 'Nothing', 'Rename the file'], 'Act at once.']] },
    { title: 'Make and add a key', videos: [film('ssh-2', 'Make and add your key'), 'UdBbx-G0R68'], quiz: [
      ['Which command makes a key?', ['ssh-keygen -t ed25519', 'git key', 'make key'], 'ed25519 is the recommended type.'], ['Which file do you paste into Gerrit?', ['The one that ends in .pub', 'The one without .pub', 'Both'], 'Only the public key.'], ['You see “Welcome to Gerrit” and then it closes. What does it mean?', ['It works', 'It failed', 'You are blocked'], 'Gerrit does not open a shell.']] },
  ], [['Where do you add a key in Gerrit?', ['Settings, SSH Keys', 'Dashboard', 'Documentation'], 'Click your name first.'], ['Which port does Wikimedia Gerrit use for SSH?', ['29418', '80', '8080'], 'So we write -p 29418.'], ['Why compare the fingerprint?', ['To be sure it is the real server', 'To pick a colour', 'To log out'], 'It stops someone from pretending to be Gerrit.'], ['Does a key added at idm.wikimedia.org also work in Gerrit?', ['No, add it in Gerrit too', 'Yes', 'Only at night'], 'The two systems do not share keys.']]),
  tech('phabricator-step-by-step', 'Phabricator, step by step', 'phabricator', 'Report bugs people can fix, comment kindly and pick your first task.', [
    { title: 'Report a bug', videos: [film('phab-1', 'Report a bug people can fix')], quiz: [
      ['What do you do before you report?', ['Search for the same bug', 'Email everyone', 'Close a task'], 'It may be reported already.'], ['Which title is best?', ['Save button does nothing on phones', 'Help', 'Broken!!!'], 'It says the problem.'], ['Where do you send a security problem?', ['Report a Security Issue', 'A public task', 'A blog'], 'That form keeps it private.']] },
    { title: 'Comment and claim', videos: [film('phab-2', 'Comment, claim, follow'), '_yr5z9Ix2f8'], quiz: [
      ['What do you read before you claim a task?', ['All of it, with comments', 'Only the title', 'Nothing'], 'The answer is often in the comments.'], ['How do you get updates on a task?', ['Subscribe', 'Refresh all day', 'Phone someone'], 'Commenting also subscribes you.'], ['You got busy. What is kind?', ['Unassign yourself', 'Keep it', 'Delete comments'], 'Then others can help.']] },
  ], [['How many bugs go in one task?', ['One', 'Ten', 'As many as you like'], 'One bug for each task.'], ['What belongs in a bug report?', ['Steps, what happens, what should happen', 'Your password', 'A poem'], 'Others must be able to see the bug.'], ['Can you log in with your wiki account?', ['Yes', 'No', 'Only staff can'], 'Choose the MediaWiki login.'], ['Which comment helps most?', ['I can still see this today, with these steps', '+1', 'Any news???'], 'It adds new facts.']]),
  tech('gerrit-first-push', 'Gerrit: push your first patch', 'gerrit', 'Follow a patch from your computer to Gerrit, using the safe practice project.', [
    { title: 'The journey of a patch', videos: [film('gerrit-1', 'The journey of a patch'), 'Zi6GZ7yYjSo'], quiz: [
      ['Is a patch live as soon as you push it?', ['No, it waits for review', 'Yes', 'Only at noon'], 'Tests and people check it first.'], ['Which footer links a task?', ['Bug: T12345', 'See: you', 'Task = 1'], 'Use Bug: and the task number.'], ['How should the first line start?', ['With a verb, like Add or Fix', 'With your name', 'With a full stop'], 'Use the imperative.']] },
    { title: 'Push it', videos: [film('gerrit-2', 'Push your first patch')], quiz: [
      ['What is sandbox?', ['A project for practice', 'A game', 'A wiki page'], 'You cannot break Wikipedia there.'], ['What does git review -s do?', ['Sets up git-review', 'Sends a patch', 'Stops Git'], 'Run it once after cloning.'], ['Which command sends the patch?', ['git review', 'git send', 'git mail'], 'It pushes your commit to Gerrit.']] },
  ], [['What adds the Change-Id?', ['git-review', 'Your browser', 'Phabricator'], 'It sets up a hook that adds the line.'], ['What does cloning do?', ['Copies the project to your computer', 'Deletes it', 'Renames it'], 'You get the files and their history.'], ['Why make a branch?', ['To keep your change apart', 'To save power', 'To log in'], 'One branch for each change.'], ['The tests fail. What now?', ['Fix it and send it again', 'Give up', 'Make a new account'], 'It happens to everyone.']]),
  tech('gerrit-reviews', 'Gerrit: reviews, comments and fixes', 'gerrit', 'Post comments, answer reviewers, amend your patch and fix conflicts.', [
    { title: 'Comments and votes', videos: [film('review-1', 'Read and answer comments')], quiz: [
      ['You saved a comment. Who can see it?', ['Only you, it is a draft', 'Everyone', 'Nobody ever'], 'Press Reply, then Send.'], ['What does +2 mean?', ['Approved', 'Two bugs', 'Second try'], 'It comes from people with merge rights.'], ['What is a −1 about?', ['The code', 'You', 'Your laptop'], 'It means the patch needs work.']] },
    { title: 'Fix and push again', videos: [film('review-2', 'Fix it and push again'), 'yL7C2X5ftDQ'], quiz: [
      ['Which command updates your last commit?', ['git commit --amend', 'git new', 'git undo'], 'Then run git review again.'], ['What must stay the same?', ['The Change-Id', 'The date', 'The weather'], 'Same Change-Id, same patch.'], ['What is a merge conflict?', ['Two changes to the same lines', 'An argument', 'A lost password'], 'Rebase and fix the marked lines.']] },
  ], [['How do you post draft comments?', ['Reply, then Send', 'Close the tab', 'Press F5'], 'Until then they are drafts.'], ['What is a good answer to a comment?', ['Say what you changed or ask a question', 'Ignore it', 'Say no'], 'Answer every comment.'], ['What does rebase do?', ['Moves your change on top of the newest code', 'Deletes it', 'Publishes it'], 'It brings you up to date.'], ['You lost the Change-Id and pushed. What happens?', ['Gerrit makes a new change', 'Nothing', 'Your account closes'], 'Keep that line.']]),
  tech('github-and-gitlab', 'GitHub and Wikimedia GitLab', 'tools', 'Fork, branch, push and open a pull request or merge request.', [
    { title: 'GitHub', videos: [film('forge-1', 'GitHub: fork and pull request'), 'nCKdihvneS0', 'h3iDDxabDWY'], quiz: [
      ['What is a fork?', ['Your own copy of a project', 'A bug', 'A password'], 'You can change it freely.'], ['What does a pull request ask?', ['Please pull my change in', 'Please delete this', 'Please call me'], 'The owner can review and merge it.'], ['What must never be pushed?', ['Passwords and private keys', 'Typo fixes', 'Docs'], 'Check your changes first.']] },
    { title: 'Wikimedia GitLab', videos: [film('forge-2', 'Wikimedia GitLab'), 'muozG1gyOqg'], quiz: [
      ['What is it called on GitLab?', ['Merge request', 'Pull request', 'Change'], 'The idea is the same.'], ['Which branch name fits Wikimedia GitLab?', ['work/kavi/fix-typo', 'new', 'final-final'], 'work, username, topic.'], ['After a push, what may GitLab print?', ['A link to make a merge request', 'A song', 'A map'], 'Open the link.']] },
  ], [['Which tool is the main home of MediaWiki code?', ['Gerrit', 'GitHub', 'Email'], 'GitHub has a mirror.'], ['What comes first?', ['Fork', 'Merge', 'Delete'], 'If you cannot push to the project.'], ['What makes a request easy to review?', ['Small and clear', 'Very long', 'Secret'], 'Small changes are easier to check.'], ['You pushed a password. What is the first step?', ['Change that password at once', 'Delete the file and forget it', 'Nothing'], 'It stays in the history, so treat it as leaked.']]),
);

COURSES.push(
  tech('cite-sources', 'Cite sources like a pro', 'wikipedia', 'Pick good sources, add citations in seconds and use them again.', [
    { title: 'Find and add a source', videos: [film('cite-1', 'Cite like a pro'), 'Y5Yv9GhoH_w'], quiz: [
      ['Why cite a source?', ['So readers can check the fact', 'To make the page longer', 'To please a website'], 'Readers must be able to check facts.'], ['Where do you click before you press Cite?', ['Right after the fact', 'In the title', 'In the menu'], 'The citation goes where your cursor is.'], ['What do you do with details filled in by the tool?', ['Check them', 'Trust them', 'Delete them'], 'They can be wrong.']] },
    { title: 'Go deeper', videos: ['m2HFdEtYDyc', 'W_a9fBc13b4'], quiz: [
      ['What can you do with a source you already added?', ['Re-use it', 'Copy its text', 'Hide it'], 'This keeps the list short.'], ['Can you cite your own unpublished notes?', ['No', 'Yes', 'Only on Sundays'], 'Sources must be published.'], ['Which needs an inline citation?', ['A direct quote', 'The page title', 'A photo frame'], 'Quotes always need one.']] },
  ], [['What makes a source independent?', ['It has no link to the subject', 'It is free', 'It is new'], 'The subject should not be its own main source.'], ['The source does not say it. What now?', ['Change the text or find another source', 'Leave it', 'Add two commas'], 'The source must support the claim.'], ['Who has to find the source for new text?', ['The person who adds it', 'The reader', 'Nobody'], 'It is the job of the person adding the text.'], ['What can happen to text with no source?', ['It may be removed', 'It turns green', 'Nothing can happen'], 'Anyone may question it and remove it.']]),
  tech('translate-wikipedia', 'Translate Wikipedia articles', 'wikipedia', 'Bring good articles into your language and check them with care.', [
    { title: 'The translation tool', videos: [film('trans-1', 'Translate Wikipedia'), 'mlYLzRLUqMw'], quiz: [
      ['What does Content Translation show?', ['The original next to your translation', 'Only a dictionary', 'A map'], 'You work side by side.'], ['Do you need to log in?', ['Yes', 'No', 'Only on phones'], 'It is for logged-in users.'], ['May you publish raw machine translation?', ['No, check and fix it first', 'Yes', 'Yes, if it is short'], 'It often has errors.']] },
    { title: 'A full example', videos: ['B6B1wG5ppmo'], quiz: [
      ['What must you know well?', ['The language you translate into', 'Only English', 'Only code'], 'The text has to sound natural.'], ['What do you check besides the words?', ['Facts and sources', 'The clock', 'The battery'], 'Both must be right.'], ['Do all wikis have the same rules?', ['No', 'Yes', 'Only in Europe'], 'Read the rules of your wiki.']] },
  ], [['What does English Wikipedia ask before you publish with this tool?', ['30 days and 500 edits', 'One edit', 'A fee'], 'Other editors can still use it in their own user space.'], ['Is machine translation switched on in this tool for English Wikipedia?', ['No', 'Yes', 'Only for admins'], 'It is turned off there.'], ['Is translating word by word enough?', ['No, it must read naturally', 'Yes', 'Only for poems'], 'A person should polish it.'], ['Where do you open the tool?', ['Special:ContentTranslation', 'Special:Random', 'Special:Export'], 'Open it on any Wikipedia.']]),
  tech('edit-on-your-phone', 'Edit Wikipedia on your phone', 'wikipedia', 'No laptop? Make safe, useful edits with only your phone.', [
    { title: 'Start on your phone', videos: [film('phone-1', 'Edit on your phone'), '6UkFHYqVsbc'], quiz: [
      ['What do you tap to edit a section?', ['The pencil', 'The star', 'The globe'], 'Each section has one.'], ['What is a good first edit?', ['Fix a spelling mistake', 'Rewrite everything', 'Remove a page'], 'Start small.'], ['Why write an edit summary?', ['To say what you changed', 'To win a prize', 'To hide it'], 'It helps other editors.']] },
    { title: 'A longer lesson', videos: ['aMi21RvNMMo', 'w03OMnNpc4s'], quiz: [
      ['Can you edit in the mobile website?', ['Yes', 'No', 'Only with a laptop'], 'It supports editing.'], ['What are suggested edits?', ['Small tasks in the Android app', 'Paid jobs', 'Secret rules'], 'Like descriptions and captions.'], ['Where can you look back at a page’s changes?', ['In its history', 'In your photos', 'Nowhere'], 'Every saved edit is listed.']] },
  ], [['Are your edits public?', ['Yes', 'No', 'Only to friends'], 'Protect your private details.'], ['What is a short description?', ['A few words on what the page is about', 'A long essay', 'A password'], 'It helps readers find the right page.'], ['What should you do before you publish?', ['Read it again', 'Close your eyes', 'Turn off the phone'], 'A quick look catches mistakes.'], ['What should you never put in an edit?', ['Private details about people', 'A source', 'A comma'], 'Respect people’s privacy.']]),
  tech('mediawiki-on-your-computer', 'Run MediaWiki on your computer', 'mediawiki', 'Set up your own little wiki, so you can test code safely.', [
    { title: 'Install it', videos: [film('mwdev-1', 'MediaWiki on your computer')], quiz: [
      ['Which tool gets the code MediaWiki needs?', ['Composer', 'Photoshop', 'A spreadsheet'], 'Run composer update.'], ['Which command installs it with a small database?', ['composer mw-install:sqlite', 'git install', 'php wiki'], 'It uses SQLite.'], ['Which address opens your wiki?', ['localhost:4000', 'wikipedia.org', 'example.com'], 'After composer serve.']] },
    { title: 'How MediaWiki grows', videos: ['4xYbqbabTwI'], quiz: [
      ['What adds features to MediaWiki?', ['Extensions', 'Batteries', 'Emails'], 'They plug into core.'], ['What is Vector?', ['A skin', 'A database', 'A bot'], 'It changes how the wiki looks.'], ['Which language is MediaWiki mainly written in?', ['PHP', 'Java', 'Ruby'], 'The quickstart needs PHP and Composer.']] },
  ], [['Why use a wiki on your own computer?', ['To test safely', 'To get more views', 'To earn money'], 'You cannot break a real wiki.'], ['Should this test wiki be on the internet?', ['No', 'Yes', 'Only for an hour'], 'Its admin password is well known.'], ['What comes first?', ['Clone the code', 'Start the server', 'Open the page'], 'You need the code first.'], ['Which command starts the server?', ['composer serve', 'git start', 'php stop'], 'Then open localhost:4000.']]),
  tech('run-an-edit-a-thon', 'Run an edit-a-thon', 'programs', 'Plan an editing event, help newcomers and see what it changed.', [
    { title: 'Plan and welcome', videos: [film('edita-1', 'Run an edit-a-thon'), 'g98GJR6sxyw'], quiz: [
      ['What do you choose first?', ['A clear goal', 'A cake', 'A song'], 'It guides everything else.'], ['What does the place need?', ['Good internet', 'A stage', 'A pool'], 'People learn by editing live.'], ['What helps new editors most?', ['Small tasks and helpers', 'Long speeches', 'A test'], 'Easy wins build confidence.']] },
    { title: 'Tools for events', videos: ['4fLj6AVSrEo', '_xb6-ZElpN4'], quiz: [
      ['What does Event Registration add?', ['A Register button on the event page', 'A new logo', 'A chat room'], 'People can sign up on the wiki.'], ['What can the Programs and Events Dashboard show?', ['What participants edited', 'The weather', 'Passwords'], 'It helps you see results.'], ['Should people make accounts early?', ['Yes', 'No', 'It is not allowed'], 'It saves time on the day.']] },
  ], [['What is an edit-a-thon?', ['People editing together at a set time', 'A race', 'A TV show'], 'It can be online or in person.'], ['Can employees freely write about their own company?', ['No, that is a conflict of interest', 'Yes', 'Only on Mondays'], 'Read the guideline first.'], ['What is a good result?', ['Better articles and people who return', 'A big poster', 'Many chairs'], 'Look at what changed.'], ['What do you do afterwards?', ['Thank people and share results', 'Delete the page', 'Nothing'], 'It brings people back.']]),
);
