/* MUN Delegation Report engine.
   Builds every section from a curated library of UN and official sources.
   Citations are written as [[key]] and numbered by first appearance. */

const ACCESSED = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const SOURCES = {
  charter: { title: 'Charter of the United Nations (1945)', publisher: 'United Nations', url: 'https://www.un.org/en/about-us/un-charter/full-text' },
  paris: { title: 'Paris Agreement, FCCC/CP/2015/10/Add.1', publisher: 'UNFCCC (2015)', url: 'https://unfccc.int/process-and-meetings/the-paris-agreement' },
  ipcc: { title: 'AR6 Synthesis Report: Summary for Policymakers', publisher: 'Intergovernmental Panel on Climate Change (2023)', url: 'https://www.ipcc.ch/report/ar6/syr/' },
  ncqg: { title: 'COP29 outcomes: New collective quantified goal on climate finance', publisher: 'UNFCCC (2024)', url: 'https://unfccc.int/cop29' },
  npt: { title: 'Treaty on the Non-Proliferation of Nuclear Weapons (1968)', publisher: 'UN Office for Disarmament Affairs', url: 'https://www.un.org/disarmament/' },
  tpnw: { title: 'Treaty on the Prohibition of Nuclear Weapons, A/CONF.229/2017/8', publisher: 'United Nations (2017)', url: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26' },
  res2231: { title: 'Security Council resolution 2231 (2015)', publisher: 'UN Security Council', url: 'https://undocs.org/S/RES/2231(2015)' },
  sipri: { title: 'SIPRI Yearbook: Armaments, Disarmament and International Security', publisher: 'Stockholm International Peace Research Institute', url: 'https://www.sipri.org/yearbook' },
  ga78: { title: 'Seizing the opportunities of safe, secure and trustworthy AI systems, A/RES/78/265', publisher: 'UN General Assembly (2024)', url: 'https://undocs.org/A/RES/78/265' },
  pact: { title: 'Pact for the Future, A/RES/79/1 (incl. Global Digital Compact)', publisher: 'UN General Assembly (2024)', url: 'https://undocs.org/A/RES/79/1' },
  undl: { title: 'UN Digital Library: resolutions and official documents', publisher: 'United Nations', url: 'https://digitallibrary.un.org/' }
};

/* Topic modules. Text fields may use {country} {committee} {topic} {conference} and [[source]] tags. */
const MODULES = [
  {
    id: 'climate',
    name: 'Climate finance',
    keywords: ['climate', 'carbon', 'emission', 'warming', 'paris', 'finance', 'adaptation', 'energy', 'environment', 'loss and damage'],
    stance: "{country} supports a finance-led response to climate change that keeps the Paris Agreement temperature goals within reach. Its position is that developed Parties must deliver the climate finance they have committed to under Article 9, and that support should be directed to both mitigation and adaptation on the basis of common but differentiated responsibilities [[paris]].",
    events: [
      "2015: The Paris Agreement was adopted on 12 December 2015, committing Parties to hold the rise in global average temperature well below 2°C and to pursue efforts toward 1.5°C [[paris]].",
      "2016: The Paris Agreement entered into force on 4 November 2016 [[paris]].",
      "2023: The IPCC Sixth Assessment Report Synthesis concluded that human influence has unequivocally warmed the climate and that deep, rapid emissions cuts this decade are needed to keep 1.5°C within reach [[ipcc]].",
      "2024: COP29 in Baku set a New Collective Quantified Goal of at least US$300 billion per year by 2035 from developed countries, within an aspiration of US$1.3 trillion from all sources [[ncqg]]."
    ],
    strengths: [
      "Article 9 of the Paris Agreement states that developed country Parties shall provide financial resources to assist developing countries, giving your position a treaty basis [[paris]].",
      "The principle of common but differentiated responsibilities and respective capabilities lets your delegation argue for support without asking for charity [[paris]].",
      "The IPCC documents rising adaptation needs, which strengthens the case for finance directed to the countries most exposed to climate losses [[ipcc]].",
      "The 2024 NCQG is a recent consensus figure, so it can be cited as an agreed baseline rather than a new demand [[ncqg]]."
    ],
    weaknesses: [
      "The US$300 billion figure is a minimum that includes contributions from more sources than public budgets, which opponents may describe as diluting accountability [[ncqg]].",
      "A position centred on finance from others invites the question of what your own delegation is doing on domestic mitigation. Prepare your national targets before the session [[paris]].",
      "Some donors argue that the list of contributors should be broadened to include emerging economies. Expect pressure on this point and decide in advance how far you will move [[paris]].",
      "The IPCC calls for sharp emissions reductions this decade. A delegation that asks for finance without accepting faster cuts will be seen as inconsistent [[ipcc]]."
    ],
    poi: [
      { q: "If Article 9 places the obligation on developed countries, what is your own delegation's contribution to the global effort?", a: "Point to your domestic emissions targets and adaptation plans in your national contribution. Then invite the questioner to compare per-capita emissions and national capacity, which are the factors the principle of common but differentiated responsibilities is built on [[paris]]." },
      { q: "The US$300 billion goal is a minimum, and some donors have already missed earlier targets. Why should this committee endorse it?", a: "Shortfalls argue for stronger transparency and delivery, not for abandoning a goal agreed by consensus. Call for regular reporting against the NCQG baseline [[ncqg]]." },
      { q: "Is climate finance a substitute for emissions cuts, or do you accept that money cannot buy time?", a: "Finance and mitigation are complementary. The IPCC finds that near-term cuts are essential, and adaptation finance protects people from losses that will occur regardless of mitigation success [[ipcc]]." },
      { q: "How does your delegation's support for fossil-fuel industries at home square with the Paris temperature goal?", a: "Acknowledge the transition challenge openly. Propose a just-transition timeline with finance attached, rather than an immediate exit, and commit to reporting progress against it." }
    ],
    speech: {
      open: "Honourable Chair, distinguished delegates, the delegation of {country} welcomes the opportunity to address the {committee} on {topic}.",
      body: [
        "Our position is simple: ambition on emissions cannot be separated from finance.",
        "The Paris Agreement recognised this in Article 9, which places the obligation to provide financial resources on developed countries.",
        "The Agreement also rests on common but differentiated responsibilities and respective capabilities, a principle that gives every nation a fair basis for shared action.",
        "At COP29, Parties agreed a new collective goal of at least three hundred billion dollars a year by 2035. That figure is a floor, not a ceiling, and it must be delivered in full and on time.",
        "Our delegation therefore urges three measures. First, transparent reporting on every commitment made. Second, a balanced share of adaptation finance for the countries least able to absorb climate losses. Third, a clear link between finance and each nation's updated climate plan.",
        "The science is unambiguous. The IPCC has confirmed that near-term deep emissions cuts are required, and that adaptation cannot wait."
      ],
      close: "Honourable Chair, {country} stands ready to contribute to a compromise that is credible, equitable, and implementable. We look forward to the committee's support. Thank you."
    }
  },
  {
    id: 'nuclear',
    name: 'Nuclear disarmament and non-proliferation',
    keywords: ['nuclear', 'npt', 'disarmament', 'weapon', 'proliferation', 'arms', 'missile', 'deterrence', 'fissile'],
    stance: "{country} supports a strengthened non-proliferation and disarmament regime built on the Treaty on the Non-Proliferation of Nuclear Weapons, with verifiable, step-by-step reductions and no expansion of nuclear arsenals [[npt]].",
    events: [
      "1968: The NPT was opened for signature, and it entered into force in 1970. Article VI commits all Parties to pursue negotiations on nuclear disarmament [[npt]].",
      "2015: Security Council resolution 2231 endorsed the Joint Comprehensive Plan of Action on Iran's nuclear programme [[res2231]].",
      "2017: The Treaty on the Prohibition of Nuclear Weapons was adopted by a UN conference, and it entered into force in January 2021 [[tpnw]].",
      "2024: The SIPRI Yearbook reports that all nuclear-armed states are modernising their arsenals, which raises the stakes for verification and restraint [[sipri]]."
    ],
    strengths: [
      "Article VI of the NPT obliges every Party to pursue disarmament in good faith, a binding legal commitment that your delegation can quote directly [[npt]].",
      "IAEA safeguards provide a technical, neutral verification system that protects states which have renounced nuclear weapons [[npt]].",
      "Resolution 2231 shows that verified, multilateral arrangements can be endorsed by the Security Council, which supports a verification-first approach [[res2231]].",
      "The TPNW gives states a clear normative path, and your delegation can argue that it complements rather than replaces the NPT [[tpnw]]."
    ],
    weaknesses: [
      "Nuclear-armed states and their allies have not joined the TPNW and argue that it bypasses the NPT and does not bind non-signatories [[tpnw]].",
      "Delegations under extended deterrence arrangements may be asked how a disarmament commitment fits with reliance on nuclear protection [[npt]].",
      "The 2018 withdrawal from the JCPOA showed how fragile verified arrangements can be when one party exits, which opponents may use against long-term agreements [[res2231]].",
      "Verification depends on state cooperation. Your delegation must be ready to accept inspection of its own facilities if it asks others to do the same [[npt]]."
    ],
    poi: [
      { q: "After more than five decades, the NPT has not delivered full disarmament. Why should your delegation still rely on it?", a: "Acknowledge the slow pace, then argue that the NPT remains the regime's cornerstone and that its Article VI commitment is still binding. Progress depends on steps, not on abandoning the framework [[npt]]." },
      { q: "Does your security depend on extended nuclear deterrence, and is that compatible with a disarmament commitment?", a: "Separate the two issues. Support negative security assurances and transparency on doctrine, and argue that security guarantees should be reduced as verified steps are taken [[npt]]." },
      { q: "Who verifies compliance when a state withdraws from an agreement, as occurred with the JCPOA?", a: "Name the IAEA and the Security Council as the verification and response mechanisms. Argue for agreements that include clear review and reporting provisions [[res2231]]." },
      { q: "Is your delegation prepared to accept intrusive inspection of its own nuclear or dual-use facilities?", a: "Yes, under the existing safeguards framework. Offer to be the first to accept an enhanced transparency measure, if the committee adopts one." }
    ],
    speech: {
      open: "Honourable Chair, distinguished delegates, the delegation of {country} thanks you for the floor on {topic}.",
      body: [
        "Our commitment to a world free of nuclear weapons is rooted in law, not sentiment.",
        "Article VI of the Non-Proliferation Treaty obliges every party to pursue negotiations in good faith toward nuclear disarmament. That obligation is binding, and it is long overdue.",
        "Non-proliferation and disarmament are two halves of one bargain. Stronger verification through IAEA safeguards protects every state that has renounced these weapons.",
        "We also note the Treaty on the Prohibition of Nuclear Weapons, which gives states a clear normative path, and we urge all nuclear-armed states to engage with it constructively.",
        "Our delegation therefore proposes three steps. First, a verified freeze on the production of fissile material for weapons. Second, transparency on arsenal size and doctrine. Third, reaffirmed negative security assurances for non-nuclear states.",
        "Progress will not be instant. But every verified step reduces the risk that a regional dispute becomes a catastrophe.",
        "The humanitarian and environmental costs of any nuclear use would be borne by every nation, including those that never possessed a single warhead."
      ],
      close: "Honourable Chair, {country} asks this committee to choose verification over rhetoric, and progress over paralysis. Thank you."
    }
  },
  {
    id: 'ai',
    name: 'Artificial intelligence governance',
    keywords: ['ai', 'artificial intelligence', 'digital', 'algorithm', 'cyber', 'technology', 'data', 'machine', 'internet', 'automation'],
    stance: "{country} supports a risk-based, inclusive international framework for artificial intelligence, anchored in the UN system. The framework should promote safe, secure and trustworthy AI, protect human rights, and close the digital divide between states [[ga78]].",
    events: [
      "2024 (March): The General Assembly adopted resolution A/RES/78/265 on seizing the opportunities of safe, secure and trustworthy AI systems for sustainable development [[ga78]].",
      "2024 (September): Member States adopted the Pact for the Future, which annexes a Global Digital Compact on digital inclusion, data governance and human rights online [[pact]].",
      "2024: The Global Digital Compact committed states to closing digital divides, including in access to AI capacity and skills [[pact]].",
      "Ongoing: Member States continue to debate whether AI risk should be governed through binding rules, voluntary standards, or a mix of both. Check the latest UN Digital Library records before the session [[undl]]."
    ],
    strengths: [
      "Article 1(3) of the UN Charter commits the Organization to promoting human rights, and that commitment applies in digital environments [[charter]].",
      "A/RES/78/265 recognises that AI benefits should reach all countries, which supports a demand for technical assistance and capacity building [[ga78]].",
      "The Pact for the Future gives Member States agreed language on digital inclusion that your delegation can cite as a shared baseline [[pact]].",
      "Cross-border risks mean that national rules alone cannot protect citizens, which is a strong argument for multilateral standards [[pact]]."
    ],
    weaknesses: [
      "Some states argue that binding international rules would slow innovation and limit national sovereignty over technology policy [[charter]].",
      "Your delegation may be challenged if its own AI capacity is limited, since opponents can describe a call for assistance as a call for dependence [[ga78]].",
      "Military applications of AI, including autonomous weapons, remain contested. A silence on this question can weaken your credibility on human rights [[undl]].",
      "Non-binding instruments are often criticised as weak. Be ready to explain what enforcement or review mechanism your position supports [[pact]]."
    ],
    poi: [
      { q: "If the General Assembly resolution is non-binding, why should this committee treat it as a meaningful commitment?", a: "Argue that consensus texts shape state practice and that the resolution gives a shared vocabulary for testing and transparency. Propose a reporting mechanism to make it operational [[ga78]]." },
      { q: "How can a delegation that lacks domestic AI capacity credibly speak for the rights of its citizens?", a: "Capacity gaps are the reason for international cooperation. Argue that inclusion in standard-setting is the remedy for dependence, and cite the Global Digital Compact's commitment to closing divides [[pact]]." },
      { q: "Should autonomous weapons be excluded from any AI framework, and does your delegation support that exclusion?", a: "State your current position clearly. If your government has issued a statement on this, cite it. If not, say that human control over the use of force should be preserved, and that the matter needs its own forum [[undl]]." },
      { q: "Isn't a risk-based approach just a way to avoid binding rules for powerful companies?", a: "Explain that risk-based rules set the strictest obligations for the highest-risk uses, and that enforceable transparency and testing requirements can be added to that structure [[ga78]]." }
    ],
    speech: {
      open: "Honourable Chair, distinguished delegates, the delegation of {country} thanks you for the floor on {topic}.",
      body: [
        "Artificial intelligence offers real gains in health, education, and productivity. It also presents risks to human rights, security, and the stability of labour markets.",
        "Our position is that governance must be inclusive, risk-based, and anchored in the United Nations.",
        "General Assembly resolution 78/265 recognised that AI systems must be safe, secure, and trustworthy, and that their benefits should reach all countries. We build on that consensus.",
        "The Pact for the Future extended that logic through the Global Digital Compact, which commits Member States to close digital divides and to protect human rights online.",
        "Our delegation therefore urges three priorities. First, shared standards for transparency and testing of high-risk systems. Second, technical assistance so that developing countries can take part as designers, not only as consumers. Third, international human rights law applied fully in digital environments.",
        "No single state can regulate a technology that crosses every border. Cooperation is therefore not optional.",
        "Our delegation also stresses that rules must be written with civil society and the private sector at the table."
      ],
      close: "Honourable Chair, {country} is prepared to negotiate in good faith, and to accept commitments that are practical, verifiable, and respectful of national sovereignty. Thank you."
    }
  }
];

/* Fallback when no topic module matches. Every section is flagged for verification. */
const GENERIC = {
  id: 'generic',
  name: 'General agenda item',
  stance: "{country} supports a constructive, multilateral resolution of {topic} that respects sovereign equality and the principles of the Charter of the United Nations [[charter]]. Confirm this against your government's most recent official statement before the session.",
  events: [
    "1945: The Charter of the United Nations was signed in San Francisco, establishing the framework for collective action on peace, security and human rights [[charter]].",
    "Recent practice: Find the latest resolutions on {topic} in the relevant committee, using the UN Digital Library, and note the vote history [[undl]].",
    "National record: Pull your government's most recent statements to the UN on {topic}. These are the strongest evidence of your current position [[undl]]."
  ],
  strengths: [
    "The Charter gives a neutral legal basis for any proposal on {topic}, since it commits Members to peaceful settlement and cooperation [[charter]].",
    "Your delegation's notes can be turned into sourced arguments. Each claim must be matched to a UN document or official statement before you use it in committee."
  ],
  weaknesses: [
    "The built-in library has no dedicated module for {topic}, so the sources here are general. Opponents may quote recent resolutions that you have not yet read [[undl]].",
    "A position that rests on national interest alone will be challenged. Link it explicitly to shared objectives in the Charter [[charter]].",
    "Without verified statistics, your claims can be easily challenged. Replace any figure you cannot cite with a qualitative argument."
  ],
  poi: [
    { q: "What evidence supports your delegation's claim that its approach to {topic} will work in practice?", a: "Cite the most recent UN or government data you have. If nothing is verified, concede the point and pivot to the mechanism you propose for monitoring results." },
    { q: "How does your position protect the rights of the people most affected by {topic}?", a: "Name the affected group explicitly and point to the specific safeguard in your draft resolution or working paper." },
    { q: "Would your delegation accept an independent review of its proposal?", a: "Yes, under conditions you can state: scope, timeline, and the body that reports the results." },
    { q: "Isn't your position simply a restatement of national interest?", a: "Acknowledge the national interest openly, then show where it aligns with shared objectives under the Charter [[charter]]." }
  ],
  speech: {
    open: "Honourable Chair, distinguished delegates, the delegation of {country} thanks you for the floor on {topic}.",
    body: [
      "Our position is grounded in the Charter of the United Nations, in the principle of sovereign equality, and in a firm commitment to multilateral solutions.",
      "We recognise that {topic} affects every region, and that no delegation can address it alone.",
      "Our delegation therefore urges three priorities. First, clear and measurable objectives that every party can monitor. Second, support for those least able to implement commitments without assistance. Third, transparent reporting so that progress can be verified.",
      "We have listened carefully to the concerns raised in this room, and we have sought to reflect them in our approach.",
      "Our delegation is prepared to accept reasonable compromise, provided that the final outcome is practical and implementable.",
      "Our delegation believes that a clear mandate, adequate resources, and a realistic timetable are the foundations of any durable outcome.",
      "We will therefore engage in good faith with amendments that strengthen implementation.",
      "The credibility of this committee depends on whether its decisions are carried out. That is the standard we ask all delegations to apply."
    ],
    close: "Honourable Chair, {country} looks forward to constructive engagement with all delegations. Thank you."
  }
};

function fillTpl(text, input) {
  const conf = input.conference || 'the conference';
  return text
    .replace(/\{country\}/g, input.country)
    .replace(/\{committee\}/g, input.committee)
    .replace(/\{topic\}/g, input.topic)
    .replace(/\{conference\}/g, conf);
}

function pickModule(input) {
  const hay = (input.topic + ' ' + input.committee + ' ' + (input.notes || '')).toLowerCase();
  let best = null, bestScore = 0;
  for (const m of MODULES) {
    const score = m.keywords.reduce((s, k) => s + (hay.includes(k) ? 1 : 0), 0);
    if (score > bestScore) { best = m; bestScore = score; }
  }
  return best || GENERIC;
}

function generateReport(input) {
  const mod = pickModule(input);
  const generic = mod.id === 'generic';
  const ctx = { map: new Map() };
  // Replace [[key]] tags with numbers, in order of first appearance.
  const cite = (t) => fillTpl(t, input).replace(/\[\[(\w+)\]\]/g, (_, k) => {
    if (!SOURCES[k]) return '';
    if (!ctx.map.has(k)) ctx.map.set(k, ctx.map.size + 1);
    return '[' + ctx.map.get(k) + ']';
  });

  const extras = (input.extras || []).filter(e => e.k && e.v);
  const notesLine = input.notes ? `Your position paper notes: ${input.notes}` : null;

  const sections = [];

  // 1. Stance
  const stanceParas = [cite(mod.stance)];
  if (notesLine) stanceParas.push(notesLine);
  if (extras.length) stanceParas.push('Additional context: ' + extras.map(e => `${e.k}: ${e.v}`).join('; ') + '.');
  sections.push({
    title: 'Delegation stance', paras: stanceParas,
    flag: generic
      ? 'Limited sources: no topic module matched this agenda. Verify the stance against your government\u2019s latest official statement.'
      : 'Country-specific positions are not in the library. Confirm this stance against your government\u2019s latest statement to the UN.'
  });

  // 2. Events
  sections.push({ title: 'Related events', bullets: mod.events.map(cite), flag: generic ? 'Limited sources: check the latest records in the UN Digital Library.' : null });

  // 3. Strengths
  const strengths = mod.strengths.map(cite);
  if (input.notes) strengths.push('Build from your notes: convert each point in your position paper into a claim with a UN or official source before using it.');
  sections.push({ title: 'Strengths', bullets: strengths, flag: null });

  // 4. Weaknesses
  sections.push({ title: 'Weaknesses and vulnerabilities', bullets: mod.weaknesses.map(cite), flag: null });

  // 5. POIs
  sections.push({ title: 'Strong points of information', pois: mod.poi.map(p => ({ q: cite(p.q), a: cite(p.a) })), flag: null });

  // 6. Speech
  const sp = mod.speech;
  const speechParts = [sp.open, ...sp.body, sp.close].map(t => fillTpl(t, input));
  const speechText = speechParts.join(' ');
  const wordCount = speechText.split(/\s+/).filter(Boolean).length;
  sections.push({ title: 'Draft speech (about 1 minute 30 seconds)', speechParas: speechParts, wordCount, flag: null });

  // 7. Sources
  const refs = [...ctx.map.entries()].sort((a, b) => a[1] - b[1]).map(([k, n]) => ({ n, ...SOURCES[k] }));
  sections.push({ title: 'Sources', refs, flag: null });

  return {
    meta: {
      conference: input.conference || '', country: input.country, committee: input.committee, topic: input.topic,
      moduleName: mod.name, generic, accessed: ACCESSED, extras,
      generated: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
    },
    sections
  };
}

if (typeof module !== 'undefined') module.exports = { generateReport, MODULES, GENERIC, SOURCES };
