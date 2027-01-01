// ---------------------------------------------------------------------------
// EDIT THIS FILE. Everything personal on the site lives here.
// Text in [square brackets] is a placeholder. Anything still in brackets is
// hidden on the website and appears by itself once you fill it in.
// ---------------------------------------------------------------------------

// True once a value has been filled in (not empty, no [brackets]).
export const isSet = (v) => Boolean(v) && !/\[.*\]/.test(v)

export const me = {
  name: 'Maria Ishtiaq',
  fullName: 'Asst. Prof. Ms Maria Ishtiaq',
  title: 'Speech Therapist',
  city: 'Lahore',
  country: 'Pakistan',
  phone: '0315 0486815',
  whatsapp: '923150486815', // digits with country code, no plus
  logoPhoto: 'maria-profile.jpg', // small square photo beside the name
  aboutPhoto: 'maria-portrait.jpg', // a file in /public
  // Full links; empty ones are hidden.
  youtube: 'https://www.youtube.com/@mariaishtiaq1051',
  instagram: 'https://www.instagram.com/autismhubpk/',
  tiktok: 'https://www.tiktok.com/@speechbehavior.the',
  facebook: '',
}

export const yearsOfExperience = '11'

// Where clients can be seen. Checked against Marham in January 2027: update the
// timings and fees here whenever they change.
export const locations = [
  { name: 'Online', area: 'By video, from anywhere', online: true, fee: 'Rs. 2,500', times: [['Every day', '10 am to 1 pm, and 5 pm to 11 pm']] },
  { name: 'Masood Hospital', area: 'Garden Town, Lahore', fee: 'Rs. 3,000', times: [['Tue, Thu, Fri', '3:30 pm to 5:30 pm']] },
  { name: 'Iqraa Medical Complex Ext. Hospital', area: 'Johar Town, Lahore', fee: 'Rs. 3,500', times: [['Saturday', '5 pm to 7 pm']] },
  { name: 'Second Home Autism Center', area: 'Tulip Extension Block, Lahore', fee: 'Rs. 2,000', times: [['Mon to Sat', '9 am to 3 pm']] },
]

export const credentials = [
  ['MS, Speech and Language Therapy', 'Postgraduate training in assessing and treating speech and language.'],
  ['MS, Clinical Psychology', 'Postgraduate training in emotional, behavioural and psychological difficulties.'],
  ['BS, Applied Psychology', 'A foundation in how people learn, think and behave.'],
  ['Board Certified', 'Board Certified Pediatric Assessment Language Therapist.'],
  ['Professional Memberships', [
    'Psychological Society of Ireland: M14206',
    'Australia and New Zealand: 19165',
    'American Association: C2405069695',
    'Pakistan Association: 197',
  ]],
]

// Conferences, television and other professional activities. Photos live in
// /public/activities; shape is 'tall' (4:5), 'wide' (3:2)
// or 'poster' (9:5).
export const activities = [
  {
    title: 'Speaking at an International Conference in Malaysia',
    text: 'In June 2025 I was an oral presenter at the 2nd Malaysian International Integrative Healthcare Conference, organised by the University of Cyberjaya. My talk was “Assessment of Gastrointestinal, Sleep Problems, and their Impact on Quality of Life of Rural Populations in Tertiary Care Hospitals in Lahore”.',
    photos: [
      { file: 'conference-talk.jpg', shape: 'tall', alt: 'Maria Ishtiaq holding a microphone and presenting slides in a lecture hall', caption: 'Presenting the research' },
      { file: 'conference-certificate.jpg', shape: 'tall', alt: 'Maria Ishtiaq receiving a certificate of appreciation at the conference', caption: 'Receiving the certificate of appreciation' },
      { file: 'conference-poster.jpg', shape: 'poster', alt: 'Conference poster naming Ms. Maria Ishtiaq as an oral presenter', caption: 'The conference announcement' },
    ],
  },
  {
    title: 'On Television with Juggun Kazim',
    text: 'I was a guest on Juggun Kazim’s show, Morning @ Home, on PTV Home. Press play to watch a short clip.',
    // A YouTube Short: id is the part after "/shorts/", poster is its still image.
    short: { id: '84YCuRT9WxU', poster: 'tv-clip.jpg', title: 'Maria Ishtiaq on PTV Home with Juggun Kazim' },
    photos: [
      { file: 'tv-group.jpg', shape: 'wide', alt: 'Maria Ishtiaq, second from left, with the host and other guests on the television set', caption: 'With the host and fellow guests' },
      { file: 'tv-studio.jpg', shape: 'tall', alt: 'Maria Ishtiaq with the show’s host in the studio', caption: 'In the studio' },
    ],
  },
]

export const recognition = {
  text: 'Her dedication and global recognition stand as a true inspiration for our current students and an inspiration for the psychologists of tomorrow.',
  source: 'Lahore School of Behavioural Sciences, University of Lahore',
  note: 'From a post about Maria as an MS Clinical Psychology graduate, 2016–2019',
}

// Maria's profile on Marham. Update the rating and count now and then: they are
// copied from the profile and do not change by themselves.
export const marham = {
  url: 'https://www.marham.pk/online-consultation/speech-therapist/lahore/asst-prof-ms-maria-ishtiaq-8756/',
  rating: 4.6,
  count: 379,
  checked: 'January 2027',
}

// Real reviews, in the clients' own words, all rated "Satisfied". Leave text
// empty for a rating with no comment; those are listed by name under the cards.
// Use initials for anyone who hid their name on the original review.
export const reviews = [
  { name: 'Araiz Ali', date: '28 November 2026', text: 'My consultation with Ms. Maria Ishtiaq was an exceptionally gratifying experience. Her professional acumen, compassionate demeanour, and nuanced understanding of speech and fluency disorders are truly commendable. I particularly appreciated her empathetic approach and the confidence she instilled throughout the consultation. Her remarkable combination of clinical expertise and interpersonal sensitivity distinguishes her as an exemplary practitioner. I wholeheartedly recommend her to anyone seeking proficient and compassionate speech therapy.' },
  { name: "M. S. H.", date: "12 February 2025", text: "I have had an issue of stammering for the past 20 years, since childhood. I always feel shy due to this drawback in my life. I consulted Dr Maria Ishtiaq, a very wonderful doctor, I appreciate her. I have recovered much better, still going on to have treatment further. She is very kind, competent and hard-working. She guided me on the right pathway. … I consulted multiple brilliant doctors before. All disappointed me and said nothing is possible. Dr Maria made it possible. Your diagnosis is not with one doctor, you should visit, search and consult different doctors to be cured. Thanks." },
  { name: "S. I.", date: "16 November 2024", text: "My daughter is much improved now, Alhamdulillah. She has started making sentences. Much more confident in school now. Thanks to Ms Maria." },
  { name: "M. B.", date: "15 October 2024", text: "I'd love to share my wonderful experience with Dr. Maria. Her kindness and expertise have really helped me improve my speech skills and confidence. Her techniques are highly effective, and I've seen remarkable improvement in my speech skills. Highly recommended!" },
  { name: "Sana", date: "", text: "My son has got his speech therapy done from Dr Maria. She helped him a lot to develop his motor skills and to overcome his speech delay. Our experience is good with the doctor. It's a great time with her. Thanks to her for her time." },
  { name: "N. S.", date: "12 September 2024", text: "Miss Maria has a thorough knowledge about psychological issues specifically related to children. Her strategy helps the kid to learn speech in a quick way." },
  { name: "Samina Kousar", date: "27 September 2024", text: "This was my first session so far and I have decided to proceed with her. I am very hopeful she will be helpful in solving my son's speech issues." },
  { name: "M. S.", date: "19 November 2024", text: "Alhamdulillah, I'm satisfied with Dr. Maria as a therapist as well as a psychologist." },
  { name: 'Firdos Sajid', date: '26 December 2026', text: "She was very nice and I'm satisfied. She explained very well." },
  { name: 'Faryal Zahid', date: '14 December 2026', text: 'She made me understand the concerns I have.' },
  { name: "Rida Babar", date: "15 November 2024", text: "It was such a satisfying experience and she put her full effort into the sessions." },
  { name: "S. I.", date: "15 November 2024", text: "Alhamdulillah, we are appreciating marked improvement in her speech and confidence. She is now trying to make sentences." },
  { name: "Ayeza", date: "1 December 2024", text: "She is really competent and helpful. Highly recommended." },
  { name: "Fatima Imran", date: "24 January 2025", text: "Consultation session with the doctor went very well." },
  { name: "Ayeza", date: "20 November 2024", text: "Good support and guidance." },
  { name: "A.", date: "1 December 2024", text: "She is really caring and helpful. Highly recommended." },
  { name: "Shabbir Ahmad", date: "15 December 2024", text: "Overall very good." },
  { name: "Ayeza", date: "1 December 2024", text: "She is helpful and caring. Highly recommended." },
  { name: "Nusrullah Khan", date: "20 December 2024", text: "Good." },
  { name: "Izhaan", date: "15 January 2025", text: "Very good app and initiative, so convenient. Very good step taken to facilitate people who can consult doctors online." },
  { name: 'Nimra Khan', date: '3 December 2026', text: '' },
  { name: 'H.A', date: '22 November 2026', text: '' },
  { name: 'Taifoor Nawaz Khan', date: '21 November 2026', text: '' },
  { name: "Subha Munawar", date: "5 February 2025", text: "" },
  { name: "Abdul Bais", date: "24 October 2024", text: "" },
  { name: "Nadia", date: "22 October 2024", text: "" },
  { name: "Azka Arif", date: "18 October 2024", text: "" },
  { name: "Awais Ali", date: "13 October 2024", text: "" },
  { name: "Nadia", date: "10 October 2024", text: "" },
  { name: "Muhammad Musa Waheed", date: "5 October 2024", text: "" },
  { name: "Eman", date: "1 October 2024", text: "" },
  { name: "Rayyan", date: "16 September 2024", text: "" },
  { name: "Sehar Bilal", date: "11 September 2024", text: "" },
  { name: "Maha Basharat", date: "10 September 2024", text: "" },
]

// id is the part after "watch?v=" in a YouTube link.
export const videos = [
  { id: '', title: '[Your first video title]' },
  { id: '', title: '[Your second video title]' },
]

// Shown as two groups: children's services, then adult services.
export const childServices = [
  {
    slug: 'speech-delay', photo: 'toddler', title: 'Speech and Language Delay',
    short: 'For children who are late to talk, use few words, or find it hard to follow what is said to them.',
    intro: 'Some children understand far more than they can say. Others find both understanding and talking difficult. Therapy starts by working out which, then builds words and sentences through play and daily routines.',
    signs: ['Few or no words by 18 months', 'Not joining two words together by age two', 'Difficulty following simple instructions', 'Frustration when not understood'],
    help: ['An assessment of understanding, talking and play', 'Play-based sessions aimed at useful everyday words', 'Simple strategies parents can use at mealtimes, bath time and bedtime'],
  },
  {
    slug: 'speech-sounds', photo: 'father', title: 'Speech Sounds and Clarity',
    short: 'For children whose speech is hard to understand, or who struggle with particular sounds.',
    intro: 'Many sound errors are a normal part of learning to talk, and some last longer than expected. Assessment shows which sounds need help and which are still developing on schedule.',
    signs: ['People outside the family often cannot understand', 'Sounds are left out or swapped', 'A lisp, or difficulty with sounds such as r, s or k', 'Avoiding talking in class'],
    help: ['A full check of speech sounds', 'Step-by-step practice from single sounds to conversation', 'Short home practice that fits into a few minutes a day'],
  },
  {
    slug: 'behavioural-therapy', photo: 'car', title: 'Behavioural Therapy',
    short: 'Understanding why a behaviour happens, then teaching a safer and easier way to get the same need met.',
    intro: 'Behaviour is often communication. Before trying to change it, we look at what happens before and after, what the person gains or avoids, and which skills are missing.',
    signs: ['Frequent meltdowns or aggression', 'Difficulty with changes and transitions', 'Trouble with routines such as sleep, meals or toileting', 'Behaviour that gets in the way of learning or family life'],
    help: ['Observation and a discussion of patterns at home and school', 'Positive strategies that teach new skills', 'A consistent plan that parents and teachers can all follow'],
  },
  {
    slug: 'autism', photo: 'kitchen', title: 'Autism and Social Communication',
    short: 'Support with communication, interaction and daily routines that respects how each person connects.',
    intro: 'The goal is not to make someone appear less autistic. It is to make communication easier, reduce stress, and help the people around them understand how they communicate.',
    signs: ['Limited use of gestures, pointing or shared attention', 'Repeating words or phrases', 'Difficulty with back-and-forth conversation', 'Strong reactions to sounds, textures or change'],
    help: ['Communication goals built on personal interests', 'Visual supports and predictable routines', 'Signs, pictures or a speech device where these help'],
  },
  {
    slug: 'stuttering', photo: 'laugh', title: 'Stammering in Children and Teenagers',
    short: 'For repeated sounds, getting stuck on words, and the worry that comes with them.',
    intro: 'Stammering, also called stuttering, is not caused by nervousness or poor parenting. Therapy works on easier speaking and, just as importantly, on feeling free to talk.',
    signs: ['Repeating sounds or parts of words', 'Stretching sounds or getting stuck', 'Tension in the face or body when speaking', 'Avoiding words, calls or situations'],
    help: ['Advice for parents of young children on how to respond', 'Techniques for easing tension while speaking', 'Confidence building for school and friendships'],
  },
  {
    slug: 'attention-adhd', photo: 'drawing', title: 'Attention and ADHD Support',
    short: 'Practical routines and communication strategies for home and school.',
    intro: 'Children who struggle with attention often hear only part of an instruction. Small changes in how adults speak, and how tasks are set up, can make the day calmer.',
    signs: ['Needing instructions repeated many times', 'Leaving tasks unfinished', 'Interrupting or acting before thinking', 'Difficulty waiting or taking turns'],
    help: ['Clear routines and visual reminders', 'Listening and turn-taking skills', 'Strategies shared with teachers'],
    note: 'ADHD is diagnosed by a suitably qualified doctor or psychologist. Therapy can work alongside that assessment.',
  },
]

export const adultServices = [
  {
    slug: 'adult-stammering', title: 'Adult Stammering',
    short: 'For adults who stammer, whether it began in childhood or has become harder to manage lately.',
    intro: 'Stammering, also called stuttering, can affect work, phone calls and relationships. It is not a sign of low ability or weak nerves. Therapy aims for easier speaking and less fear of speaking, not perfect fluency.',
    signs: ['Repeating or stretching sounds', 'Getting stuck with no sound coming out', 'Swapping words to avoid a difficult one', 'Avoiding calls, meetings or introductions'],
    help: ['A discussion of when and where stammering affects you', 'Techniques for speaking with less tension', 'Step-by-step practice for calls, interviews and presentations'],
    note: 'If stammering starts suddenly in adulthood, see a doctor first so that a medical cause can be checked.',
  },
  {
    slug: 'aphasia', title: 'Aphasia',
    short: 'For difficulty finding words, understanding, reading or writing after a stroke or brain injury.',
    intro: 'Aphasia affects language, not intelligence. A person often knows exactly what they want to say but cannot find the words. Therapy works on the skills that matter most in daily life and gives the family better ways to communicate meanwhile.',
    signs: ['Difficulty finding the right word', 'Using the wrong word or sound', 'Trouble following conversation', 'Changes in reading or writing'],
    help: ['Assessment of speaking, understanding, reading and writing', 'Practice built on real conversations and daily needs', 'Coaching for family members, with pictures or gestures where these help'],
    note: 'Sudden trouble speaking, facial drooping or weakness on one side is an emergency. Go to the nearest hospital straight away.',
  },
  {
    slug: 'parkinsons', title: 'Parkinson’s Speech and Voice',
    short: 'For a voice that has become quiet, flat or unclear because of Parkinson’s disease.',
    intro: 'Parkinson’s can make a voice softer and speech faster or less clear. Often the person feels they are speaking normally while others struggle to hear. Regular practice can help keep communication going.',
    signs: ['People often ask you to repeat yourself', 'A soft, hoarse or flat voice', 'Mumbled or rushed speech', 'Joining in less at home or with friends'],
    help: ['Exercises for a stronger, clearer voice', 'Strategies for pacing speech and being heard in groups', 'A home practice routine, with family support'],
    note: 'Therapy works alongside treatment from your neurologist. Tell your doctor promptly about any coughing or choking when eating or drinking.',
  },
  {
    slug: 'adult-articulation', title: 'Articulation and Clear Speech',
    short: 'For adults who find certain sounds difficult, or who are often asked to repeat themselves.',
    intro: 'Some speech sound difficulties last from childhood into adult life. It is not too late to work on them. An accent is not a speech problem, so therapy focuses only on what you would like to change.',
    signs: ['A lisp, or difficulty with sounds such as r, s or l', 'Speech that others find unclear', 'Losing clarity when speaking quickly', 'Feeling self-conscious at work or in public'],
    help: ['A check of each speech sound', 'Practice from single sounds to everyday conversation', 'Short exercises that fit around work'],
  },
  {
    slug: 'slurred-speech', title: 'Slurred Speech (Dysarthria)',
    short: 'For slurred, slow or weak speech after a stroke, head injury or neurological condition.',
    intro: 'Dysarthria happens when the muscles used for speaking are weak or hard to control. The person knows the words, but they come out unclear. Therapy helps make speech easier to understand.',
    signs: ['Slurred or mumbled speech', 'Speech that is unusually slow or quiet', 'Running out of breath while talking', 'Strangers finding it hard to understand'],
    help: ['Assessment of breathing, voice and speech movements', 'Strategies for clearer speech, such as pacing and phrasing', 'Other ways to communicate when speech is very difficult'],
    note: 'Sudden slurred speech, facial drooping or weakness on one side is an emergency. Go to the nearest hospital straight away.',
  },
  {
    slug: 'voice', title: 'Voice Therapy',
    short: 'For hoarse, tired or strained voices, including teachers and other heavy voice users.',
    intro: 'A voice that is regularly hoarse or tired may be under strain. Therapy looks at how the voice is used and teaches ways to speak with less effort.',
    signs: ['Hoarseness that keeps coming back', 'A voice that tires during the day', 'Throat discomfort after speaking', 'Loss of volume or range'],
    help: ['A review of voice habits and demands', 'Exercises for easier voice production', 'A voice care routine'],
    note: 'If hoarseness lasts more than three weeks, see an ENT doctor before starting voice therapy.',
  },
]

export const services = [...childServices, ...adultServices]

// Based on the CDC "Learn the Signs. Act Early." checklists: things most
// children (75% or more) do by each age.
export const milestones = [
  { age: '12 Months', say: 'Mama', items: ['Calls a parent "Mama", "Baba" or another special name', 'Waves bye-bye', 'Understands "no" by pausing or stopping'] },
  { age: '18 Months', say: 'Ball!', items: ['Tries to say three or more words besides Mama and Baba', 'Follows a one-step direction without a gesture', 'Points to show you something interesting'] },
  { age: '2 Years', say: 'More milk', items: ['Says at least two words together', 'Points to things in a book when you ask', 'Uses more gestures than waving and pointing'] },
  { age: '2½ Years', say: 'Doggie run', items: ['Says about 50 words', 'Puts two words together with an action word', 'Names things in a book when you ask what they are'] },
  { age: '3 Years', say: 'Where is Baba going?', items: ['Has a conversation with at least two back-and-forth turns', 'Asks who, what, where or why questions', 'Is understood by other people most of the time'] },
  { age: '4 Years', say: 'I want to play outside now', items: ['Says sentences with four or more words', 'Says some words from a song or story', 'Talks about something that happened during the day'] },
]

export const steps = [
  ['Come Prepared', 'Bring any medical, hearing or school reports, and a few notes or short videos showing what worries you at home.'],
  ['Full Assessment', 'We talk about development, health, languages at home and daily routines, then look at communication, play and behaviour.'],
  ['Shared Goals', 'We agree on a small number of useful goals. They are specific, realistic and chosen with you.'],
  ['Your Written Plan', 'You leave knowing the next steps, what to practise at home and when progress will be reviewed.'],
]

export const faqs = [
  ['How much does a session cost?', 'An online consultation is Rs. 2,500. In-clinic consultations are between Rs. 2,000 and Rs. 3,500, depending on the clinic. The fee for each place is listed in the "Where to See Me" section.'],
  ['Where are the clinics?', 'In Lahore, at Masood Hospital (Garden Town), Iqraa Medical Complex Ext. Hospital (Johar Town) and Second Home Autism Center (Tulip Extension Block). Online sessions are available every day.'],
  ['Do you see adults as well as children?', 'Yes. Adults come for stammering, aphasia, Parkinson’s, slurred speech, articulation and voice difficulties. You can book for yourself or for a family member.'],
  ['At what age should my child see a speech therapist?', 'There is no minimum age for asking. If your child is not using words by 18 months, is not joining words by two, or has lost words they once used, arrange an assessment now. Early advice does no harm, even if your child turns out to be on track.'],
  ['Does speaking two languages cause speech delay?', 'No. Growing up with two or more languages does not cause a speech or language delay. Please keep using the language you are most comfortable in with your child.'],
  ['How long does therapy take?', 'It depends on the difficulty, the goals, and how often practice happens at home. After the assessment you will get an honest estimate, and progress is reviewed regularly.'],
  ['Do online sessions work for children?', 'They can work well for many children, especially when a parent joins in. For very young children, online sessions often focus on coaching the parent. If in-person therapy would suit your child better, you will be told.'],
  ['Do I need a diagnosis or referral first?', 'No, you can book directly. If the assessment suggests a hearing test or a visit to another specialist, you will be advised on that.'],
]

export const onlineCities = ['Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Sialkot', 'Gujranwala', 'Peshawar', 'Karachi', 'Hyderabad']

export const articles = [
  {
    slug: 'when-should-my-child-talk', photo: 'toddler', title: 'When Should My Child Start Talking?',
    body: [
      ['', 'Children learn to talk at different speeds, so one late word is rarely a reason to panic. Milestones are still useful, because they show when it is worth asking for advice.'],
      ['A Rough Guide', 'Around their first birthday, many children call a parent by a special name such as Mama or Baba. By 18 months most try several other words. By two, most are putting two words together, such as "more milk". By two and a half, many say about 50 words.'],
      ['Look Beyond Words', 'Pointing, copying, showing you things and responding to their name all matter. A child who communicates a lot without words is in a different position from one who rarely tries.'],
      ['When to Get Advice', 'Ask for an assessment if your child misses these milestones, loses skills they had, or if you are simply worried. A hearing test is a sensible early step, since even a mild or temporary loss can affect speech.'],
    ],
  },
  {
    slug: 'behaviour-is-communication', photo: 'car', title: 'Why Meltdowns Happen, and What to Do First',
    body: [
      ['', 'A meltdown is usually a sign that a child is overwhelmed or cannot express what they need. Asking "what is this telling me?" gets further than asking "how do I stop this?".'],
      ['Look for the Pattern', 'For a week, note what happened just before, what the child did, and what happened after. Hunger, tiredness, noise, waiting and sudden changes are common triggers.'],
      ['During the Meltdown', 'Keep everyone safe, lower your voice and use very few words. This is not the time to teach or to reason.'],
      ['Afterwards', 'When everyone is calm, teach one easier way to ask, such as a word, sign or picture for "help" or "break". Respond quickly when your child uses it. If anyone is being hurt, or it happens often, get professional support.'],
    ],
  },
  {
    slug: 'two-languages', photo: 'alphabet', title: 'Will Two Languages Confuse My Child?',
    body: [
      ['', 'Families are often told to drop a language when a child is slow to talk. Research does not support this. Learning two languages does not cause a language disorder.'],
      ['Mixing Is Normal', 'Using Urdu and English in the same sentence is something fluent bilingual adults do too. It is not a sign of confusion.'],
      ['Count Words in Every Language', 'If your child says some words in Urdu and others in Punjabi or English, count them all together. Looking at one language alone can make a child seem behind when they are not.'],
      ['Speak What Feels Natural', 'Children benefit from rich, relaxed conversation. That is easiest in the language you know best.'],
    ],
  },
  {
    slug: 'stuttering-in-young-children', photo: 'bubbles', title: 'My Child Has Started Stuttering. Should I Worry?',
    body: [
      ['', 'Stuttering often begins between the ages of two and five, sometimes quite suddenly. Many young children stop without therapy, but it is hard to predict which ones will.'],
      ['How to Respond', 'Give your child time, keep natural eye contact and listen to what they are saying rather than how. Avoid finishing sentences or telling them to "slow down" or "take a breath".'],
      ['When to Get Help', 'Arrange an assessment if it has lasted more than six months, if there is a family history of stuttering, if your child shows tension or avoids talking, or if it bothers them or you.'],
    ],
  },
  {
    slug: 'speech-practice-at-home', photo: 'reading', title: 'Five Easy Ways to Build Language at Home',
    body: [
      ['', 'You do not need flashcards or special toys. Ordinary routines are full of chances to talk.'],
      ['1. Follow Their Lead', 'Talk about what your child is already looking at or playing with.'],
      ['2. Add One Word', 'If your child says "car", you say "fast car".'],
      ['3. Wait', 'After you ask or say something, count silently to five. Many children need the extra time.'],
      ['4. Offer Choices', '"Apple or banana?" invites more language than "Do you want a snack?".'],
      ['5. Share a Book', 'Name pictures, make the sounds and let your child turn the pages. There is no need to read every word.'],
    ],
  },
  {
    slug: 'first-speech-therapy-session', photo: 'drawing', title: 'How to Prepare for a First Speech Therapy Session',
    body: [
      ['', 'A first session is mostly conversation and, for children, play. A little preparation helps you get more out of it.'],
      ['What to Bring', 'Any hearing, medical or school reports, a list of words your child uses, and one or two short videos from home. Children do not always talk in a new room, so videos are very useful.'],
      ['What to Tell Your Child', 'Keep it simple: "We are going to meet someone and play." Avoid calling it a test.'],
      ['What to Ask', 'Ask what the main goal is, what to practise at home, and how progress will be measured.'],
    ],
  },
]

export const pages = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      ['', 'This website does not use accounts, advertising or tracking cookies.'],
      ['The Booking Form', 'When you submit the form, your details are placed in a WhatsApp message that you choose whether to send. This website does not keep a copy. Messages you send are handled by WhatsApp under its own privacy policy.'],
      ['Videos', 'If you play a video, it loads from YouTube, which may collect data under its own policy.'],
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    body: [
      ['', 'The information on this website is general. It does not replace an individual assessment, diagnosis or medical advice.'],
      ['Emergencies', 'This website and its WhatsApp number are not monitored for emergencies. In an emergency, contact local emergency services or go to the nearest hospital.'],
      ['Results', 'Progress differs from person to person and no specific outcome is guaranteed.'],
    ],
  },
}
