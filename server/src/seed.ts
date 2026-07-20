import { prisma } from "./db";

interface RoutineSeed {
  slug: string;
  title: string;
  category: string;
  summary: string;
  whenToUse: string;
  steps: { title: string; instruction: string }[];
}

const routines: RoutineSeed[] = [
  {
    slug: "positive-reinforcement",
    title: "Positive Reinforcement",
    category: "Building Skills",
    summary:
      "Increase a behavior you want to see more of by immediately following it with something your child finds rewarding.",
    whenToUse:
      "Use any time your child does something you want to encourage — following an instruction, using words instead of yelling, sharing a toy, trying a new food, etc.",
    steps: [
      {
        title: "Catch the behavior in the moment",
        instruction:
          "Watch for the exact behavior you want to increase. Reinforcement works best when it happens immediately, ideally within 3-5 seconds of the behavior.",
      },
      {
        title: "Deliver the reinforcer right away",
        instruction:
          "Give praise, a token, a favorite snack, brief access to a preferred toy, or a high-five — whatever your child finds genuinely motivating. Be specific with praise: 'You put your shoes on all by yourself!'",
      },
      {
        title: "Keep it consistent at first",
        instruction:
          "Reinforce every single time the behavior happens for the first 1-2 weeks so your child clearly connects the behavior with the reward.",
      },
      {
        title: "Thin the schedule over time",
        instruction:
          "Once the behavior is reliable, gradually reinforce every 2nd, then every 3rd instance instead of every time, so the behavior keeps going without constant rewards.",
      },
      {
        title: "Rotate reinforcers",
        instruction:
          "Switch up what you use as a reward so your child doesn't get bored of the same one. Keep a running list of things that currently motivate your child — it changes over time.",
      },
    ],
  },
  {
    slug: "prompting-hierarchy",
    title: "Using a Prompting Hierarchy",
    category: "Teaching New Skills",
    summary:
      "Give your child just enough help to succeed, then fade that help over time so they can do the skill independently.",
    whenToUse:
      "Use when teaching a brand-new skill (a self-care task, a new word, following a direction) and your child isn't yet able to do it on their own.",
    steps: [
      {
        title: "Give the instruction once, clearly",
        instruction:
          "State what you want in simple, direct language ('Put on your shoe') and wait a few seconds before helping — give your child a chance to respond independently first.",
      },
      {
        title: "Start with the least amount of help needed",
        instruction:
          "If they don't respond, add a small prompt: a gesture or point, a verbal hint ('shoe goes on your foot'), or a model of the action. Use the smallest prompt that gets it done.",
      },
      {
        title: "Increase help only if needed",
        instruction:
          "If a lighter prompt doesn't work, move up to a stronger one: partial physical guidance (touching their hand to guide it), and finally full hand-over-hand guidance if necessary.",
      },
      {
        title: "Reinforce the response, prompted or not",
        instruction:
          "Praise and reward the completed action even if you had to help, so your child stays motivated to keep trying. You can praise slightly more enthusiastically for less-prompted attempts.",
      },
      {
        title: "Fade the prompt on future trials",
        instruction:
          "Next time, start again with little to no help and only add prompts as needed. Over repeated practice, your child should need less and less assistance.",
      },
    ],
  },
  {
    slug: "discrete-trial-teaching",
    title: "Discrete Trial Teaching (DTT)",
    category: "Teaching New Skills",
    summary:
      "Break a skill into short, structured practice trials with a clear instruction, response, and consequence each time.",
    whenToUse:
      "Great for practicing specific, teachable skills in short bursts — identifying colors, answering simple questions, matching, following one-step directions.",
    steps: [
      {
        title: "Get ready",
        instruction:
          "Sit at a table or on the floor facing your child, with materials ready and minimal distractions nearby. Make sure you have your child's attention before starting.",
      },
      {
        title: "Give one clear instruction (the 'discriminative stimulus')",
        instruction:
          "Use the same short phrase every time for a given skill, e.g. 'Touch red' or 'What's your name?' Avoid repeating or rephrasing mid-trial.",
      },
      {
        title: "Wait for the response",
        instruction:
          "Give 3-5 seconds of silence for your child to respond. Resist the urge to jump in — this pause is where learning happens.",
      },
      {
        title: "Respond to what happens",
        instruction:
          "Correct response: immediately praise and/or reward. Incorrect or no response: calmly say 'not quite' and move to the next step, or represent the item with a prompt.",
      },
      {
        title: "Brief pause, then repeat",
        instruction:
          "Pause 1-2 seconds, then start the next trial. Aim for 5-10 short trials in a row, ending on a success, then take a break.",
      },
      {
        title: "Track it",
        instruction:
          "Jot down a plus or minus for each trial so you can see progress over days — this app's Progress Tracker is built for exactly this.",
      },
    ],
  },
  {
    slug: "task-analysis-chaining",
    title: "Task Analysis & Chaining",
    category: "Teaching New Skills",
    summary:
      "Break a multi-step task (like brushing teeth or getting dressed) into small steps and teach them in sequence.",
    whenToUse:
      "Use for any routine made of several steps — handwashing, tooth brushing, getting dressed, making a simple snack — where your child struggles with the whole sequence at once.",
    steps: [
      {
        title: "Break the task into small steps",
        instruction:
          "Write out every single physical step involved, in order. For handwashing that might be: turn on water, wet hands, get soap, rub hands 10 seconds, rinse, turn off water, dry hands.",
      },
      {
        title: "Decide where to start teaching",
        instruction:
          "Forward chaining: teach step 1 first, then add steps in order. Backward chaining: help with all steps except the last one, so your child experiences finishing the task independently from day one. Backward chaining often builds confidence faster.",
      },
      {
        title: "Prompt only the step being taught",
        instruction:
          "Use the prompting hierarchy (least-to-most help) on the target step, while helping fully with the others so the whole sequence still gets completed.",
      },
      {
        title: "Reinforce completion of the whole chain",
        instruction:
          "Praise and reward at the end of the full sequence, and especially highlight the step your child did more independently this time.",
      },
      {
        title: "Move to the next step once mastered",
        instruction:
          "When your child reliably completes the current step with minimal help across several tries, shift your teaching focus to the next step in the chain.",
      },
    ],
  },
  {
    slug: "handling-challenging-behavior",
    title: "Responding to Challenging Behavior",
    category: "In-the-Moment Support",
    summary:
      "A calm, consistent way to respond when your child is escalated, to keep everyone safe and avoid accidentally reinforcing the behavior.",
    whenToUse:
      "Use during meltdowns, tantrums, or aggression — especially behavior that seems to happen to escape a task, get attention, or access something.",
    steps: [
      {
        title: "Stay calm and check safety first",
        instruction:
          "Keep your voice low and steady. Move away any objects that could cause harm. Your own calm body language helps de-escalate faster than words do.",
      },
      {
        title: "Identify what the behavior might be communicating",
        instruction:
          "Ask yourself: is my child trying to escape a demand, get my attention, access an item, or dealing with sensory overload? This guides how you respond — log the antecedent and consequence afterward to spot patterns.",
      },
      {
        title: "Avoid accidentally reinforcing it",
        instruction:
          "If the behavior is to escape a task, don't remove the demand while your child is mid-meltdown — instead, wait for a calmer moment or a small effort, then let up. If it's for attention, keep your reaction minimal and neutral until they're calm.",
      },
      {
        title: "Wait for a calmer moment to reconnect",
        instruction:
          "Once your child is regulated, calmly follow through on the original expectation if appropriate, and reinforce the calm behavior specifically ('You took a breath and used your words — nice job').",
      },
      {
        title: "Debrief and adjust",
        instruction:
          "Afterward, log what happened using the Progress Tracker. Look for patterns over time (same time of day, same demand, same setting) and consider whether a visual schedule or extra warning before transitions could help prevent it.",
      },
    ],
  },
  {
    slug: "visual-schedules",
    title: "Visual Schedules & Transition Warnings",
    category: "Preventing Challenges",
    summary:
      "Use pictures or simple written steps to show your child what's happening now and what's coming next, reducing anxiety around transitions.",
    whenToUse:
      "Use for daily routines (morning, bedtime) or whenever transitions between activities tend to trigger resistance or meltdowns.",
    steps: [
      {
        title: "Pick the routine to visualize",
        instruction:
          "Start with one predictable routine, like the morning or bedtime routine, rather than trying to schedule the whole day at once.",
      },
      {
        title: "Create simple picture or word cards",
        instruction:
          "Use photos, simple drawings, or written words (whatever matches your child's level) for each step, e.g. 'wake up → breakfast → get dressed → shoes on → car'.",
      },
      {
        title: "Reference it before and during the routine",
        instruction:
          "Point to the schedule before starting and as you move through each step: 'First breakfast, then get dressed.' Let your child move or flip the card when a step is done.",
      },
      {
        title: "Give a warning before transitions",
        instruction:
          "A few minutes (or a couple of steps) before a change, give a heads-up: 'Two more bites, then bath time' paired with pointing to the next card on the schedule.",
      },
      {
        title: "Reinforce following the schedule",
        instruction:
          "Praise your child for checking or following the schedule, especially during transitions that used to be hard. Over time this builds predictability and reduces the need for reminders.",
      },
    ],
  },
  {
    slug: "token-economy",
    title: "Token Economy / Reward Charts",
    category: "Building Skills",
    summary:
      "Use tokens (stickers, points, chips) your child earns for target behaviors and later trades in for a bigger reward, to bridge the gap between effort and payoff.",
    whenToUse:
      "Use when a single immediate reward isn't practical for every instance, or when you want to build up motivation toward a bigger, more meaningful reward over a day or week.",
    steps: [
      {
        title: "Pick 1-3 target behaviors and a token",
        instruction:
          "Choose specific, observable behaviors ('brushed teeth without reminders', 'used a calm voice'). Pick a simple token your child can physically collect: stickers, poker chips, or checkmarks on a chart.",
      },
      {
        title: "Set the exchange rate up front",
        instruction:
          "Decide how many tokens earn the reward, and make it achievable early on (e.g. 3 tokens for a small treat) so your child experiences success quickly and understands the system.",
      },
      {
        title: "Deliver tokens immediately and pair with praise",
        instruction:
          "The moment the target behavior happens, hand over the token right away with specific praise: 'You asked nicely — here's your token.'",
      },
      {
        title: "Let your child cash in tokens",
        instruction:
          "Once they've earned enough, follow through on the trade-in right away the first few times. Keep the reward menu visible so your child can see what they're working toward.",
      },
      {
        title: "Increase the requirement gradually",
        instruction:
          "As the behavior becomes reliable, raise the number of tokens needed or stretch the exchange to end-of-day rather than immediate, building patience and sustained effort over time.",
      },
    ],
  },
  {
    slug: "functional-communication-training",
    title: "Functional Communication Training",
    category: "Teaching New Skills",
    summary:
      "Teach a simple, appropriate way for your child to ask for what they want or need, to replace a challenging behavior that serves the same purpose.",
    whenToUse:
      "Use when a behavior (crying, grabbing, hitting) seems to be your child's way of communicating a want or need — for a break, attention, an item, or help — and they don't yet have a better way to ask.",
    steps: [
      {
        title: "Identify what the behavior is asking for",
        instruction:
          "Watch for the pattern: does the behavior usually get your child a break from a task, your attention, access to an item, or help? This is the 'function' you'll replace with communication.",
      },
      {
        title: "Choose a simple replacement request",
        instruction:
          "Pick something your child can realistically do right now: a word, a sign, handing you a picture card, or pointing. Keep it as simple as their current skill level allows.",
      },
      {
        title: "Teach and prompt the new request",
        instruction:
          "In a calm moment (not mid-meltdown), prompt your child to use the new request in the situation where they'd normally use the old behavior, then immediately give them what they asked for.",
      },
      {
        title: "Respond fast and favorably to the new request",
        instruction:
          "Especially at first, honor the appropriate request quickly and consistently so your child learns it works at least as well as the old behavior — often better.",
      },
      {
        title: "Gently reduce reinforcement for the old behavior",
        instruction:
          "When the old behavior happens, avoid giving it what it used to get (if safely possible), and redirect: 'Use your words to ask for a break.' Over time the new request should take over.",
      },
    ],
  },
  {
    slug: "natural-environment-teaching",
    title: "Natural Environment Teaching",
    category: "Teaching New Skills",
    summary:
      "Teach skills in the middle of everyday activities and play, using your child's own interest in the moment instead of a structured table-top session.",
    whenToUse:
      "Great for building language, social, and play skills throughout the day — snack time, bath time, playing with toys — especially for younger children or anyone who resists formal seated teaching.",
    steps: [
      {
        title: "Follow your child's interest",
        instruction:
          "Notice what your child is already engaged with — a toy, a snack, a game — rather than redirecting them to a planned activity. Motivation is built in when you teach around what they already want.",
      },
      {
        title: "Arrange a small, natural opportunity",
        instruction:
          "Put a desired item slightly out of reach, offer a small piece at a time, or pause a fun activity, creating a natural reason for your child to communicate or respond.",
      },
      {
        title: "Prompt briefly in the moment",
        instruction:
          "Model or prompt the target skill right then — a word, a gesture, a full sentence — matched to what your child is capable of, without turning it into a drawn-out lesson.",
      },
      {
        title: "Immediately deliver the natural reward",
        instruction:
          "Give access to the item or continue the activity right away when your child responds — the reward is naturally built into the activity itself, which is what makes this approach so motivating.",
      },
      {
        title: "Repeat across different activities",
        instruction:
          "Look for the same kind of opportunity across different toys, routines, and times of day so the skill generalizes beyond just one specific situation.",
      },
    ],
  },
  {
    slug: "independent-play-skills",
    title: "Building Independent Play Skills",
    category: "Building Skills",
    summary:
      "Gradually teach your child to engage with toys and activities on their own for longer stretches, building tolerance for playing without constant adult involvement.",
    whenToUse:
      "Use when your child relies heavily on an adult to stay engaged in play, or when you need short stretches of time for chores, work, or a sibling without constant redirection.",
    steps: [
      {
        title: "Start with a highly preferred, easy activity",
        instruction:
          "Pick something your child already enjoys and can do without help, so independence is easy to achieve from the very first try.",
      },
      {
        title: "Set a small, realistic time goal",
        instruction:
          "Start with a short stretch your child can already almost manage alone (even 30-60 seconds), rather than jumping straight to 10-15 minutes.",
      },
      {
        title: "Step back gradually, not all at once",
        instruction:
          "Move a little further away or become a little less involved each time, rather than leaving the room outright on day one. A visual or auditory timer can help signal how long independent play should last.",
      },
      {
        title: "Reinforce independent engagement",
        instruction:
          "Check in and praise specifically for the independent play once the time is up: 'You played with your blocks all by yourself!' Consider a small reward for reaching the goal.",
      },
      {
        title: "Increase time and add more activity options",
        instruction:
          "Once one activity is reliable, extend the time slightly and introduce a small rotation of other independent-play options to prevent boredom with just one toy.",
      },
    ],
  },
];

async function main() {
  for (const [index, r] of routines.entries()) {
    await prisma.routine.upsert({
      where: { slug: r.slug },
      update: {
        title: r.title,
        category: r.category,
        summary: r.summary,
        whenToUse: r.whenToUse,
        order: index,
        steps: {
          deleteMany: {},
          create: r.steps.map((s, i) => ({ order: i, title: s.title, instruction: s.instruction })),
        },
      },
      create: {
        slug: r.slug,
        title: r.title,
        category: r.category,
        summary: r.summary,
        whenToUse: r.whenToUse,
        order: index,
        steps: {
          create: r.steps.map((s, i) => ({ order: i, title: s.title, instruction: s.instruction })),
        },
      },
    });
  }
  console.log(`Seeded ${routines.length} routines.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
