// Lines are the colours of the map. Topics are its stations.
export const LINES = {
  content: { name: 'Content line', color: '#3366cc', blurb: 'Write, photograph, describe and proofread free knowledge.' },
  teaching: { name: 'Teaching line', color: '#14866d', blurb: 'Bring Wikimedia projects into classrooms and communities.' },
  tech: { name: 'Tech line', color: '#b32424', blurb: 'Fix bugs, review code and build tools.' },
};
export const TOPICS = {
  wikipedia: { name: 'Wikipedia', line: 'content' },
  commons: { name: 'Commons', line: 'content' },
  wikidata: { name: 'Wikidata', line: 'content' },
  wikisource: { name: 'Wikisource', line: 'content' },
  eduwiki: { name: 'EduWiki', line: 'teaching' },
  community: { name: 'Safe communities', line: 'teaching' },
  programs: { name: 'Running programs', line: 'teaching' },
  phabricator: { name: 'Phabricator', line: 'tech' },
  gerrit: { name: 'Git and Gerrit', line: 'tech' },
  mediawiki: { name: 'MediaWiki', line: 'tech' },
  tools: { name: 'Toolforge and tools', line: 'tech' },
};
export const LEVELS = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
export const ROLES = {
  mentee: { name: 'Mentee', text: 'I want to learn and earn certificates.' },
  mentor: { name: 'Mentor', text: 'I want to publish courses and guide people.' },
  teacher: { name: 'Teacher', text: 'I teach students and want to publish courses for them.' },
};
export const colorOf = (topic) => LINES[TOPICS[topic]?.line]?.color || '#3366cc';
export const GUIDES = [
  ['wikipedia', 'Help:Introduction', 'Short tour of editing Wikipedia', 'https://en.wikipedia.org/wiki/Help:Introduction'],
  ['wikipedia', 'Reliable sources', 'What counts as a good source', 'https://en.wikipedia.org/wiki/Wikipedia:Reliable_sources'],
  ['commons', 'First steps', 'Set up and upload your first file', 'https://commons.wikimedia.org/wiki/Commons:First_steps'],
  ['commons', 'Licensing', 'Which files Commons can accept', 'https://commons.wikimedia.org/wiki/Commons:Licensing'],
  ['wikidata', 'Wikidata tours', 'Interactive lessons inside Wikidata', 'https://www.wikidata.org/wiki/Wikidata:Tours'],
  ['wikidata', 'SPARQL tutorial', 'Ask Wikidata questions with queries', 'https://www.wikidata.org/wiki/Wikidata:SPARQL_tutorial'],
  ['wikisource', "Beginner's guide", 'How Wikisource turns scans into text', 'https://en.wikisource.org/wiki/Help:Beginner%27s_guide_to_Wikisource'],
  ['eduwiki', 'Wikimedia Education', 'The education portal on Meta-Wiki', 'https://meta.wikimedia.org/wiki/Education'],
  ['eduwiki', 'EduWiki Workshop resources', 'Slides and recordings from past workshops', 'https://meta.wikimedia.org/wiki/EduWiki_Workshop/Resources'],
  ['community', 'Universal Code of Conduct', 'The behaviour rules for all projects', 'https://meta.wikimedia.org/wiki/Universal_Code_of_Conduct'],
  ['programs', 'WikiLearn', "The Wikimedia Foundation's own course site", 'https://meta.wikimedia.org/wiki/WikiLearn'],
  ['phabricator', 'Phabricator help', 'Read, file and follow tasks', 'https://www.mediawiki.org/wiki/Phabricator/Help'],
  ['gerrit', 'Gerrit tutorial', 'Send your first patch', 'https://www.mediawiki.org/wiki/Gerrit/Tutorial'],
  ['mediawiki', 'New Developers', 'Good first projects and where to get help', 'https://www.mediawiki.org/wiki/New_Developers'],
  ['mediawiki', 'Become a MediaWiki hacker', 'The full path for code contributors', 'https://www.mediawiki.org/wiki/How_to_become_a_MediaWiki_hacker'],
  ['mediawiki', 'MediaWiki API', 'Read and write wiki data from code', 'https://www.mediawiki.org/wiki/API:Main_page'],
  ['tools', 'Toolforge help', 'Host a tool on Wikimedia servers', 'https://wikitech.wikimedia.org/wiki/Help:Toolforge'],
  ['tools', 'WikiClub Tech resources', 'Playbooks and videos from Road to Wiki', 'https://meta.wikimedia.org/wiki/IIITH-OKI/Wikiclub_Tech/Learning_Resources'],
].map(([topic, title, text, url]) => ({ topic, title, text, url }));
