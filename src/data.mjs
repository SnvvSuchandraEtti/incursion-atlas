import {additions} from './roadmap-extra.mjs';
// The original viewing guide is curated. Priorities and connections are editorial.
export const checkedOn = '2026-12-01';
export const releaseSources = {
  India: 'https://www.youtube.com/watch?v=x_MXZBmKJ4Y',
  US: 'https://movies.disney.com/avengers-doomsday',
  UK: 'https://press.disney.co.uk/news/marvel-studios-avengers-doomsday-debuts-new-trailer-and-poster'
};
const movie = slug => 'https://movies.disney.com/' + slug;
const studio = slug => 'https://www.20thcenturystudios.com/movies/' + slug;
const sony = slug => 'https://www.sonypictures.com/movies/' + slug;
const plus = slug => 'https://www.disneyplus.com/browse/entity-' + slug;
const d23 = 'https://thewaltdisneycompany.com/news/d23-2026-disney-entertainment-showcase/';
const loki = plus('8f8c5cbb-e5ba-4285-9e2c-86abcac9fd50');
const film = (id, name, year, minutes, universe, priority, characters, summary, why, spoiler, source) =>
  ({ id, name, year, minutes, universe, priority, characters, summary, why, spoiler, source, type: 'Film', episodes: 0, connections: [], verified: checkedOn });
function series(id, name, year, episodeMinutes, priority, characters, summary, why, spoiler, source) {
  return { ...film(id, name, year, episodeMinutes.reduce((a,b) => a+b, 0), 'MCU', priority, characters, summary, why, spoiler, source),
    type: 'Series', episodes: episodeMinutes.length, episodeMinutes };
}
const mcu = 'MCU', xmen = 'X-Men', spider = 'Spider-Verse', four = 'Fantastic Four';
const essential = 'Essential', recommended = 'Recommended', context = 'Context';

export const titles = [
  film('x-men', 'X-Men', 2000, 104, xmen, essential, ['Professor X', 'Magneto', 'Wolverine', 'Cyclops', 'Mystique', 'Storm', 'Rogue'],
    'A runaway and a drifter find a school where being different can save your life.', 'Start here to understand what Xavier and Magneto each want for mutants.', 'Magneto tries to transform world leaders, forcing Rogue to power his machine.', studio('x-men')),
  film('spider-man', 'Spider-Man', 2002, 121, spider, context, ['Spider-Man', 'Green Goblin', 'Mary Jane Watson'],
    'A Queens teenager gains extraordinary abilities just as a new enemy takes to the New York skyline.', 'Meet the Peter Parker and Norman Osborn from Sam Raimi’s films.', 'Norman dies fighting Peter, leaving his son Harry to draw the wrong conclusion.', sony('spiderman')),
  film('x2', 'X2', 2003, 133, xmen, recommended, ['Nightcrawler', 'Wolverine', 'Professor X', 'Magneto', 'Mystique'],
    'An attack on the US president puts Xavier’s students in danger and forces former enemies together.', 'See Nightcrawler in action and watch the fragile alliance inside the mutant community.', 'Xavier’s enemies use a second Cerebro to weaponize his gift.', studio('x2')),
  film('fantastic-four-2005', 'Fantastic Four', 2005, 105, four, context, ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm', 'Doctor Doom'],
    'Cosmic radiation changes four astronauts and a wealthy scientist on the same mission.', 'Compare an earlier screen interpretation of Doom and the Four with Marvel Studios’ later family.', 'Victor’s metallic transformation makes him this continuity’s Doctor Doom.', plus('d6592baa-0dc6-4549-a0cb-3b93a3b0e260')),
  film('iron-man', 'Iron Man', 2008, 127, mcu, context, ['Iron Man', 'Pepper Potts', 'James Rhodes'],
    'Captivity forces weapons manufacturer Tony Stark to rethink what his engineering is for.', 'Meet the inventor whose choices shape the original Avengers.', 'Tony publicly identifies himself as Iron Man.', plus('3ac839c4-864b-41ed-ad98-043d6b4ac564')),
  film('thor', 'Thor', 2011, 117, mcu, recommended, ['Thor', 'Loki', 'Odin', 'Heimdall'],
    'Exile strips an Asgardian prince of his power, while his brother faces a revelation at home.', 'Thor and Loki’s early relationship adds weight to both brothers’ later decisions.', 'Loki learns he was born a Frost Giant and raised by Odin.', plus('479d41e3-8438-4ba4-b93d-8223220e069c')),
  film('first-avenger', 'Captain America: The First Avenger', 2011, 124, mcu, recommended, ['Steve Rogers', 'Peggy Carter', 'Bucky Barnes'],
    'A volunteer with a soldier’s courage and a frail body joins a wartime experiment.', 'Steve and Peggy’s wartime relationship is the emotional starting point for their return.', 'Steve crashes his aircraft into the ice and wakes decades after the war.', plus('8e68c43a-117c-4f4d-b217-0db106a1a614')),
  film('avengers', 'The Avengers', 2012, 143, mcu, recommended, ['Steve Rogers', 'Thor', 'Loki', 'Iron Man', 'Hulk', 'Black Widow', 'Hawkeye'],
    'An invasion brings six very different heroes into the same room for the first time.', 'The Battle of New York becomes a turning point for the Avengers and for another version of Loki.', 'The team shuts the portal above Manhattan and captures Loki.', plus('d2ab699b-67da-4906-a7a4-5bc542c953cf')),
  film('amazing-spider-man', 'The Amazing Spider-Man', 2012, 136, spider, context, ['Spider-Man', 'Gwen Stacy', 'Lizard'],
    'Peter Parker’s search for his parents leads to a lab, a bite and an experiment on a dangerous scale.', 'Meet Andrew Garfield’s Peter and the scientist who becomes the Lizard.', 'Peter uses an antidote to save New York from Connors’ transformation plan.', sony('theamazingspiderman')),
  film('winter-soldier', 'Captain America: The Winter Soldier', 2014, 136, mcu, recommended, ['Steve Rogers', 'Sam Wilson', 'Bucky Barnes', 'Black Widow'],
    'A stranger with a metal arm forces Steve Rogers to question the organization he serves.', 'This is where Steve’s trust in Sam begins and his bond with Bucky is tested.', 'The Winter Soldier is Bucky, held and conditioned by HYDRA.', movie('captain-america-the-winter-soldier')),
  film('days-of-future-past', 'X-Men: Days of Future Past', 2014, 131, xmen, recommended, ['Wolverine', 'Professor X', 'Magneto', 'Mystique', 'Beast'],
    'With mutantkind facing extinction, Wolverine’s mind is sent back into his younger body.', 'Compare the X-Men’s approach to changing history with the Avengers’ time heist.', 'Mystique spares Trask and Wolverine wakes in an altered future.', studio('x-men-days-of-future-past')),
  film('age-of-ultron', 'Avengers: Age of Ultron', 2015, 144, mcu, context, ['Vision', 'Scarlet Witch', 'Iron Man', 'Thor', 'Steve Rogers'],
    'Tony’s attempt to build a guardian for Earth gives the Avengers an enemy of their own making.', 'Meet Vision and Wanda before the events that separate them.', 'Vision is born with the Mind Stone and helps the team defeat Ultron.', plus('42329b99-0953-4f1a-9420-a0dbf7733e95')),
  film('deadpool', 'Deadpool', 2016, 108, xmen, context, ['Deadpool', 'Colossus', 'Vanessa'],
    'A former mercenary gains a healing factor and a very personal reason to find the man who changed him.', 'Meet Wade Wilson before time travel and the TVA enter his story.', 'Wade rescues Vanessa and kills Ajax.', studio('deadpool')),
  film('civil-war', 'Captain America: Civil War', 2016, 147, mcu, recommended, ['Steve Rogers', 'Iron Man', 'Bucky Barnes', 'Black Panther', 'Spider-Man', 'Sam Wilson'],
    'An international accord divides the Avengers over who should decide when they act.', 'Track the fault line between Steve and Tony and meet T’Challa before he takes the throne.', 'Zemo engineers a confrontation by revealing the Winter Soldier’s role in the deaths of Tony’s parents.', movie('captain-america-civil-war')),
  film('doctor-strange', 'Doctor Strange', 2016, 115, mcu, context, ['Doctor Strange', 'Wong', 'The Ancient One'],
    'A surgeon searching for a cure finds a school that teaches a different way to understand reality.', 'Learn the difference between mystical dimensions and the parallel Earths explored later.', 'Strange uses a time loop to bargain with Dormammu.', movie('doctor-strange')),
  film('logan', 'Logan', 2017, 137, xmen, recommended, ['Wolverine', 'Professor X', 'Laura'],
    'A weary Logan and an ailing Xavier shelter a young mutant on the run.', 'A close, small-scale story about the people behind the X-Men’s legend.', 'Logan dies defending Laura and a group of young mutants.', studio('logan')),
  film('ragnarok', 'Thor: Ragnarok', 2017, 130, mcu, recommended, ['Thor', 'Loki', 'Hulk', 'Valkyrie', 'Heimdall'],
    'Stranded far from Asgard, Thor must return in time to save its people from Hela.', 'See Thor learn what is worth saving when a whole world is at stake.', 'Thor allows Surtur to destroy Asgard while its people escape.', movie('thor-ragnarok')),
  film('black-panther', 'Black Panther', 2018, 134, mcu, context, ['Black Panther', 'Shuri', 'M’Baku', 'Okoye'],
    'Wakanda’s new king faces a challenger who questions how his nation uses its power.', 'Learn how Wakanda is governed before it meets another hidden nation.', 'T’Challa opens Wakanda to greater engagement with the world.', movie('black-panther')),
  film('infinity-war', 'Avengers: Infinity War', 2018, 149, mcu, essential, ['Thor', 'Iron Man', 'Steve Rogers', 'Thanos', 'Vision', 'Scarlet Witch', 'Doctor Strange'],
    'Thanos hunts six stones as scattered groups of heroes fight on Earth and in space.', 'Watch what happens when the Avengers face a common threat while separated.', 'Thanos completes the Gauntlet and erases half of all life.', movie('avengers-infinity-war')),
  film('deadpool-2', 'Deadpool 2', 2018, 119, xmen, context, ['Deadpool', 'Cable', 'Domino', 'Colossus'],
    'Wade tries to protect a young mutant from a soldier who has already seen the future.', 'A playful introduction to the way Wade treats timelines and second chances.', 'Cable spends his return trip to save Wade; Wade later uses the repaired device.', studio('deadpool-2')),
  film('endgame', 'Avengers: Endgame', 2019, 181, mcu, essential, ['Steve Rogers', 'Peggy Carter', 'Iron Man', 'Thor', 'Sam Wilson', 'Loki', 'Ant-Man'],
    'The surviving Avengers find one last chance to repair the damage left by Thanos.', 'The time heist, the shield and Steve’s choice lead to three different threads in this guide.', 'Tony sacrifices himself; Steve passes the shield to Sam after a life with Peggy.', movie('avengers-endgame')),
  film('far-from-home', 'Spider-Man: Far From Home', 2019, 129, mcu, context, ['Spider-Man', 'Mysterio', 'MJ'],
    'Peter’s European school trip becomes his first major test after losing his mentor.', 'Find out why Peter needs Doctor Strange’s help in No Way Home.', 'A manipulated video exposes Peter’s identity and frames him for Mysterio’s death.', sony('spidermanfarfromhome')),
  series('wandavision', 'WandaVision', 2021, [27,34,30,33,38,35,35,43,47], recommended, ['Scarlet Witch', 'Vision', 'Monica Rambeau'],
    'Wanda and Vision settle into a suburban sitcom whose rules keep changing.', 'Wanda’s grief and Monica’s encounter with Westview both matter in later stories.', 'Wanda releases Westview and becomes the Scarlet Witch.', plus('90affd1f-0851-48bc-9cab-c142d5c9c20c')),
  series('falcon-winter-soldier', 'The Falcon and the Winter Soldier', 2021, [47,47,51,51,57,49], recommended, ['Sam Wilson', 'Bucky Barnes', 'John Walker', 'Joaquín Torres'],
    'Sam and Bucky reunite as a new government-appointed Captain America takes the field.', 'Sam’s decision about the shield gives his later leadership a personal history.', 'Sam accepts the Captain America mantle and Walker becomes U.S. Agent.', 'https://www.disneyplus.com/whats-on/entity-3c08a31a-2350-4aaf-90d0-88def4c551bf'),
  series('loki-1', 'Loki · Season 1', 2021, [50,53,41,48,49,45], essential, ['Loki', 'Mobius', 'Sylvie', 'Hunter B-15'],
    'An escaped Loki finds himself on trial in a bureaucracy that polices time.', 'Start here for variants, branching timelines and the TVA’s original mission.', 'Sylvie kills He Who Remains after learning who controls the TVA.', loki),
  film('shang-chi', 'Shang-Chi and the Legend of the Ten Rings', 2021, 132, mcu, context, ['Shang-Chi', 'Wenwu', 'Katy', 'Wong'],
    'A valet’s life in San Francisco collides with his father’s criminal empire.', 'Meet Shang-Chi and the family history behind his rings.', 'The Ten Rings pass from Wenwu to Shang-Chi.', movie('shang-chi-and-the-legend-of-the-ten-rings')),
  film('no-way-home', 'Spider-Man: No Way Home', 2021, 148, mcu, recommended, ['Spider-Man', 'Doctor Strange', 'Green Goblin', 'MJ', 'Lizard'],
    'Peter asks Doctor Strange to help him take back a revelation that has upended his life.', 'See heroes and villains from different Spider-Man series share a single world.', 'Three Peter Parkers work together; a final spell makes the world forget the MCU’s Peter.', sony('spidermannowayhome')),
  film('multiverse-of-madness', 'Doctor Strange in the Multiverse of Madness', 2022, 126, mcu, essential, ['Doctor Strange', 'America Chavez', 'Scarlet Witch', 'Wong', 'Professor X', 'Reed Richards'],
    'Strange protects a teenager whose power opens doors to other universes.', 'This film gives the MCU its clearest introduction to incursions.', 'Earth-838’s Illuminati explain that contact between universes can destroy one or both.', movie('doctor-strange-in-the-multiverse-of-madness')),
  film('wakanda-forever', 'Black Panther: Wakanda Forever', 2022, 163, mcu, recommended, ['Shuri', 'Namor', 'M’Baku', 'Okoye', 'Namora'],
    'Wakanda grieves while the discovery of another nation changes the balance of power.', 'Meet Namor and understand why Talokan and Wakanda take each other seriously.', 'Shuri becomes Black Panther and offers Namor a truce.', movie('black-panther-wakanda-forever')),
  film('quantumania', 'Ant-Man and the Wasp: Quantumania', 2023, 125, mcu, context, ['Ant-Man', 'Wasp', 'Cassie Lang', 'Janet van Dyne'],
    'An experiment pulls three generations of the Pym and Lang families into the Quantum Realm.', 'Follow Scott and Cassie as a family rather than treating the Quantum Realm as a shortcut.', 'The family escapes the realm after facing an exiled Kang.', movie('ant-man-and-the-wasp-quantumania')),
  series('loki-2', 'Loki · Season 2', 2023, [45,49,54,48,45,56], essential, ['Loki', 'Mobius', 'Sylvie', 'Ouroboros', 'Hunter B-15'],
    'Loki slips through time while the TVA struggles to manage a growing number of branches.', 'Follow the choice that changes Loki’s relationship to time itself.', 'Loki takes responsibility for sustaining the branching timelines.', loki),
  film('the-marvels', 'The Marvels', 2023, 105, mcu, context, ['Captain Marvel', 'Monica Rambeau', 'Ms. Marvel', 'Beast'],
    'Three heroes start switching places whenever their light-based powers activate.', 'Monica’s story offers another example of travel between realities.', 'Monica seals a breach from the other side and wakes in a reality with Beast.', movie('the-marvels')),
  film('deadpool-wolverine', 'Deadpool & Wolverine', 2024, 130, xmen, recommended, ['Deadpool', 'Wolverine', 'Laura', 'Cassandra Nova', 'Gambit'],
    'To save his world, Wade needs help from a Wolverine who wants nothing to do with him.', 'Connect the TVA and its discarded realities to the Fox-era films.', 'Wade recruits a different Wolverine from the one who died in Logan.', plus('120ae1e6-2240-4924-a4ce-f8de6e28b0b1')),
  film('brave-new-world', 'Captain America: Brave New World', 2025, 118, mcu, recommended, ['Sam Wilson', 'Joaquín Torres', 'Thunderbolt Ross'],
    'Sam uncovers a conspiracy as the new US president tries to rebuild the Avengers.', 'See how Sam leads with Joaquín as his wingman.', 'Sam defuses President Ross’s Red Hulk rampage by reaching the man inside.', movie('captain-america-brave-new-world')),
  film('thunderbolts', 'Thunderbolts*', 2025, 126, mcu, essential, ['Yelena Belova', 'Bucky Barnes', 'John Walker', 'Ghost', 'Red Guardian', 'Bob Reynolds'],
    'A cleanup job forces a group of former operatives to trust the last people they would choose.', 'Meet the team behind the New Avengers name.', 'Val publicly rebrands the group as the New Avengers.', movie('thunderbolts')),
  film('first-steps', 'The Fantastic Four: First Steps', 2025, 115, four, essential, ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm', 'Franklin Richards'],
    'On a retro-futuristic Earth, a family of explorers must respond to a cosmic visitor.', 'Start here for the Fantastic Four who join Doomsday, including their world and family dynamics.', 'Sue and Reed’s son Franklin becomes central to the encounter with Galactus.', movie('the-fantastic-four-first-steps'))
];

// Extra entries extend the watchlist without changing any existing saved IDs.
for (const [id,name,year,runtime,lane,anchor,summary,reason,source] of additions) {
  const base = film(id,name,year,Array.isArray(runtime)?runtime.reduce((a,b)=>a+b,0):runtime,mcu,context,[],
    summary,reason,'This entry keeps plot outcomes unlisted.','https://www.marvel.com/'+source);
  if (Array.isArray(runtime) || id==='wonder-man') Object.assign(base,{type:'Series',episodes:Array.isArray(runtime)?runtime.length:0,runtimeEstimated:true});
  // Keep estimated episode lengths consistent across both planners and label them as estimates.
  Object.assign(base,{lane,releaseOrder:1,relatedAnchor:anchor});
  if (Array.isArray(runtime)) Object.assign(base,{episodeMinutes:runtime,episodeRuntimesEstimated:true});
  titles.push(base);
}

// Undirected relationships. Each edge has a sentence explaining its meaning.
// A comparison is explicitly labelled as an editorial association.
const relationships = [
  ['x-men','x2','Xavier’s students face a military attack on their school.'],
  ['x-men','days-of-future-past','Xavier and Magneto’s competing visions carry into the future.'],
  ['x2','days-of-future-past','The earlier mutant films establish the older X-Men who face the Sentinels.'],
  ['days-of-future-past','endgame','Editorial comparison: both teams use time travel, under different rules.'],
  ['x-men','logan','Editorial comparison: see Xavier and Logan at different stages of their screen history.'],
  ['x-men','multiverse-of-madness','Patrick Stewart portrays different screen versions of Charles Xavier.'],
  ['spider-man','no-way-home','The Raimi films supply one Peter Parker and his history with the Green Goblin.'],
  ['amazing-spider-man','no-way-home','The Webb films supply another Peter Parker and his history with the Lizard.'],
  ['fantastic-four-2005','first-steps','Editorial comparison: two different Fantastic Four continuities.'],
  ['iron-man','avengers','Tony joins the Avengers after first building his armor.'],
  ['thor','avengers','Thor follows his brother Loki to Earth.'],
  ['thor','ragnarok','Thor and Loki return to their family’s history on Asgard.'],
  ['first-avenger','winter-soldier','Steve recognizes a friend from his wartime life.'],
  ['first-avenger','endgame','Steve’s relationship with Peggy informs his final choice.'],
  ['avengers','age-of-ultron','The original team reunites after the Battle of New York.'],
  ['avengers','loki-1','The Loki who escapes from 2012 New York becomes the protagonist of the series.'],
  ['winter-soldier','civil-war','Steve’s determination to protect Bucky strains his other alliances.'],
  ['age-of-ultron','civil-war','The destruction in Sokovia fuels the demand for oversight.'],
  ['age-of-ultron','wandavision','Follow Wanda and Vision from their first team-up.'],
  ['deadpool','deadpool-2','Wade’s chosen family grows around Vanessa and his fellow mutants.'],
  ['deadpool-2','deadpool-wolverine','Wade carries his relationships from the first two films into the TVA story.'],
  ['civil-war','infinity-war','The Avengers face Thanos while still divided.'],
  ['civil-war','black-panther','T’Challa returns to Wakanda to become king.'],
  ['doctor-strange','multiverse-of-madness','Strange and Wong face a danger that extends beyond their own Earth.'],
  ['logan','deadpool-wolverine','Wade confronts the legacy of Logan’s sacrifice.'],
  ['ragnarok','infinity-war','The escape from Asgard leaves Thor’s people in space.'],
  ['black-panther','wakanda-forever','Wakanda must decide how to move forward after T’Challa.'],
  ['infinity-war','endgame','The surviving Avengers respond to the Snap.'],
  ['endgame','far-from-home','Peter struggles with Tony’s absence.'],
  ['endgame','falcon-winter-soldier','Steve entrusts his shield to Sam.'],
  ['endgame','loki-1','The time heist gives an earlier Loki the opportunity to escape.'],
  ['endgame','quantumania','Scott and his daughter try to reconnect after years apart.'],
  ['far-from-home','no-way-home','The revelation of Peter’s identity triggers his request for a spell.'],
  ['wandavision','multiverse-of-madness','Wanda’s experiences in Westview motivate her next choices.'],
  ['wandavision','the-marvels','Monica’s powers begin with her passage through the Westview boundary.'],
  ['falcon-winter-soldier','brave-new-world','Sam and Joaquín now operate as Captain America and Falcon.'],
  ['falcon-winter-soldier','thunderbolts','John Walker and Bucky both join the new ensemble.'],
  ['shang-chi','doctor-strange','The sorcerer Wong connects these two corners of the MCU.'],
  ['loki-1','loki-2','The second season resumes the TVA crisis left by the first.'],
  ['loki-1','deadpool-wolverine','The TVA and its pruning of timelines shape both stories.'],
  ['no-way-home','multiverse-of-madness','Doctor Strange encounters visitors from beyond his universe in both stories.'],
  ['brave-new-world','thunderbolts','Editorial pairing: compare Sam’s leadership with the team formed around Yelena.'],
  ['multiverse-of-madness','first-steps','Editorial comparison: the two films show distinct versions of Reed Richards.'],
  ['wakanda-forever','thunderbolts','Valentina’s intelligence work connects the two films.'],
  ['the-marvels','x-men','Editorial comparison: the ending revisits familiar mutant iconography.'],
  ['thunderbolts','first-steps','A spacecraft bearing a familiar insignia links these films.']
];
const index = new Map(titles.map(title => [title.id, title]));
for(const [id,,,,,anchor,,reason] of additions) relationships.push([id,anchor,reason]);
for (const [left, right, reason] of relationships) {
  index.get(left).connections.push({ id: right, reason });
  index.get(right).connections.push({ id: left, reason });
}

const member = (name, universe, summary, status, source = releaseSources.US) => ({ name, universe, summary, status, source,
  appearances: titles.filter(title => title.characters.includes(name)).map(title => title.id) });
export const characters = [
  member('Doctor Doom', 'Latveria', 'Victor von Doom pairs a scientist’s mind with the authority of a ruler. The 2005 film offers a separate version of the character.', 'Confirmed role · Robert Downey Jr.', d23),
  member('Steve Rogers', mcu, 'The wartime volunteer behind the first Captain America shield. His loyalties to Peggy, Bucky and the Avengers have often pulled in different directions.', 'Confirmed role · Chris Evans', d23),
  member('Peggy Carter', mcu, 'An Allied agent whose work with Steve predates the Avengers by decades. Their wartime story begins in The First Avenger.', 'Confirmed role · Hayley Atwell', d23),
  member('Thor', mcu, 'An Asgardian who came to Earth as an exile and stayed connected to it through the Avengers and his brother Loki.', 'Announced cast · Chris Hemsworth'),
  member('Loki', mcu, 'Thor’s brother runs into the TVA after escaping custody in 2012. The series follows that particular branch of his life.', 'Announced cast · Tom Hiddleston'),
  member('Sam Wilson', mcu, 'A veteran and former Falcon, Sam must decide what Captain America’s shield means in his own hands.', 'Announced cast · Anthony Mackie'),
  member('Yelena Belova', mcu, 'A former Widow finds unlikely allies among the operatives gathered in Thunderbolts*.', 'Announced cast · Florence Pugh'),
  member('Shuri', mcu, 'Wakanda’s inventor and princess faces new responsibilities after the death of her brother.', 'Announced cast · Letitia Wright'),
  member('Namor', mcu, 'The ruler of Talokan guards the independence of his underwater people. Wakanda becomes both a rival and a possible ally.', 'Announced cast · Tenoch Huerta Mejía'),
  member('Reed Richards', four, 'The Fantastic Four’s scientist approaches cosmic threats as problems to solve. His family often sees what an equation misses.', 'Announced cast · Pedro Pascal'),
  member('Sue Storm', four, 'Her force fields protect the team; her diplomacy makes her one of its most public voices.', 'Announced cast · Vanessa Kirby'),
  member('Johnny Storm', four, 'Sue’s brother is an astronaut with the ability to fly and engulf himself in flame.', 'Announced cast · Joseph Quinn'),
  member('Ben Grimm', four, 'The team’s pilot keeps his sense of humor and his loyalties after cosmic rays give him a rock-like exterior.', 'Announced cast · Ebon Moss-Bachrach'),
  member('Professor X', xmen, 'Charles Xavier built a school around the idea that mutants and humans can live together.', 'Announced cast · Patrick Stewart'),
  member('Magneto', xmen, 'Erik Lehnsherr trusts mutant power to protect his people, bringing him into recurring conflict with his old friend Xavier.', 'Announced cast · Ian McKellen'),
  member('Cyclops', xmen, 'Scott Summers brings discipline to the X-Men and controls his optic blasts with a visor.', 'Announced cast · James Marsden'),
  member('Spider-Man', spider, 'Several film continuities follow a Peter Parker. No Way Home gives three of them a reason to meet.', 'Background reading · no casting claim', sony('spidermannowayhome'))
];
const event = (year,name,summary,titleId) => ({year,name,summary,titleId,source:index.get(titleId).source});
export const timeline = [
  event('2000','Xavier opens the doors','Wolverine and Rogue discover a school built to give mutants a place in the world.','x-men'),
  event('2012','The Avengers assemble','Loki’s invasion forces six heroes to work as a team in New York.','avengers'),
  event('2016','The team divides','Disagreement over government oversight splits Steve Rogers and Tony Stark.','civil-war'),
  event('2018','The six Stones','Thanos completes the Infinity Gauntlet. The consequences reach far beyond Earth.','infinity-war'),
  event('2019','The time heist','The surviving Avengers revisit their past. One encounter creates an escape route for Loki.','endgame'),
  event('2021','The TVA intervenes','An alternate Loki learns who is policing the branching timelines.','loki-1'),
  event('2022','Incursions explained','On another Earth, Strange hears what can happen when two universes collide.','multiverse-of-madness'),
  event('2023','The branching timelines','Loki must choose what it means to protect the lives on each branch.','loki-2'),
  event('2025','The New Avengers','An uneasy group of operatives acquires a public identity.','thunderbolts'),
  event('2025','Another Earth','A retro-futuristic world has its own family of protectors: the Fantastic Four.','first-steps'),
  {year:'2026',name:'The road to Doomsday',summary:'Marvel’s announced premise brings heroes from three universes into one crisis.',source:releaseSources.US}
];
export const videos = [
  {name:'Final trailer', date:'2026-11-23', url:'https://www.youtube.com/watch?v=hGaXQ8L_Z28', summary:'Marvel Entertainment · English, UK cut. Contains late-campaign footage and returning-character reveals.', duration:'3:15'},
  {name:'The Return', date:'2026-11-18', url:'https://www.youtube.com/watch?v=MM7OgiblqrQ', summary:'Marvel India · English. A short character-focused preview ahead of the India release.'},
  {name:'India special look', date:'2026-10-28', url:releaseSources.India, summary:'Marvel India · English. Includes the revised 17 December India theatrical date.'},
  {name:'Official Telugu trailer', date:'2026-07-20', url:'https://www.youtube.com/watch?v=oZADNe0wQqo', summary:'Marvel India · Telugu audio. The July end card predates the updated India release date.'}
];
export const news = [
  { name:'Disney adds a ticket link to the new trailer', date:'2026-11-23', url:'https://thewaltdisneycompany.com/news/movie-ticketing-disney-plus-avengers-doomsday/', summary:'Disney described a route from the Disney+ trailer to Fandango ticketing. Availability depends on market.' },
  { name:'India gets an earlier opening', date:'2026-10-28', url:releaseSources.India, summary:'Marvel India gives 17 December for the theatrical opening in English, Hindi, Tamil and Telugu.' },
  { name:'Marvel releases its theatrical trailer', date:'2026-07-20', url:releaseSources.UK, summary:'Disney’s UK announcement dates its local opening to 16 December and names the returning ensemble.' }
];
function q(level,question,options,answer,explanation,titleId) {
  return {level,question,options,answer,explanation,source:index.get(titleId).source};
}
export const quiz = [
  q('Easy','Who wields the shield at the center of Brave New World?',['Bucky Barnes','Sam Wilson','Bruce Banner','Scott Lang'],1,'Sam takes on the Captain America role after his years as the Falcon.','brave-new-world'),
  q('Easy','Which four-person team includes Sue Storm?',['The Defenders','The X-Men','The Fantastic Four','The Guardians'],2,'Sue is the Invisible Woman, alongside Reed, Johnny and Ben.','first-steps'),
  q('Easy','Which metal-clawed mutant travels with young Laura?',['Wolverine','Magneto','Beast','Nightcrawler'],0,'Logan protects Laura, a young mutant with abilities like his own.','logan'),
  q('Easy','Which character collects six Infinity Stones in Infinity War?',['Red Skull','Loki','Ultron','Thanos'],3,'Thanos assembles the stones in his Gauntlet.','infinity-war'),
  q('Medium','Which object lets Loki escape from New York during the time heist?',['The Eye of Agamotto','The Tesseract','Mjolnir','The Darkhold'],1,'The Tesseract falls within his reach during the trip to 2012.','endgame'),
  q('Medium','What is TVA short for?',['Temporal Variant Alliance','Timeline Verification Agency','Time Variance Authority','Time Vector Assembly'],2,'The Time Variance Authority investigates timeline deviations.','loki-1'),
  q('Medium','Which nation does Namor lead?',['Talokan','Latveria','Sokovia','Wakanda'],0,'Namor defends the underwater nation introduced in Wakanda Forever.','wakanda-forever'),
  q('Medium','What does Xavier run when Wolverine and Rogue meet him?',['A space program','A school for mutants','A newspaper','A weapons laboratory'],1,'Xavier’s school gives young mutants an education and a refuge.','x-men'),
  q('Hard','Whose consciousness travels back to 1973 in Days of Future Past?',['Mystique','Magneto','Rogue','Wolverine'],3,'Kitty Pryde sends Logan’s consciousness back into his younger body.','days-of-future-past'),
  q('Hard','Which young traveler opens star-shaped portals between universes?',['Cassie Lang','America Chavez','Sylvie','Monica Rambeau'],1,'America’s power takes her and Doctor Strange across alternate realities.','multiverse-of-madness'),
  q('Hard','Which WandaVision character crosses the Westview boundary and later joins The Marvels?',['Monica Rambeau','Darcy Lewis','Agatha Harkness','Sharon Carter'],0,'Monica develops powers connected to electromagnetic energy.','wandavision'),
  q('Hard','In Loki, what is the name of the man at the Citadel at the End of Time?',['The Collector','The High Evolutionary','He Who Remains','The Grandmaster'],2,'Loki and Sylvie find He Who Remains at the end of the first season.','loki-1')
];

// Ordinal viewing suggestions within the MCU. These numbers never represent calendar
// years: the TVA sits outside normal time, and several stories overlap or revisit events.
const mcuStoryOrder = [
  'first-avenger', 'iron-man', 'thor', 'avengers', 'winter-soldier', 'age-of-ultron',
  'civil-war', 'black-panther', 'doctor-strange', 'ragnarok', 'infinity-war', 'endgame',
  'loki-1', 'loki-2', 'wandavision', 'shang-chi', 'falcon-winter-soldier',
  'far-from-home', 'no-way-home', 'multiverse-of-madness', 'wakanda-forever',
  'quantumania', 'the-marvels', 'brave-new-world', 'thunderbolts'
];
for (const [ordinal, id] of mcuStoryOrder.entries()) index.get(id).chronology = ordinal + 1;
