/* ==========================================================================
   CVAS — site content
   --------------------------------------------------------------------------
   THIS IS THE FILE TO EDIT. The symposium page and the partner directory
   both build themselves from what is here.

   Text in [SQUARE BRACKETS] is content CEPAR still has to supply. It renders
   highlighted on the page so nothing unfinished goes live by accident.

   Plain JavaScript (not JSON) so the pages also work when opened straight
   from the file system, with no web server.
   ========================================================================== */

var CVAS_DATA = {

  /* ----------------------------------------------------------------------
     YEARS — one entry per symposium. The page shows the newest first.
     `sessions` drives both the session cards and the slideshow.
     `photos` are 2024 file ids, or 'year/name' for assets/photos/<year>/<name>.jpg.
     `corners` are the two pictures in the year page's header: assets/photos/header/<name>.jpg,
     top right first, then bottom left.
     `deck` is the speaker's slides as pictures: assets/slides/<folder>/01.jpg
     onward, `pages` of them. Every "View slides" link opens slides/<year>-<name>.html,
     which shows those same pages. Once CEPAR clears a full deck, add its address to
     that session's deck, as in full: 'https://…', and the links open it instead.
     Add complete: true if no pages were left out, to drop the "Selected slides" note. Leave it null for a session with no slides.
     A session of kind 'Program' shows the day's schedule; its `speaker` is the date.

     BEFORE THIS SITE IS SHARED OR PUBLISHED: every speaker, or CEPAR on their
     behalf, has to agree to their slides being shown, and the people in the
     photos to being pictured. Pages with patients, faces, personal stories or
     private contact details have already been left out.
     ---------------------------------------------------------------------- */
  years: [

    {
      year: '2023',
      corners: ['2023-program', '2023-talk'],
      name: 'Immigrant Health Symposium',
      cover: '',
      coverPage: '2023/program/01',  /* there are no 2023 photos yet, so the printed program stands in */
      coverNote: 'The 2023 program',
      attendance: '[N]',
      audience: '[ADD AUDIENCE BREAKDOWN]',
      keynote: '[ADD KEYNOTE]',
      headline: 'The first symposium',
      blurb: '[ADD ONE PARAGRAPH ON WHY THE SYMPOSIUM STARTED — the gap it was built to fill.]',
      when: [
        ['Date', 'Friday, October 27, 12–5pm']
      ],
      facts: [
        ['Attendees', '[N]'],
        ['Main event', 'Community Voices Panel'],
        ['Breakout sessions', 'Nine, in three rounds'],
        ['New that year', 'The first one']
      ],
      sessions: [
        {
          id: 'asylum-evaluations',
          kind: 'Panel',
          title: 'Asylum Evaluations: A Family Doctor’s Perspective',
          speaker: 'Lucy M. Candib, MD',
          room: '221',
          summary: 'Caring for patients going through asylum, how scars may have come about, and delivering trauma-informed care with proper training.',
          photos: [],
          deck: { folder: '2023/candib', pages: 14 }
        },
        {
          id: 'program',
          kind: 'Program',
          title: 'The program for the day',
          speaker: 'October 27, 2023',
          room: '',
          summary: 'A community voices panel, then three rounds of breakout sessions.',
          photos: [],
          deck: { folder: '2023/program', pages: 1, word: 'page' }
        }
      ]
    },

    {
      year: '2024',
      corners: ['2024-auditorium', '2024-breakout'],
      name: 'Immigrant Health Symposium',
      cover: 'img_8365',
      more: ['img_8373', 'img_8374'],
      attendance: '152 registered',
      audience: 'Largely Tufts — medicine, dental, public health and undergraduate. [ADD FULL BREAKDOWN]',
      keynote: 'Dr. Aura Obando',
      headline: 'The second symposium',
      blurb: 'The second year kept the three-part shape of the first: a keynote, a panel of people speaking from their own experience of the asylum system, and concurrent breakout rooms in the afternoon.',
      when: [
        ['Date', 'Saturday, October 5, 9:30am–3:30pm'],
        ['Place', 'Medical Education Building']
      ],
      facts: [
        ['Attendees', '152 registered'],
        ['Keynote', 'Dr. Aura Obando'],
        ['Breakout rooms', 'Four'],
        ['Funding', 'Six Tufts sources']
      ],
      sessions: [
        {
          id: 'keynote-obando',
          kind: 'Keynote',
          title: 'Immigrant Health and Advocacy',
          speaker: 'Dr. Aura Obando',
          room: 'DeBlois Auditorium',
          summary: 'Immigration as a social driver of health, the situation in Massachusetts, and ways for clinicians to advocate.',
          photos: ['img_8365', 'img_8366'],
          deck: { folder: '2024/obando', pages: 23 }
        },
        {
          id: 'lived-experience',
          kind: 'Panel',
          title: 'Lived experience panel',
          speaker: 'Community speakers',
          room: 'DeBlois Auditorium',
          summary: 'Speakers describe the asylum process in their own words.',
          photos: ['2024/header/panel'],
          deck: null
        },
        {
          id: 'health-tech',
          kind: 'Breakout room 3',
          title: 'Health Tech Without Borders',
          speaker: 'Stella Nam, MS',
          room: 'Breakout room 3',
          summary: 'Delivering care where health systems have broken down.',
          photos: [],
          deck: { folder: '2024/nam', pages: 3 }
        },
        {
          id: 'advocacy-solidarity',
          kind: 'Panel',
          title: 'Immigrant Health and Medical Professionals’ Role — Advocacy, Charity or Solidarity?',
          speaker: 'Julia Koehler, MD',
          room: 'Breakout room 2',
          summary: 'ICE raids in New Bedford, the uneven weight of COVID across Boston neighborhoods, Chelsea as an “essential city,” and the line between individual solidarity and policy-level advocacy.',
          photos: ['img_8373', 'img_8374'],
          deck: { folder: '2024/koehler', pages: 18 }
        },
        {
          id: 'supporting-patients',
          kind: 'Panel',
          title: 'Charity, Advocacy or Solidarity? Supporting immigrant patients',
          speaker: 'Lara Jirmanus, MD, MPH',
          room: 'Breakout room 2',
          summary: 'How immigration policy shapes health, and what hospitals and clinicians can do about it.',
          photos: [],
          deck: { folder: '2024/jirmanus', pages: 32 }
        },
        {
          id: 'program',
          kind: 'Program',
          title: 'The program for the day',
          speaker: 'October 5, 2024',
          room: '',
          summary: 'A keynote and panel in the morning, two blocks of breakout rooms in the afternoon, and a closing performance.',
          photos: [],
          deck: { folder: '2024/program', pages: 1, word: 'page' }
        }
      ]
    },

    {
      year: '2025',
      corners: ['2025-keynote', '2025-programs'],
      name: 'Community Voices and Advocacy Symposium',
      cover: '2025/keynote',
      more: ['2025/programs', '2025/brochure'],
      attendance: '121',
      audience: 'Tufts affiliates only. [ADD FULL BREAKDOWN]',
      keynote: 'Councilor Julia Mejia',
      headline: 'Renamed, and narrowed',
      blurb: 'For its first two years, this was the Immigrant Health Symposium. In 2025 it took a new name. The people at the center of it stayed the same.',
      /* The "What changed" section, right under the header. */
      change: {
        from: 'Immigrant Health Symposium', fromYears: '2023 and 2024',
        to: 'Community Voices and Advocacy Symposium', toYears: '2025',
        article: 'the-name',
        also: [
          ['A shorter day', 'The symposium ran from 12 to 4pm. The year before, it ran from 9:30am to 3:30pm.'],
          ['More in the weeks before', 'Five lunch events with student groups filled the two weeks leading up to the day.'],
          ['For the Tufts community', 'Attendance was limited to Tufts affiliates.']
        ]
      },
      /* The lived experiences panel. Add a person here only once they have said yes to being on the site. */
      panel: [
        { name: '[PANELIST NAME]', role: '[ROLE, ORGANIZATION]', bio: '[SHORT BIO]', more: '[FULL BIO]' },
        { name: '[PANELIST NAME]', role: '[ROLE, ORGANIZATION]', bio: '[SHORT BIO]', more: '[FULL BIO]' },
        { name: '[PANELIST NAME]', role: '[ROLE, ORGANIZATION]', bio: '[SHORT BIO]', more: '[FULL BIO]' }
      ],
      when: [
        ['Date', 'Friday, November 7, 12–4pm'],
        ['Place', 'Medical Education Building']
      ],
      facts: [
        ['Attendees', '121'],
        ['Keynote', 'Councilor Julia Mejia'],
        ['Breakout rooms', 'Five'],
        ['New that year', 'Renamed; Tufts affiliates only']
      ],
      sessions: [
        {
          id: 'opening-mejia',
          kind: 'Keynote',
          title: 'Opening remarks',
          speaker: 'Councilor Julia Mejia',
          room: '114',
          summary: 'The Boston City Councilor At-Large opened the day.',
          bio: 'Councilor Julia Mejia is the first Afro-Latina to hold a seat on the Boston City Council. She came from the Dominican Republic to Dorchester at age 5, and worked as a community organizer before running for office. She won her first term by a single vote.',
          article: 'opening-remarks', articleLabel: 'Read the speech',
          photos: ['2025/keynote'],
          deck: null
        },
        {
          id: 'lived-experiences-2025',
          kind: 'Keynote panel',
          title: 'Lived experiences panel',
          speaker: 'Community speakers',
          room: '114',
          summary: 'Community members and advocates on navigating the US healthcare system. The slides are from Saheli, which supports South Asian and Arab survivors of domestic and sexual violence.',
          photos: [],
          deck: { folder: '2025/saheli', pages: 7 }
        },
        {
          id: 'exam-room-state-house',
          kind: 'Breakout room 216B',
          title: 'From the Exam Room to the State House',
          speaker: 'Dr. Aura Obando',
          room: '216B',
          summary: 'Taking what is seen in clinic into policy advocacy.',
          bio: 'Dr. Aura Obando is an internist, pediatrician and addiction medicine doctor. She is medical director for the Family Team at Boston Health Care for the Homeless Program, where she cares for families and young people experiencing homelessness. She led the 2025 breakout on taking clinical experience into policy.',
          photos: [],
          deck: { folder: '2025/obando', pages: 34 }
        },
        {
          id: 'enforcement-landscape',
          kind: 'Breakout room 216A',
          title: 'Landscape of Immigration Enforcement',
          speaker: 'Elizabeth Badger',
          room: '216A',
          summary: 'How enforcement operates, and what it means for patients who are afraid to seek care.',
          photos: [],
          deck: { folder: '2025/badger', pages: 6 }
        },
        {
          id: 'resources-federal-changes',
          kind: 'Breakout room 216A',
          title: 'Resources for Immigrants and Responses to Federal Policy Changes',
          speaker: 'Chloe Cable',
          room: '216A',
          summary: 'What is available to immigrant patients, and how that has shifted with federal policy.',
          photos: [],
          deck: { folder: '2025/cable', pages: 9 }
        },
        {
          id: 'immigrant-refugee-health',
          kind: 'Breakout room 220',
          title: 'Immigrant and Refugee Health',
          speaker: 'Dr. Majed Abbas',
          room: '220',
          summary: 'Clinical care for newly arrived patients.',
          photos: [],
          deck: { folder: '2025/abbas', pages: 26 }
        },
        {
          id: 'asset-based-approach',
          kind: 'Breakout room 219',
          title: 'An asset-based approach to improving health in an immigrant community',
          speaker: 'Dr. Keith Nokes',
          room: '219',
          summary: 'Building on what a community already has rather than cataloging what it lacks.',
          photos: [],
          deck: { folder: '2025/nokes', pages: 20 }
        },
        {
          id: 'nyc-issues',
          kind: 'Lead-up workshop',
          title: 'Selected issues from New York City',
          speaker: 'Sam Solomon',
          room: '216A',
          summary: 'A legal advocacy workshop on October 28, ahead of the symposium: how New York City widened health care access for undocumented immigrants.',
          photos: [],
          deck: { folder: '2025/solomon', pages: 10 }
        },
        {
          id: 'program',
          kind: 'Program',
          title: 'The program for the day',
          speaker: 'November 7, 2025',
          room: '',
          summary: 'Lunch, opening remarks and a panel together, then two rounds of breakout rooms.',
          photos: [],
          deck: { folder: '2025/program', pages: 2, word: 'page' }
        }
      ]
    }
  ],

  /* ----------------------------------------------------------------------
     PARTNERS — the directory. `field` and `years` drive the filters, so
     reuse an existing spelling rather than inventing a near-duplicate.
     `sort` is the surname, used for the A–Z ordering.
     ---------------------------------------------------------------------- */
  partners: [
    {
      name: 'Lucy M. Candib, MD', sort: 'Candib',
      org: 'UMass Chan Medical School', photo: '',
      field: 'Family medicine', years: ['2023', '2024'],
      bio: 'Professor Emerita at UMass Chan Medical School and a family physician whose work centers on trauma-informed primary care. At the 2023 symposium she presented “Asylum Evaluations: A Family Doctor’s Perspective.” She spoke on caring for patients going through asylum, how scars may have come about, and what training a clinician needs before taking that work on.',
      contact: '[ADD EMAIL]',
      links: [{ label: 'Slides: Asylum Evaluations', href: 'symposium.html#y=2023&s=asylum-evaluations' }]
    },
    {
      name: 'Julia Koehler, MD', sort: 'Koehler',
      org: 'Boston Children’s Hospital', photo: '',
      field: 'Immigrant health', years: ['2024', '2025'],
      bio: 'A physician whose work sits where infectious disease meets immigrant health in Greater Boston. Her 2024 panel set ICE raids in New Bedford and the uneven weight of COVID across Boston neighborhoods against the daily work of the clinic. She asks where individual solidarity ends and policy-level advocacy has to begin.',
      contact: '[ADD EMAIL]',
      links: [{ label: 'Slides: Advocacy, Charity or Solidarity?', href: 'symposium.html#y=2024&s=advocacy-solidarity' }]
    },
    {
      name: 'Stella Nam, MS', sort: 'Nam',
      org: 'Health Tech Without Borders', photo: '',
      field: 'Health technology', years: ['2024'],
      bio: 'A graduate of the Master of Science in Computational Biology at the Harvard T.H. Chan School of Public Health. She works as a data analyst in genomic medicine at MGH and the Broad Institute, and serves as Program Coordinator for Health Tech Without Borders. She led breakout room 3 on delivering care where health systems have broken down.',
      contact: '[ADD EMAIL]',
      links: [{ label: 'Slides: Health Tech Without Borders', href: 'symposium.html#y=2024&s=health-tech' }]
    },
    {
      name: 'Rakiya Mohamed, MPH', sort: 'Mohamed',
      org: 'Reliable Language Resources', photo: '',
      field: 'Language access', years: ['2024'],
      bio: 'Founder and Executive Director of Reliable Language Resources. The company provides healthcare interpreting and translation, and exists to close the communication gap between community members and their providers. [ADD HER ROLE AT THE SYMPOSIUM IN ONE SENTENCE]',
      contact: '[ADD EMAIL]',
      links: []
    },
    {
      name: 'Martha L. Forero, DMD', sort: 'Forero',
      org: 'Tufts University School of Dental Medicine', photo: '',
      field: 'Dental public health', years: ['2024'],
      bio: 'Assistant Professor at Tufts University School of Dental Medicine, in the Department of Public Health and Community Service and the Department of Pediatric Dentistry. She directs the Josiah Quincy school-based dental clinic and co-directs the pediatric community service-learning rotation. [ADD HER ROLE AT THE SYMPOSIUM IN ONE SENTENCE]',
      contact: '[ADD EMAIL]',
      links: []
    },
    {
      name: 'Israel Adeloye, DMD, MPH', sort: 'Adeloye',
      org: '[ORGANIZATION]', photo: '',
      field: 'Dental public health', years: ['2024'],
      bio: 'A general dentist with ten years of experience in public health dentistry across clinical and leadership roles. He currently lives and practices in the Bangor area. [ADD HIS ROLE AT THE SYMPOSIUM IN ONE SENTENCE]',
      contact: '[ADD EMAIL]',
      links: []
    },
    {
      name: 'Ayesiga Herbert', sort: 'Herbert',
      org: '[ORGANIZATION]', photo: '',
      field: 'Community advocacy', years: ['2024'],
      bio: 'A social worker from Uganda who works with marginalized communities, in both established and emerging organizations. He coordinates Uganda PFLAG and leads the Digital Inclusion Community of Practice under the Digital Human Rights Lab, after serving as Programs Director at Icebreakers Uganda. [CONFIRM WITH HIM HOW HE WOULD LIKE TO BE DESCRIBED BEFORE PUBLISHING]',
      contact: '[ADD EMAIL]',
      links: []
    },
    {
      name: 'Elizabeth Badger', sort: 'Badger',
      org: 'PAIR Project', photo: '',
      field: 'Immigration law', years: ['2024', '2025'],
      bio: 'Senior Staff Attorney at the Political Asylum/Immigration Representation (PAIR) Project, where she manages the Justice for Immigrant Families Program. She has worked in the field for 20 years, representing children and adults with complex needs. Led the 2025 breakout on the landscape of immigration enforcement.',
      contact: '[ADD EMAIL]',
      links: [{ label: 'Slides: Landscape of Immigration Enforcement', href: 'symposium.html#y=2025&s=enforcement-landscape' }]
    },
    {
      name: 'Dr. Majed Abbas', sort: 'Abbas',
      org: 'Lowell Community Health Center', photo: '',
      field: 'Immigrant health', years: ['2025'],
      bio: 'A family medicine physician, born and raised in the Boston area. He is a founding core faculty member of the Lowell Community Health Center Family Medicine Residency Program and teaches at Tufts University School of Medicine. Led the 2025 breakout on immigrant and refugee health.',
      contact: '[ADD EMAIL]',
      links: [{ label: 'Slides: Immigrant and Refugee Health', href: 'symposium.html#y=2025&s=immigrant-refugee-health' }]
    },
    {
      name: 'Dr. Keith Nokes', sort: 'Nokes',
      org: 'Greater Lawrence Family Health Center', photo: '',
      field: 'Community health', years: ['2025'],
      bio: 'A family physician at the Greater Lawrence Family Health Center since 2001, and its Director of Medical Student Education. He is an Assistant Professor at Tufts University School of Medicine, where he was a founding co-director of the Sam W. Ho Health Justice Scholars Program. Presented an asset-based approach to improving health in an immigrant community.',
      contact: '[ADD EMAIL]',
      links: [{ label: 'Slides: An asset-based approach', href: 'symposium.html#y=2025&s=asset-based-approach' }]
    },
    {
      name: 'Chloe Cable', sort: 'Cable',
      org: 'Massachusetts Attorney General’s Office', photo: '',
      field: 'Community advocacy', years: ['2025'],
      bio: 'Assistant Attorney General in the Health Care Division of the Massachusetts Attorney General’s Office. She brings enforcement actions against insurers, providers and other health care entities under the state’s consumer protection law. Presented on resources for immigrants and responses to federal policy changes.',
      contact: '[ADD EMAIL]',
      links: [{ label: 'Slides: Resources and Responses to Federal Policy Changes', href: 'symposium.html#y=2025&s=resources-federal-changes' }]
    },
    {
      name: 'Sam Solomon', sort: 'Solomon',
      org: '[ORGANIZATION]', photo: '',
      field: 'Immigration law', years: ['2025'],
      bio: '[ADD THREE SENTENCES]  Presented selected issues from New York City.',
      contact: '[ADD EMAIL]',
      links: [{ label: 'Slides: Selected issues from New York City', href: 'symposium.html#y=2025&s=nyc-issues' }]
    }
  ],

  /* ----------------------------------------------------------------------
     PARTNER PRESENTATIONS — grouped by topic on resources.html, one card each. A link to a
     session shows its first slide and opens its slides. Anything else gets a
     calendar picture with `label` under it.
     ---------------------------------------------------------------------- */
  resources: [
    {
      topic: 'Refugee and asylum care',
      items: [{
        title: 'Immigrant and Refugee Health',
        meta: 'Dr. Majed Abbas · 2025',
        href: 'symposium.html#y=2025&s=immigrant-refugee-health'
      }, {
        title: 'Asylum Evaluations: A Family Doctor’s Perspective',
        meta: 'Lucy M. Candib, MD · 2023',
        href: 'symposium.html#y=2023&s=asylum-evaluations'
      }]
    },
    {
      topic: 'Advocacy and solidarity in primary care',
      items: [{
        title: 'From the Exam Room to the State House',
        meta: 'Dr. Aura Obando · 2025',
        href: 'symposium.html#y=2025&s=exam-room-state-house'
      }, {
        title: 'An asset-based approach to improving health in an immigrant community',
        meta: 'Dr. Keith Nokes · 2025',
        href: 'symposium.html#y=2025&s=asset-based-approach'
      }, {
        title: 'Immigrant Health and Medical Professionals’ Role — Advocacy, Charity or Solidarity?',
        meta: 'Julia Koehler, MD · 2024',
        href: 'symposium.html#y=2024&s=advocacy-solidarity'
      }, {
        title: 'Charity, Advocacy or Solidarity? Supporting immigrant patients',
        meta: 'Lara Jirmanus, MD, MPH · 2024',
        href: 'symposium.html#y=2024&s=supporting-patients'
      }, {
        title: 'Immigrant Health and Advocacy',
        meta: 'Dr. Aura Obando · 2024',
        href: 'symposium.html#y=2024&s=keynote-obando'
      }]
    },
    {
      topic: 'Health technology',
      items: [{
        title: 'Health Tech Without Borders',
        meta: 'Stella Nam, MS · 2024',
        href: 'symposium.html#y=2024&s=health-tech'
      }]
    },
    {
      topic: 'Immigration law and policy',
      items: [{
        title: 'Landscape of Immigration Enforcement',
        meta: 'Elizabeth Badger · 2025',
        href: 'symposium.html#y=2025&s=enforcement-landscape'
      }, {
        title: 'Resources for Immigrants and Responses to Federal Policy Changes',
        meta: 'Chloe Cable · 2025',
        href: 'symposium.html#y=2025&s=resources-federal-changes'
      }, {
        title: 'Selected issues from New York City',
        meta: 'Sam Solomon · 2025',
        href: 'symposium.html#y=2025&s=nyc-issues'
      }]
    }
  ],

  /* ----------------------------------------------------------------------
     PARTNER ORGANIZATIONS — the moving row on the home and Community Partners pages.
     Add `logo` (an image in assets/logos/) once the organization has said yes. Until then its name shows.
     ---------------------------------------------------------------------- */
  organizations: [
    { name: 'Boston Health Care for the Homeless Program', logo: '' },
    { name: 'PAIR Project', logo: '' },
    { name: 'Saheli', logo: '' },
    { name: 'Lowell Community Health Center', logo: '' },
    { name: 'Greater Lawrence Family Health Center', logo: '' },
    { name: 'Health Tech Without Borders', logo: '' },
    { name: 'Reliable Language Resources', logo: '' }
  ],

  /* ----------------------------------------------------------------------
     OP-EDS, SPEECHES AND REFLECTIONS — voices.html lists them, and
     article.html#<id> shows one. The first article is the big one at the top.
     `body` is a list of paragraphs; a line starting with > is a pull quote.
     `name` is what the menu and the page call this space.
     ---------------------------------------------------------------------- */
  voices: {
    name: 'Perspectives',
    articles: [
      {
        id: 'opening-remarks', kind: 'Speech', title: 'Opening remarks',
        summary: '[ONE SENTENCE FROM THE SPEECH OR ABOUT IT]',
        author: 'Councilor Julia Mejia', role: 'Boston City Councilor At-Large', date: 'November 7, 2025',
        image: 'assets/photos/2025/keynote.jpg', caption: 'Councilor Julia Mejia opens the 2025 symposium. [PHOTO CREDIT]',
        image2: 'assets/photos/2025/programs.jpg', caption2: 'Programs from the 2025 symposium. [PHOTO CREDIT]',
        about: 'Councilor Julia Mejia gave the opening remarks at the 2025 Community Voices and Advocacy Symposium.',
        more: ['symposium.html#y=2025', 'Step inside 2025']
      },
      {
        id: 'the-name', kind: 'Op-ed', title: 'The story behind the name',
        summary: '[ONE SENTENCE ABOUT WHY THE NAME CHANGED]',
        author: '[ORGANIZER NAME]', role: '[ROLE]', date: '[DATE]',
        image: 'assets/photos/2025/brochure.jpg', caption: 'The 2025 brochure. [PHOTO CREDIT]',
        image2: 'assets/photos/header/2024-auditorium.jpg', caption2: 'The 2024 symposium. [PHOTO CREDIT]',
        about: '[ONE OR TWO SENTENCES ABOUT THE AUTHOR]',
        more: ['symposium.html#y=2025', 'Step inside 2025']
      },
      {
        id: 'reflection', kind: 'Reflection', title: '[TITLE OF A REFLECTION]',
        summary: '[ONE SENTENCE ABOUT IT]',
        author: '[NAME]', role: '[ROLE]', date: '[DATE]',
        image: 'assets/photos/header/2024-panel.jpg', caption: 'A breakout room in 2024. [PHOTO CREDIT]',
        image2: 'assets/photos/header/2025-programs.jpg', caption2: 'Programs from the 2025 symposium. [PHOTO CREDIT]',
        about: '[ONE OR TWO SENTENCES ABOUT THE AUTHOR]',
        more: ['symposium.html', 'See every year']
      }
    ],
    quotes: [
      { text: '[A QUOTE FROM AN ORGANIZER]', who: '[NAME]', role: '[ROLE, YEAR]' },
      { text: '[A QUOTE FROM AN ORGANIZER]', who: '[NAME]', role: '[ROLE, YEAR]' },
      { text: '[A QUOTE FROM AN ORGANIZER]', who: '[NAME]', role: '[ROLE, YEAR]' }
    ]
  },

  /* Where the contact form sends its messages: a form service's address. Empty means nothing is sent. */
  contactUrl: '',

  /* The RSVP form for the next symposium. Empty until there is one; the contact page then shows a button. */
  rsvpUrl: ''
};
