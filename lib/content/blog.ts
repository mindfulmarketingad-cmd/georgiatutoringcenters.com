import type { Article } from "./types";
import { affiliatePosts } from "./affiliate-posts";

export const blogPosts: Article[] = [
  {
    slug: "how-to-choose-a-tutoring-center-in-georgia",
    author: "dana-whitfield",
    title: "How to Choose a Tutoring Center in Georgia: A Parent's Checklist",
    metaTitle: "How to Choose a Tutoring Center in Georgia | Parent Checklist",
    description:
      "A practical checklist for Georgia parents comparing tutoring centers: instructor credentials, assessment, class size, scheduling, pricing and progress reporting.",
    category: "Choosing a Tutor",
    published: "2025-01-14",
    updated: "2025-06-02",
    readMinutes: 8,
    intro:
      "Most families start looking for a tutoring center after a rough report card, and the search usually happens fast. Taking one evening to compare centers the same way you would compare pediatricians saves months of paying for the wrong program. Here is the checklist we use when we evaluate Georgia tutoring centers for this directory.",
    sections: [
      {
        h2: "Start with the actual skill gap, not the grade",
        body: [
          "A C in seventh grade math can mean a dozen different things: missing multiplication fluency from fourth grade, weak fraction sense, test anxiety, or simply not turning in homework. A center that quotes you a package before it has assessed your child is selling seat time, not instruction.",
          "Ask what the intake assessment measures and how long it takes. Strong centers use a diagnostic that maps back to specific standards, then show you the gaps in plain language before asking for a deposit.",
        ],
      },
      {
        h2: "Ask who is actually in the room",
        body: [
          "Tutoring centers staff very differently. Some hire certified classroom teachers, some hire college students, and some use a rotating pool. None of those is automatically wrong, but the honest answer tells you what you are paying for.",
        ],
        list: [
          "Will my child work with the same instructor every week?",
          "What subject-specific training does that instructor have?",
          "Who covers the session if the regular instructor is out?",
          "What is the student-to-instructor ratio during our time slot?",
        ],
      },
      {
        h2: "Match the format to the child",
        body: [
          "One-to-one instruction moves fastest and costs the most. Small-group instruction, typically three to six students working on individual plans with a circulating instructor, costs less and suits students who are close to grade level. Self-paced computer programs with staff supervision are the cheapest and work best for drilling fluency.",
          "A student who shuts down when they are behind their peers usually needs one-to-one for the first eight to twelve weeks, then can step down to a group. Ask whether the center lets you change formats without repurchasing a package.",
        ],
      },
      {
        h2: "Check the schedule against real Georgia family life",
        body: [
          "Metro Atlanta traffic quietly kills more tutoring plans than bad instruction does. A center twenty minutes away in a 4:30 pm commute is a forty-minute drive. Look for centers with slots that fit either right after school or after dinner, and ask whether missed sessions can be made up online.",
          "Outside the metro, availability matters more than proximity. In smaller markets a center may only run tutoring three afternoons a week, and the popular slots fill by August.",
        ],
      },
      {
        h2: "Get pricing in writing before you enroll",
        body: [
          "Tutoring is usually sold three ways in Georgia: hourly, in prepaid hour packages, or as a monthly membership with a set number of sessions. Membership pricing often includes an assessment fee and a registration fee that are not in the advertised rate.",
          "Ask for the total first-month cost, the cancellation terms, and whether unused hours expire. Our cost guides break down the going rates by program so you can tell a fair quote from an inflated one.",
        ],
      },
      {
        h2: "Insist on progress reporting",
        body: [
          "The single best predictor of a good tutoring experience is whether the center can show you movement. That can be re-assessment scores, mastery checklists, or a short written note each month. If the only feedback is a verbal thumbs-up at pickup, you have no way to judge whether the money is working.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should we commit to a tutoring center?",
        a: "Plan on a minimum of eight to twelve weeks. Skill gaps that took a year to open rarely close in a month, and most centers re-assess at the end of a term so you can decide with data rather than impressions.",
      },
      {
        q: "Is one-to-one tutoring always better than small group?",
        a: "No. One-to-one is best for students who are more than a grade level behind or who have significant anxiety. Students close to grade level often do just as well in small groups, and the savings can fund more weeks of instruction.",
      },
      {
        q: "Should I choose a national brand or a local center?",
        a: "Judge both by the same checklist. National brands offer standardized curriculum and consistency between locations. Independent Georgia centers often have longer-tenured instructors and more flexible scheduling.",
      },
    ],
  },
  {
    slug: "sat-and-act-prep-timeline-for-georgia-students",
    author: "marcus-reed",
    title: "SAT and ACT Prep Timeline for Georgia Students",
    metaTitle: "SAT & ACT Prep Timeline for Georgia Students | Study Plan",
    description:
      "A month-by-month SAT and ACT preparation timeline for Georgia high school students, including when to test, how to fit prep around HOPE scholarship goals, and realistic study hours.",
    category: "Test Prep",
    published: "2025-02-06",
    updated: "2025-07-18",
    readMinutes: 9,
    intro:
      "Georgia students have a specific set of pressures around college admission testing: HOPE and Zell Miller scholarship thresholds, Georgia Match letters, and a fall calendar packed with sports and AP courses. This timeline assumes a student who wants to be finished with testing before the spring of junior year gets busy.",
    sections: [
      {
        h2: "Sophomore spring: pick a test, do not prep yet",
        body: [
          "Take one full-length practice SAT and one practice ACT under timed conditions, a week apart. Whichever test produces the better percentile is the one to prepare for. Students who read quickly and handle time pressure well often prefer the ACT; students who prefer more time per question often score better on the digital SAT.",
          "This step alone saves families money. Preparing for the wrong test is the most common wasted expense in test prep.",
        ],
      },
      {
        h2: "Summer before junior year: build the content base",
        body: [
          "Summer is the only stretch where a student can put in six to eight hours a week without competing against homework. Use it for the content that does not change: grammar rules, algebra and geometry fundamentals, and reading stamina.",
          "A center-based summer program typically runs six to eight weeks. If you are working with an individual tutor instead, ask for a written scope so the sessions do not drift into homework help.",
        ],
      },
      {
        h2: "Fall of junior year: test once for real",
        body: [
          "Sit the actual test in the fall. A real score is worth more than any number of practice tests, because it tells you how the student handles the room, the clock and the nerves.",
          "Use the official score report to target the next round. Most students improve most on the sections where they were rushed, not the ones where they lacked knowledge.",
        ],
      },
      {
        h2: "Winter and spring of junior year: targeted rounds",
        body: [
          "Plan on two more sittings, roughly three months apart, with focused prep between them. Twenty to thirty hours of well-aimed preparation between attempts is typical for a meaningful score gain.",
        ],
        list: [
          "Score report review within a week of every attempt",
          "Two to four hours a week of practice, not cramming",
          "One full-length timed test every three weeks",
          "Stop prep three days before test day",
        ],
      },
      {
        h2: "Know the scholarship thresholds you are aiming at",
        body: [
          "The Zell Miller Scholarship has an SAT and ACT score requirement in addition to a GPA requirement, and HOPE has its own eligibility rules that change over time. Confirm the current numbers directly with the Georgia Student Finance Commission before building a study plan around them, because the thresholds and qualifying rules are updated periodically.",
          "Set a target score with a cushion. Aiming exactly at a threshold means a single bad section costs the award.",
        ],
      },
      {
        h2: "What test prep should cost",
        body: [
          "Group SAT and ACT classes in Georgia typically run a few hundred dollars for a multi-week course, while one-to-one prep is billed hourly and adds up quickly. Our test prep cost guide breaks down current ranges by format so you can compare quotes.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many times should a student take the SAT or ACT?",
        a: "Two or three sittings is the sweet spot for most students. Scores usually improve between the first and second attempt, plateau after the third, and additional attempts mostly add stress.",
      },
      {
        q: "When should test prep start?",
        a: "Serious preparation belongs in the summer before junior year for most students. Starting in sophomore year rarely helps, because the math content has not been covered yet.",
      },
      {
        q: "Is online test prep as effective as in-person?",
        a: "For disciplined students, yes. Online prep struggles when a student needs external accountability, since the hardest part of test prep is doing the practice sections between sessions.",
      },
    ],
  },
  {
    slug: "signs-your-child-needs-a-tutor",
    author: "dana-whitfield",
    title: "Seven Signs Your Child Needs a Tutor (and Three Signs They Do Not)",
    metaTitle: "Signs Your Child Needs a Tutor | Georgia Parent Guide",
    description:
      "How to tell whether your child needs tutoring, what problems tutoring actually solves, and when a different kind of support is the better answer.",
    category: "Choosing a Tutor",
    published: "2025-03-11",
    updated: "2025-05-30",
    readMinutes: 7,
    intro:
      "Tutoring is expensive enough that it is worth being precise about what it fixes. It closes skill gaps and rebuilds confidence. It does not fix sleep, undiagnosed learning differences, or a scheduling problem dressed up as a motivation problem.",
    sections: [
      {
        h2: "Signs tutoring is likely to help",
        body: ["These are the patterns that respond well to structured instruction outside of class."],
        list: [
          "Homework that used to take thirty minutes now takes two hours",
          "Your child can explain the assignment but not the underlying concept",
          "Grades slid after a specific unit, teacher change or move",
          "Test scores are far below homework and classwork grades",
          "Your child avoids one subject specifically and can say which one",
          "A skill from a previous grade keeps resurfacing as the blocker",
          "The teacher has flagged a gap but the class has already moved on",
        ],
      },
      {
        h2: "Signs the problem is something else",
        body: [
          "If your child is struggling across every subject at once, is exhausted, or has changed socially, tutoring is not the first call. Start with the pediatrician and the school counselor. Adding two hours a week of academics to a child who is already overloaded usually makes things worse.",
          "Persistent difficulty with reading despite good instruction, or attention problems that show up at home as well as at school, deserve a formal evaluation. A center that specializes in learning differences can help after the evaluation, not instead of it.",
        ],
      },
      {
        h2: "What good tutoring looks like in the first month",
        body: [
          "Weeks one and two are diagnostic and confidence-building. Weeks three and four should produce visible wins on homework. If your child is not doing homework faster by week five, ask the center to change the plan.",
        ],
      },
      {
        h2: "Talk to your child before you enroll",
        body: [
          "Students who believe tutoring is a punishment tend to sit through it without engaging. Frame it the way you would frame a coach: everyone who wants to get better at something practices with somebody who knows the skill. Let your child sit in on the consultation and ask their own questions.",
        ],
      },
    ],
    faqs: [
      {
        q: "At what age is tutoring worth it?",
        a: "Reading support has the strongest evidence in kindergarten through third grade, when the skills are still forming. Math support is valuable at any age, but gaps compound, so earlier is cheaper.",
      },
      {
        q: "How many sessions a week does a struggling student need?",
        a: "Two sessions a week is the common starting point for a student who is a full grade level behind. One session a week maintains progress but rarely closes a large gap quickly.",
      },
      {
        q: "Can a tutoring center diagnose a learning disability?",
        a: "No. Tutoring centers can flag patterns they see, but a formal evaluation comes from a qualified psychologist or through the school system.",
      },
    ],
  },
  {
    slug: "math-tutoring-that-actually-works",
    author: "priya-raman",
    title: "What Effective Math Tutoring Looks Like",
    metaTitle: "What Effective Math Tutoring Looks Like | Georgia Guide",
    description:
      "How strong math tutoring is structured: diagnostics, prerequisite repair, spaced practice and error analysis, with questions to ask any Georgia math tutoring center.",
    category: "Math",
    published: "2025-04-02",
    updated: "2025-06-21",
    readMinutes: 8,
    intro:
      "Math is the most requested subject at nearly every tutoring center in Georgia, and it is also the subject where weak tutoring is easiest to hide. A student can leave every session feeling good, having watched someone else solve the problems, and still fail the unit test.",
    sections: [
      {
        h2: "Prerequisite repair comes before current homework",
        body: [
          "A student failing Algebra I rarely has an Algebra I problem. They usually have a fractions, negative numbers or proportional reasoning problem that Algebra I exposed. Effective centers spend the first few weeks repairing those prerequisites even while triaging this week's homework.",
          "Ask directly: what prerequisite skills did the assessment flag, and what is the plan to close them?",
        ],
      },
      {
        h2: "The student holds the pencil",
        body: [
          "The most common failure mode in math tutoring is the tutor working the problem while the student watches and nods. Watching is not practicing. In a good session, the student is writing for most of the hour and the tutor is asking questions.",
        ],
      },
      {
        h2: "Error analysis beats more problems",
        body: [
          "Ten problems reviewed carefully teach more than forty problems rushed. Strong tutors keep an error log: which mistakes repeat, whether they are conceptual, procedural or careless, and what changed after correction.",
        ],
        list: [
          "Conceptual errors need re-teaching from a different angle",
          "Procedural errors need slower, spaced practice",
          "Careless errors need a checking routine, not more instruction",
        ],
      },
      {
        h2: "Spacing and retrieval, not cramming",
        body: [
          "Skills reviewed a week later, then a month later, stick. Centers that spiral old material into every session produce better test results than centers that only cover this week's topic.",
        ],
      },
      {
        h2: "Questions to ask a Georgia math tutoring center",
        body: ["Bring these to your consultation."],
        list: [
          "How do you decide what to work on in a given session?",
          "How do you handle the gap between our teacher's pacing and my child's readiness?",
          "How much of the session is the student working independently?",
          "How will I know it is working by week six?",
        ],
      },
    ],
    faqs: [
      {
        q: "Should tutoring follow the school's curriculum exactly?",
        a: "Partly. A student needs to survive this week's test, but a plan that only chases the class calendar never closes the underlying gap. Good centers split the session between both.",
      },
      {
        q: "How long does it take to close a one-year math gap?",
        a: "With two sessions a week, a focused plan and homework between sessions, a year-long gap commonly takes a semester of consistent work.",
      },
      {
        q: "Do online math tutors work as well as in person?",
        a: "For middle and high school students, online math tutoring with a shared digital whiteboard works well. Younger students usually do better in person, where an instructor can see their written work directly.",
      },
    ],
  },
  {
    slug: "reading-help-for-elementary-students",
    author: "priya-raman",
    title: "Reading Help for Elementary Students: What to Look For",
    metaTitle: "Reading Help for Elementary Students | Georgia Tutoring",
    description:
      "How to evaluate reading tutoring for kindergarten through fifth grade, including phonics instruction, fluency work, comprehension and dyslexia-aware programs.",
    category: "Reading",
    published: "2025-04-29",
    updated: "2025-07-02",
    readMinutes: 7,
    intro:
      "Reading is the highest-stakes early intervention there is: a student who is not reading fluently by the end of third grade spends the rest of school working uphill in every subject. The good news is that early reading instruction is well understood, so you can evaluate a center on specifics.",
    sections: [
      {
        h2: "Ask what phonics program they use",
        body: [
          "A center that supports early readers should be able to name its program and explain how it sequences sounds. Systematic, explicit phonics instruction has the strongest research base for beginning readers and for students who are behind.",
          "Be cautious of programs built mainly on guessing from pictures or context. That approach has fallen out of favor for good reason.",
        ],
      },
      {
        h2: "The five pieces of reading",
        body: ["Any complete elementary reading program touches all five."],
        list: [
          "Phonemic awareness: hearing and manipulating sounds",
          "Phonics: mapping sounds to letters",
          "Fluency: reading accurately at a comfortable pace",
          "Vocabulary: knowing what the words mean",
          "Comprehension: building meaning from the text",
        ],
      },
      {
        h2: "Fluency is measurable, so measure it",
        body: [
          "Words correct per minute on grade-level text is a simple, honest metric. Ask for a baseline in week one and a re-check every four to six weeks. Progress that is real shows up in that number.",
        ],
      },
      {
        h2: "If dyslexia is a possibility",
        body: [
          "Look for centers whose instructors are trained in a structured literacy approach and who are used to working alongside a school's support plan. Ask how they coordinate with your child's teacher, and whether they can share progress data with the school.",
        ],
      },
      {
        h2: "Reading at home should stay enjoyable",
        body: [
          "Twenty minutes of reading a child chose beats an hour of assigned reading they resent. Keep the tutoring rigorous and the home reading fun; centers that assign heavy nightly work to young readers often burn families out by week six.",
        ],
      },
    ],
    faqs: [
      {
        q: "How early can reading tutoring start?",
        a: "Kindergarten is not too early if a child is struggling with letter sounds. Early intervention takes fewer hours than remediation later.",
      },
      {
        q: "How long are sessions for young children?",
        a: "Thirty to forty-five minutes is typical for kindergarten through second grade. Attention, not content, is the limiting factor.",
      },
      {
        q: "Will a tutoring center replace school reading support?",
        a: "No, and it should not try to. The best outcomes happen when the center, the classroom teacher and any school-based support are aligned on the same goals.",
      },
    ],
  },
  {
    slug: "online-vs-in-person-tutoring-in-georgia",
    author: "marcus-reed",
    title: "Online vs In-Person Tutoring in Georgia: How to Decide",
    metaTitle: "Online vs In-Person Tutoring in Georgia | Comparison",
    description:
      "A side-by-side comparison of online and in-person tutoring for Georgia families, covering cost, scheduling, subject fit, age and rural access.",
    category: "Formats",
    published: "2025-05-20",
    updated: "2025-08-08",
    readMinutes: 7,
    intro:
      "Georgia families have real geographic variety: a parent in Sandy Springs can choose among a dozen centers within fifteen minutes, while a parent in a rural county may have none. That difference, more than any other, drives the online versus in-person decision.",
    sections: [
      {
        h2: "Where in-person still wins",
        body: [
          "Younger students, students with attention challenges, and any student who needs an adult physically present to stay on task do better in a center. Handwriting-heavy work, early reading, and hands-on STEM are also easier in person.",
        ],
      },
      {
        h2: "Where online is the better buy",
        body: [
          "Online tutoring removes drive time, opens up evening slots, and widens the pool of specialist tutors for subjects like AP Chemistry or Latin that a local center may not staff. It is usually cheaper per hour for the same instructor quality.",
          "For families outside the metro, online is often the only way to reach a subject specialist at all.",
        ],
      },
      {
        h2: "The hybrid pattern most families land on",
        body: [
          "A common arrangement is one in-person session a week for accountability plus one online session for extra reps, or in-person during the school year and online over the summer. Ask whether a center supports switching formats without repurchasing.",
        ],
      },
      {
        h2: "What to check before committing to online",
        body: ["Technology problems account for most failed online tutoring, and they are all preventable."],
        list: [
          "A wired or strong wifi connection in a quiet room",
          "A shared whiteboard the student can actually write on",
          "A tablet and stylus, or a document camera, for math work",
          "A parent within earshot for elementary students",
          "A recording or session summary you can review afterwards",
        ],
      },
    ],
    faqs: [
      {
        q: "Is online tutoring cheaper?",
        a: "Usually, by a modest margin per hour. The bigger savings is time: no drive, no waiting room, and easier scheduling around other activities.",
      },
      {
        q: "What ages struggle most with online tutoring?",
        a: "Kindergarten through roughly third grade. Younger students need more physical presence to stay engaged for a full session.",
      },
      {
        q: "Can online tutoring work for test prep?",
        a: "Yes. Test prep is one of the strongest online use cases because the work is largely independent practice with review, which translates cleanly to a screen.",
      },
    ],
  },
  {
    slug: "summer-learning-loss-in-georgia",
    author: "priya-raman",
    title: "Summer Learning Loss: A Realistic Plan for Georgia Families",
    metaTitle: "Summer Learning Loss | Georgia Summer Tutoring Plan",
    description:
      "How much students lose over a Georgia summer, what actually prevents it, and how to build a light summer plan that does not ruin the break.",
    category: "Seasonal",
    published: "2025-06-10",
    updated: "2025-08-19",
    readMinutes: 6,
    intro:
      "Georgia's school calendar means many students are out from late May to early August. That is a long stretch without practice, and math skills in particular fade. The fix is not summer school; it is a small, consistent habit.",
    sections: [
      {
        h2: "What actually slides over the summer",
        body: [
          "Procedural math fluency fades fastest because it depends on frequent practice. Reading comprehension holds up better for students who read for pleasure, and drops noticeably for students who do not read at all.",
        ],
      },
      {
        h2: "A plan that families stick to",
        body: ["Three short commitments beat one ambitious schedule that collapses in July."],
        list: [
          "Twenty minutes of reading a day, student's choice of book",
          "Two thirty-minute math sessions a week, focused on fluency",
          "One bigger project a month: a budget, a build, a trip plan with real math in it",
        ],
      },
      {
        h2: "When a summer center program is worth paying for",
        body: [
          "Pay for summer instruction when a student finished the year with a real gap, when they are entering a jump year such as sixth or ninth grade, or when they are prepping for fall testing. Otherwise, a light home routine is enough.",
        ],
      },
      {
        h2: "Book early",
        body: [
          "Summer slots at Georgia tutoring centers fill in April and May, and the best times, mid-morning, go first. If you know you want summer support, ask about the schedule before spring break.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many weeks of summer tutoring do we need?",
        a: "Six to eight weeks at two sessions a week is a common summer plan for a student closing a specific gap. Fewer weeks works if the goal is maintenance rather than remediation.",
      },
      {
        q: "Do summer programs cost more?",
        a: "Rates are usually the same, but many centers sell summer as a bundled program with a set number of sessions rather than hourly. Compare the per-hour cost before assuming a package is a discount.",
      },
      {
        q: "What if my child refuses to do anything academic in summer?",
        a: "Shrink it. Fifteen minutes, four days a week, with a clear end date is far better than a negotiation every day about an hour-long plan.",
      },
    ],
  },
  ...affiliatePosts,
];

export function getPost(slug: string): Article | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
