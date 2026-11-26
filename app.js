(function () {
  "use strict";

  var SHARDS = {
    preservation: {
      name: "Preservation",
      epithet: "The Anchor",
      rgb: "143, 211, 255",
      blurb:
        "You are the steady hand in a shifting world. You value continuity, safety, and the quiet work of keeping good things alive. People trust you because you remember what matters and you do not abandon it.",
      shadow:
        "Your shadow is resistance to change—sometimes the thing that needs saving is the future, not the past.",
      creed: "Some things are worth keeping."
    },
    ruin: {
      name: "Ruin",
      epithet: "The Cleanser",
      rgb: "217, 93, 57",
      blurb:
        "You see the truth others avoid: everything ends, and endings make room for beginnings. You are honest about decay, comfortable with impermanence, and willing to tear down what no longer serves.",
      shadow:
        "Your shadow is destruction without direction—breaking things before you have imagined what replaces them.",
      creed: "All things end. Make room for what comes next."
    },
    odium: {
      name: "Odium",
      epithet: "The Flame",
      rgb: "255, 77, 109",
      blurb:
        "You feel everything at full volume—anger, passion, conviction. You do not do lukewarm, and you will not pretend to be fine when you are not. Your intensity can be a forge or a fire.",
      shadow:
        "Your shadow is resentment—letting a wound become the whole story.",
      creed: "Feel it fully. Hold nothing back."
    },
    honor: {
      name: "Honor",
      epithet: "The Oath",
      rgb: "79, 157, 255",
      blurb:
        "Integrity is your spine. You believe in promises, duty, and doing what is right even when no one is watching. You would rather be trusted than liked, and people know exactly where they stand with you.",
      shadow:
        "Your shadow is rigidity—mistaking your principles for the only possible ones.",
      creed: "The oath is the point."
    },
    cultivation: {
      name: "Cultivation",
      epithet: "The Gardener",
      rgb: "87, 204, 153",
      blurb:
        "You play the long game. You nurture people and ideas, prune what holds them back, and believe growth is the whole point. You are patient enough to plant things you may never see bloom.",
      shadow:
        "Your shadow is shaping others to your design instead of letting them grow wild.",
      creed: "Growth is never finished."
    },
    endowment: {
      name: "Endowment",
      epithet: "The Gift",
      rgb: "255, 183, 3",
      blurb:
        "Generosity is your instinct. You give time, attention, resources, and encouragement freely, and you believe the best thing you can do for someone is help them stand on their own.",
      shadow:
        "Your shadow is giving until you are empty—or giving with invisible strings.",
      creed: "What you give away becomes part of the world."
    },
    devotion: {
      name: "Devotion",
      epithet: "The Bond",
      rgb: "255, 143, 171",
      blurb:
        "Love and loyalty define you. You show up for your people, build deep bonds, and care with your whole chest. For you, connection is not a bonus—it is the foundation.",
      shadow:
        "Your shadow is losing yourself in others and calling it love.",
      creed: "Love is a practice, not a feeling."
    },
    dominion: {
      name: "Dominion",
      epithet: "The Crown",
      rgb: "155, 93, 229",
      blurb:
        "You are built to lead, organize, and take charge. You value order, mastery, and the courage to make the call when everyone else is waiting. You want the wheel in your hands.",
      shadow:
        "Your shadow is control for its own sake—confusing being obeyed with being trusted.",
      creed: "Someone must decide. Let it be you."
    },
    autonomy: {
      name: "Autonomy",
      epithet: "The Free Hand",
      rgb: "255, 209, 102",
      blurb:
        "Independence is non-negotiable for you. You think for yourself, resist being owned, and believe self-determination is the root of a meaningful life. You would rather walk alone than be carried somewhere you did not choose.",
      shadow:
        "Your shadow is isolation—refusing help so fiercely that you forget how to receive it.",
      creed: "No one owns you."
    },
    ambition: {
      name: "Ambition",
      epithet: "The Ascent",
      rgb: "239, 71, 111",
      blurb:
        "You want more—more growth, more impact, more becoming. You are driven, competitive, and allergic to settling. The horizon is not a limit; it is an invitation.",
      shadow:
        "Your shadow is never feeling like enough, even when you have won.",
      creed: "Enough is a horizon, not a destination."
    },
    invention: {
      name: "Invention",
      epithet: "The Spark",
      rgb: "6, 214, 160",
      blurb:
        "Curiosity and creativity drive you. You love building, tinkering, solving, and turning \"what if\" into \"what is next.\" You see problems as puzzles and the world as a workshop.",
      shadow:
        "Your shadow is starting more than you finish—chasing the spark and abandoning the forge.",
      creed: "What if we tried it another way?"
    },
    mercy: {
      name: "Mercy",
      epithet: "The Open Hand",
      rgb: "168, 218, 220",
      blurb:
        "Forgiveness and compassion come naturally to you. You see the person behind the mistake, believe in second chances, and would rather heal a wound than win an argument.",
      shadow:
        "Your shadow is forgiving what should be confronted—and calling it kindness.",
      creed: "Everyone deserves another page."
    },
    valor: {
      name: "Valor",
      epithet: "The Brave",
      rgb: "247, 127, 0",
      blurb:
        "Courage is your signature. You face fear, stand up for others, and act when others freeze. You do not need to be unafraid—you just refuse to let fear make your choices.",
      shadow:
        "Your shadow is recklessness and pride—charging ahead before you have counted the cost.",
      creed: "Fear is a door, not a wall."
    },
    whimsy: {
      name: "Whimsy",
      epithet: "The Trickster",
      rgb: "241, 91, 181",
      blurb:
        "Playfulness, humor, and spontaneity are your gifts. You bring lightness, question seriousness, and find joy in the unexpected. You remind people that life is allowed to be fun.",
      shadow:
        "Your shadow is avoiding responsibility—using the joke to dodge the moment that matters.",
      creed: "Take the joke seriously."
    },
    virtuosity: {
      name: "Virtuosity",
      epithet: "The Artist",
      rgb: "199, 125, 255",
      blurb:
        "Beauty and self-expression matter deeply to you. You seek mastery, craft, and moments that make people feel something. You want what you make to be unmistakably yours.",
      shadow:
        "Your shadow is perfectionism—and the fear of being ordinary.",
      creed: "Make it beautiful, then make it true."
    },
    reason: {
      name: "Reason",
      epithet: "The Compass",
      rgb: "173, 181, 189",
      blurb:
        "Logic, truth, and careful thought guide you. You want to understand, analyze, and get it right. You would rather be correct than comfortable, and you can spot a bad argument from across the room.",
      shadow:
        "Your shadow is analysis paralysis—and the coldness of always needing to be right.",
      creed: "Understand first. Decide second."
    }
  };

  var SHARD_KEYS = Object.keys(SHARDS);

  var questions = [
    {
      text: "It is a rare free Saturday with nothing scheduled. What is your instinct?",
      options: [
        { text: "Keep things cozy and familiar—same coffee, same routine, same comfort.", weights: { preservation: 2, honor: 1 } },
        { text: "Do something I have never tried before, ideally something delightfully weird.", weights: { whimsy: 2, invention: 1 } },
        { text: "Finally work on the personal project that has been calling my name.", weights: { ambition: 2, invention: 1 } },
        { text: "Check in on a friend who might need some company.", weights: { devotion: 2, mercy: 1 } }
      ]
    },
    {
      text: "A friend asks for help moving apartments. What is your honest response?",
      options: [
        { text: "\"Of course—I will be there. Just tell me when and where.\"", weights: { mercy: 2, devotion: 1 } },
        { text: "\"Sure. Let us plan the route so we do it in one efficient trip.\"", weights: { reason: 2, dominion: 1 } },
        { text: "\"Absolutely—I will bring snacks and make a whole thing of it.\"", weights: { endowment: 2, whimsy: 1 } },
        { text: "\"I can help, but I have got my own life to manage too.\"", weights: { autonomy: 2, reason: 1 } }
      ]
    },
    {
      text: "Which compliment would mean the most to you?",
      options: [
        { text: "\"You are the one I can always count on.\"", weights: { honor: 2, preservation: 1 } },
        { text: "\"You make everything more beautiful just by being there.\"", weights: { virtuosity: 3 } },
        { text: "\"You are fearless.\"", weights: { valor: 3 } },
        { text: "\"You are the sharpest mind in the room.\"", weights: { reason: 2, invention: 1 } }
      ]
    },
    {
      text: "How do you handle a grudge?",
      options: [
        { text: "Let it go. Holding on poisons me more than them.", weights: { mercy: 2, devotion: 1 } },
        { text: "I remember it. I do not forget betrayal.", weights: { odium: 2, ruin: 1 } },
        { text: "I channel it into becoming better than they are.", weights: { ambition: 2, odium: 1 } },
        { text: "Grudges are inefficient. I just adjust my expectations.", weights: { reason: 2, autonomy: 1 } }
      ]
    },
    {
      text: "You are put in charge of a group project. What is your style?",
      options: [
        { text: "Delegate clearly and hold everyone to the plan.", weights: { dominion: 2, honor: 1 } },
        { text: "Ask what excites each person, then shape roles around that.", weights: { cultivation: 2, devotion: 1 } },
        { text: "Do the important parts myself so it is done right.", weights: { ambition: 2, preservation: 1 } },
        { text: "Keep it loose. We will figure it out as we go.", weights: { whimsy: 2, autonomy: 1 } }
      ]
    },
    {
      text: "What is your real relationship with rules?",
      options: [
        { text: "They exist for a reason. I follow them unless they are unjust.", weights: { honor: 3 } },
        { text: "They are often barriers. Some are meant to be broken.", weights: { ruin: 2, autonomy: 1 } },
        { text: "I follow the ones I helped write.", weights: { dominion: 2, ambition: 1 } },
        { text: "Rules are usually the setup for a joke.", weights: { whimsy: 2, ruin: 1 } }
      ]
    },
    {
      text: "A stranger drops their groceries in front of you. You...",
      options: [
        { text: "Help immediately, no questions asked.", weights: { devotion: 2, mercy: 1 } },
        { text: "Help, then chat—maybe we will end up friends.", weights: { endowment: 2, mercy: 1 } },
        { text: "Help, but keep it brief. I have got places to be.", weights: { reason: 2, autonomy: 1 } },
        { text: "Help while cracking a joke to ease the embarrassment.", weights: { valor: 2, whimsy: 1 } }
      ]
    },
    {
      text: "Which flaw do you most easily forgive in others?",
      options: [
        { text: "Being too cautious.", weights: { preservation: 2, mercy: 1 } },
        { text: "Being too blunt.", weights: { ruin: 2, odium: 1 } },
        { text: "Being too proud.", weights: { dominion: 2, valor: 1 } },
        { text: "Being too dreamy.", weights: { virtuosity: 2, invention: 1 } }
      ]
    },
    {
      text: "What does a good life look like to you?",
      options: [
        { text: "Peaceful and stable, surrounded by the people I love.", weights: { preservation: 2, cultivation: 1 } },
        { text: "Constantly growing, learning, and becoming more.", weights: { cultivation: 2, ambition: 1 } },
        { text: "Free—no one telling me who to be.", weights: { autonomy: 2, valor: 1 } },
        { text: "Full of beauty, art, and moments of wonder.", weights: { virtuosity: 2, whimsy: 1 } }
      ]
    },
    {
      text: "Someone hurts someone you love. What is your first reaction?",
      options: [
        { text: "Protect them and make sure it never happens again.", weights: { valor: 2, odium: 1 } },
        { text: "Make the person who did it regret it.", weights: { odium: 3 } },
        { text: "Help my loved one heal and move forward.", weights: { mercy: 2, cultivation: 1 } },
        { text: "Understand why it happened before I act.", weights: { reason: 2, honor: 1 } }
      ]
    },
    {
      text: "What do you do with your money?",
      options: [
        { text: "Save most of it, but keep a fund for people I care about.", weights: { preservation: 2, endowment: 1 } },
        { text: "Spend it on experiences, art, and things that make life vivid.", weights: { virtuosity: 2, whimsy: 1 } },
        { text: "Give generously to causes and people who need it.", weights: { endowment: 3 } },
        { text: "Invest in tools, skills, and my next big idea.", weights: { invention: 2, ambition: 1 } }
      ]
    },
    {
      text: "You are facing a hard decision. How do you choose?",
      options: [
        { text: "My gut—what feels right.", weights: { devotion: 2, odium: 1 } },
        { text: "My principles—what is just.", weights: { honor: 2, preservation: 1 } },
        { text: "The data—what is most likely to work.", weights: { reason: 2, invention: 1 } },
        { text: "Whatever leaves me most free.", weights: { autonomy: 2, valor: 1 } }
      ]
    },
    {
      text: "Which of these would you most hate to lose?",
      options: [
        { text: "My closest relationships.", weights: { devotion: 2, mercy: 1 } },
        { text: "My independence.", weights: { autonomy: 2, valor: 1 } },
        { text: "My drive to achieve.", weights: { ambition: 2, odium: 1 } },
        { text: "My sense of wonder.", weights: { cultivation: 2, whimsy: 1 } }
      ]
    },
    {
      text: "How do you feel about change?",
      options: [
        { text: "I resist it. Some things are worth keeping exactly as they are.", weights: { preservation: 2, cultivation: 1 } },
        { text: "I embrace it. Destruction clears the way for something new.", weights: { ruin: 2, odium: 1 } },
        { text: "I cultivate it slowly and deliberately.", weights: { cultivation: 2, reason: 1 } },
        { text: "I chase it wherever it leads.", weights: { valor: 2, whimsy: 1 } }
      ]
    },
    {
      text: "What role do you play in your friend group?",
      options: [
        { text: "The rock—steady, dependable, always there.", weights: { honor: 2, preservation: 1 } },
        { text: "The spark—energy, ideas, and a little chaos.", weights: { invention: 2, whimsy: 1 } },
        { text: "The heart—the one who checks in and holds us together.", weights: { devotion: 2, mercy: 1 } },
        { text: "The leader—the one who makes the call.", weights: { dominion: 2, valor: 1 } }
      ]
    },
    {
      text: "Someone asks you to join a cause. What do you need to know first?",
      options: [
        { text: "Is it right?", weights: { honor: 2, devotion: 1 } },
        { text: "Will it give me freedom, or take it away?", weights: { autonomy: 2, valor: 1 } },
        { text: "Can I win?", weights: { dominion: 2, ambition: 1 } },
        { text: "Will it be interesting?", weights: { invention: 2, whimsy: 1 } }
      ]
    },
    {
      text: "What is your relationship with art?",
      options: [
        { text: "I create it—it is how I process the world.", weights: { virtuosity: 2, invention: 1 } },
        { text: "I consume it—it moves me and changes how I see things.", weights: { cultivation: 2, devotion: 1 } },
        { text: "I use it to make people laugh.", weights: { whimsy: 3 } },
        { text: "I admire craft and skill in it.", weights: { reason: 2, honor: 1 } }
      ]
    },
    {
      text: "Which statement feels most true?",
      options: [
        { text: "The past is a foundation, not a cage.", weights: { cultivation: 2, preservation: 1 } },
        { text: "Nothing lasts forever. Make peace with endings.", weights: { ruin: 2, mercy: 1 } },
        { text: "I will not be controlled.", weights: { autonomy: 2, valor: 1 } },
        { text: "I want to be extraordinary.", weights: { ambition: 2, virtuosity: 1 } }
      ]
    },
    {
      text: "How do you show love?",
      options: [
        { text: "By staying—showing up again and again.", weights: { preservation: 2, devotion: 1 } },
        { text: "By giving—time, gifts, help, whatever is needed.", weights: { endowment: 3 } },
        { text: "By pushing you to become your best self.", weights: { cultivation: 2, ambition: 1 } },
        { text: "By forgiving you when you fail.", weights: { mercy: 3 } }
      ]
    },
    {
      text: "What is the scariest thing to you?",
      options: [
        { text: "Losing the people I love.", weights: { preservation: 2, devotion: 1 } },
        { text: "Being trapped or owned.", weights: { autonomy: 2, valor: 1 } },
        { text: "Being ordinary or forgotten.", weights: { ambition: 2, virtuosity: 1 } },
        { text: "Being wrong.", weights: { reason: 2, honor: 1 } }
      ]
    }
  ];

  var TOTAL = questions.length;
  var ENCODED_BYTES = Math.ceil((TOTAL * 2) / 8);
  var URL_VERSION = "1";

  var introScreen = document.getElementById("intro");
  var quizScreen = document.getElementById("quiz");
  var resultsScreen = document.getElementById("results");

  var startBtn = document.getElementById("start-btn");
  var backBtn = document.getElementById("back-btn");
  var shareBtn = document.getElementById("share-btn");
  var retakeBtn = document.getElementById("retake-btn");

  var progressLabel = document.getElementById("progress-label");
  var progressPct = document.getElementById("progress-pct");
  var progressBar = document.getElementById("progress-bar");
  var progressTrack = document.querySelector(".progress-track");
  var questionNumber = document.getElementById("question-number");
  var questionText = document.getElementById("question-text");
  var optionsEl = document.getElementById("options");

  var resultsEyebrow = document.getElementById("results-eyebrow");
  var heroSigil = document.getElementById("hero-sigil");
  var heroName = document.getElementById("hero-name");
  var heroEpithet = document.getElementById("hero-epithet");
  var heroPct = document.getElementById("hero-pct");
  var heroDesc = document.getElementById("hero-desc");
  var heroCreed = document.getElementById("hero-creed");
  var heroShadow = document.getElementById("hero-shadow");
  var harmonyNote = document.getElementById("harmony-note");
  var runnersEl = document.getElementById("runners");
  var spectrumEl = document.getElementById("spectrum-list");
  var shareNote = document.getElementById("share-note");

  var answers = new Array(TOTAL).fill(null);
  var current = 0;
  var locked = false;
  var advanceTimer = null;

  function sigilFor(key) {
    return key.slice(0, 2).toUpperCase();
  }

  function showScreen(name) {
    [introScreen, quizScreen, resultsScreen].forEach(function (el) {
      var active = el.id === name;
      el.classList.toggle("is-active", active);
      if (active) {
        el.removeAttribute("aria-hidden");
      } else {
        el.setAttribute("aria-hidden", "true");
      }
    });
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      window.scrollTo(0, 0);
    }
  }

  function renderQuestion() {
    var q = questions[current];
    var pct = Math.round(((current + 1) / TOTAL) * 100);

    progressLabel.textContent = "Question " + (current + 1) + " of " + TOTAL;
    progressPct.textContent = pct + "%";
    progressBar.style.width = pct + "%";
    if (progressTrack) {
      progressTrack.setAttribute("aria-valuenow", String(pct));
    }

    questionNumber.textContent = String(current + 1).padStart(2, "0");
    questionText.textContent = q.text;
    optionsEl.innerHTML = "";

    q.options.forEach(function (option, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      if (answers[current] === index) {
        btn.classList.add("is-selected");
      }

      var key = document.createElement("span");
      key.className = "option-key";
      key.setAttribute("aria-hidden", "true");
      key.textContent = String.fromCharCode(65 + index);

      var label = document.createElement("span");
      label.className = "option-text";
      label.textContent = option.text;

      btn.appendChild(key);
      btn.appendChild(label);
      btn.addEventListener("click", function () {
        selectOption(index);
      });
      optionsEl.appendChild(btn);
    });

    backBtn.disabled = current === 0;
  }

  function selectOption(index) {
    if (locked) {
      return;
    }

    answers[current] = index;
    locked = true;

    var buttons = optionsEl.querySelectorAll(".option");
    buttons.forEach(function (btn, i) {
      btn.classList.toggle("is-selected", i === index);
      btn.disabled = true;
    });

    advanceTimer = window.setTimeout(function () {
      locked = false;
      if (current < TOTAL - 1) {
        current += 1;
        renderQuestion();
      } else {
        showResults();
      }
    }, 300);
  }

  function goBack() {
    window.clearTimeout(advanceTimer);
    locked = false;
    if (current > 0) {
      current -= 1;
      renderQuestion();
    }
  }

  function startQuiz() {
    window.clearTimeout(advanceTimer);
    answers = new Array(TOTAL).fill(null);
    current = 0;
    locked = false;
    clearShareNote();
    removeResultParam();
    showScreen("quiz");
    renderQuestion();
  }

  function computeShardStats() {
    var stats = {};
    SHARD_KEYS.forEach(function (key) {
      stats[key] = { expected: 0, variance: 0, max: 0 };
    });

    questions.forEach(function (q) {
      SHARD_KEYS.forEach(function (key) {
        var weights = q.options.map(function (option) {
          return option.weights[key] || 0;
        });
        var sum = weights.reduce(function (total, weight) {
          return total + weight;
        }, 0);
        var mean = sum / weights.length;
        var variance =
          weights.reduce(function (total, weight) {
            return total + (weight - mean) * (weight - mean);
          }, 0) / weights.length;

        stats[key].expected += mean;
        stats[key].variance += variance;
        stats[key].max += Math.max.apply(null, weights);
      });
    });

    return stats;
  }

  var SHARD_STATS = computeShardStats();

  // Convert a z-score (how far above chance an answer set is for a Shard)
  // into a friendly 0-100 resonance percentage.
  function resonancePercent(z) {
    var scale = 1.4;
    var center = Math.log(4) * scale;
    return 100 / (1 + Math.exp(-(z - center) / scale));
  }

  function scoreAnswers(chosen) {
    var raw = {};
    SHARD_KEYS.forEach(function (key) {
      raw[key] = 0;
    });

    chosen.forEach(function (choice, questionIndex) {
      if (choice === null || choice === undefined) {
        return;
      }
      var option = questions[questionIndex].options[choice];
      if (!option) {
        return;
      }
      Object.keys(option.weights).forEach(function (key) {
        raw[key] += option.weights[key];
      });
    });

    return SHARD_KEYS.map(function (key) {
      var stats = SHARD_STATS[key];
      var sd = Math.sqrt(stats.variance);
      var z = sd > 0 ? (raw[key] - stats.expected) / sd : 0;
      var pct = Math.max(0, Math.min(100, resonancePercent(z)));
      var shard = SHARDS[key];
      return {
        key: key,
        name: shard.name,
        epithet: shard.epithet,
        rgb: shard.rgb,
        blurb: shard.blurb,
        shadow: shard.shadow,
        creed: shard.creed,
        raw: raw[key],
        expected: stats.expected,
        max: stats.max,
        z: z,
        pct: pct
      };
    }).sort(function (a, b) {
      return b.z - a.z || b.raw - a.raw || a.name.localeCompare(b.name);
    });
  }

  function renderResults(results) {
    var top = results[0];

    resultsScreen.style.setProperty("--accent", top.rgb);
    heroSigil.textContent = sigilFor(top.key);
    heroName.textContent = top.name;
    heroEpithet.textContent = top.epithet;
    heroPct.textContent = String(Math.round(top.pct));
    heroDesc.textContent = top.blurb;
    heroCreed.textContent = "\u201C" + top.creed + "\u201D";
    heroShadow.textContent = top.shadow;

    runnersEl.innerHTML = "";
    results.slice(1, 3).forEach(function (runner) {
      var card = document.createElement("article");
      card.className = "runner";
      card.style.setProperty("--accent", runner.rgb);

      var topRow = document.createElement("div");
      topRow.className = "runner-top";

      var sigil = document.createElement("div");
      sigil.className = "sigil sigil--small";
      sigil.setAttribute("aria-hidden", "true");
      sigil.textContent = sigilFor(runner.key);

      var copy = document.createElement("div");
      var name = document.createElement("h3");
      name.className = "runner-name";
      name.textContent = runner.name;
      var epithet = document.createElement("p");
      epithet.className = "runner-epithet";
      epithet.textContent = runner.epithet;
      copy.appendChild(name);
      copy.appendChild(epithet);

      var pct = document.createElement("span");
      pct.className = "runner-pct";
      pct.textContent = Math.round(runner.pct) + "%";

      topRow.appendChild(sigil);
      topRow.appendChild(copy);
      topRow.appendChild(pct);

      var desc = document.createElement("p");
      desc.className = "runner-desc";
      desc.textContent = runner.blurb;

      card.appendChild(topRow);
      card.appendChild(desc);
      runnersEl.appendChild(card);
    });

    spectrumEl.innerHTML = "";
    results.forEach(function (result, index) {
      var row = document.createElement("div");
      row.className = "spectrum-row";
      row.style.setProperty("--accent", result.rgb);

      var label = document.createElement("div");
      label.className = "spectrum-label";

      var rank = document.createElement("span");
      rank.className = "spectrum-rank";
      rank.textContent = String(index + 1);

      var name = document.createElement("span");
      name.className = "spectrum-name";
      name.textContent = result.name;

      var pct = document.createElement("span");
      pct.className = "spectrum-pct";
      pct.textContent = Math.round(result.pct) + "%";

      label.appendChild(rank);
      label.appendChild(name);
      label.appendChild(pct);

      var bar = document.createElement("div");
      bar.className = "bar";
      var fill = document.createElement("div");
      fill.className = "bar-fill";
      bar.appendChild(fill);

      row.appendChild(label);
      row.appendChild(bar);
      spectrumEl.appendChild(row);

      var targetWidth = Math.max(result.pct, 1);
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          fill.style.width = targetWidth + "%";
        });
      });
    });

    var topFour = results.slice(0, 4).map(function (result) {
      return result.key;
    });
    if (topFour.indexOf("preservation") !== -1 && topFour.indexOf("ruin") !== -1) {
      harmonyNote.hidden = false;
      harmonyNote.textContent =
        "Harmony also resonates in you: you hold Preservation and Ruin close enough that their balance may define you as much as either alone.";
    } else {
      harmonyNote.hidden = true;
      harmonyNote.textContent = "";
    }

    clearShareNote();
  }

  function showResults() {
    if (answers.indexOf(null) !== -1) {
      return;
    }
    var results = scoreAnswers(answers);
    renderResults(results);
    setResultsEyebrow(false);
    updateResultUrl(encodeAnswers(answers));
    showScreen("results");
    try {
      heroName.setAttribute("tabindex", "-1");
      heroName.focus({ preventScroll: true });
    } catch (err) {
      /* no-op */
    }
  }

  function setResultsEyebrow(shared) {
    resultsEyebrow.textContent = shared
      ? "A shared resonance"
      : "Your strongest resonance";
  }

  function toBase64Url(bytes) {
    var binary = "";
    for (var i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window
      .btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  }

  function fromBase64Url(str) {
    var base64 = str.replace(/-/g, "+").replace(/_/g, "/");
    var remainder = base64.length % 4;
    if (remainder) {
      base64 += "=".repeat(4 - remainder);
    }
    var binary = window.atob(base64);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function encodeAnswers(chosen) {
    var bytes = new Uint8Array(ENCODED_BYTES);
    for (var i = 0; i < TOTAL; i += 1) {
      var choice = chosen[i];
      if (choice === null || choice === undefined || choice < 0 || choice > 3) {
        return null;
      }
      var bit = i * 2;
      var byteIndex = bit >> 3;
      var offset = bit & 7;
      bytes[byteIndex] |= (choice & 3) << offset;
    }
    return URL_VERSION + "." + toBase64Url(bytes);
  }

  function decodeAnswers(value) {
    if (typeof value !== "string") {
      return null;
    }
    var dot = value.indexOf(".");
    if (dot === -1) {
      return null;
    }
    if (value.slice(0, dot) !== URL_VERSION) {
      return null;
    }
    var payload = value.slice(dot + 1);
    if (!payload || !/^[A-Za-z0-9_-]+$/.test(payload)) {
      return null;
    }

    var bytes;
    try {
      bytes = fromBase64Url(payload);
    } catch (err) {
      return null;
    }
    if (bytes.length < ENCODED_BYTES) {
      return null;
    }

    var decoded = [];
    for (var i = 0; i < TOTAL; i += 1) {
      var bit = i * 2;
      var byteIndex = bit >> 3;
      var offset = bit & 7;
      var choice = (bytes[byteIndex] >> offset) & 3;
      if (choice >= questions[i].options.length) {
        return null;
      }
      decoded.push(choice);
    }
    return decoded;
  }

  function buildShareUrl(encoded) {
    var url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("r", encoded);
    url.hash = "";
    return url.toString();
  }

  function updateResultUrl(encoded) {
    if (!encoded) {
      return;
    }
    try {
      var url = new URL(window.location.href);
      url.search = "";
      url.searchParams.set("r", encoded);
      url.hash = "";
      window.history.replaceState(null, "", url.toString());
    } catch (err) {
      /* no-op */
    }
  }

  function removeResultParam() {
    try {
      var url = new URL(window.location.href);
      url.search = "";
      url.hash = "";
      window.history.replaceState(null, "", url.toString());
    } catch (err) {
      /* no-op */
    }
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(area);
      if (ok) {
        resolve();
      } else {
        reject(new Error("Copy failed"));
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  function setShareNote(message, success) {
    shareNote.textContent = message;
    shareNote.classList.toggle("is-success", Boolean(success));
  }

  function clearShareNote() {
    shareNote.textContent =
      "Your answers are packed into the link. No server, no account.";
    shareNote.classList.remove("is-success");
    shareBtn.textContent = "Copy shareable link";
  }

  function shareResult() {
    if (answers.indexOf(null) !== -1) {
      return;
    }
    var encoded = encodeAnswers(answers);
    if (!encoded) {
      return;
    }
    var shareUrl = buildShareUrl(encoded);

    copyText(shareUrl)
      .then(function () {
        setShareNote(
          "Link copied. Send it to a fellow Cosmere fan and they will see your result.",
          true
        );
        shareBtn.textContent = "Link copied";
        window.setTimeout(function () {
          shareBtn.textContent = "Copy shareable link";
        }, 2400);
      })
      .catch(function () {
        setShareNote(
          "Automatic copying was blocked. Copy the URL from your address bar instead.",
          false
        );
      });
  }

  function init() {
    var params = new URLSearchParams(window.location.search);
    var encoded = params.get("r");

    if (encoded) {
      var decoded = decodeAnswers(encoded);
      if (decoded) {
        answers = decoded;
        var results = scoreAnswers(answers);
        renderResults(results);
        setResultsEyebrow(true);
        showScreen("results");
        return;
      }
    }

    showScreen("intro");
  }

  startBtn.addEventListener("click", startQuiz);
  backBtn.addEventListener("click", goBack);
  shareBtn.addEventListener("click", shareResult);
  retakeBtn.addEventListener("click", startQuiz);

  document.addEventListener("keydown", function (event) {
    if (!quizScreen.classList.contains("is-active")) {
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }

    var key = event.key.toLowerCase();
    var numeric = parseInt(key, 10);

    if (numeric >= 1 && numeric <= 4) {
      var index = numeric - 1;
      if (index < questions[current].options.length) {
        event.preventDefault();
        selectOption(index);
      }
      return;
    }

    var letterIndex = ["a", "b", "c", "d"].indexOf(key);
    if (letterIndex !== -1 && letterIndex < questions[current].options.length) {
      event.preventDefault();
      selectOption(letterIndex);
      return;
    }

    if (key === "backspace" && current > 0) {
      event.preventDefault();
      goBack();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
