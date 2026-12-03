/* ==========================================================================
   KITTY — THE WINTER WE CARRIED INTO 2027
   Interactive Engine, Snow Physics, 3D Cards, Envelopes & Easy Personalization
   ========================================================================== */

document.documentElement.classList.add('js-enabled');

/**
 * ==========================================================================
 * منطقة التخصيص السهلة (EDIT HERE — PERSONALIZATION CONFIG)
 * يمكنك تعديل أي نص أو اسم أو مسار صورة من هنا بسهولة تامة
 * ==========================================================================
 */
const SITE_CONFIG = {
  // EDIT HERE — KITTY NAME
  kittyName: 'Kitty',

  // EDIT HERE — SENDER SIGNATURE
  senderSignature: 'بكل الحب، [اكتب اسمك هنا]',

  // EDIT HERE — TIMELINE (المحطات الست لعام 2026 والعبور إلى 2027)
  timeline: [
    {
      step: 'المحطة الأولى',
      title: 'بداية الحكاية',
      description: 'حيث التقت خطواتنا في 2026، وبدأت أولى السطور التي لم نكن نعلم كم ستصبح قريبة إلى القلب.'
    },
    {
      step: 'المحطة الثانية',
      title: 'تفاصيل صغيرة أصبحت كبيرة',
      description: 'كلمات عابرة، سؤال مطمئن، واهتمام هادئ تحوّل مع الوقت إلى مساحة دافئة نعود إليها.'
    },
    {
      step: 'المحطة الثالثة',
      title: 'ضحكات وذكريات',
      description: 'تلك اللحظات الخفيفة التي كانت كفيلة بتغيير مزاج يومٍ كامل وإضفاء بهجة لا تُنسى.'
    },
    {
      step: 'المحطة الرابعة',
      title: 'أيام احتجنا فيها إلى التفاهم',
      description: 'لأن الحكايات الصادقة لا تخلو من الاختلاف أو التعب، تعلّمنا كيف ننصت ونختار الهدوء والحنية.'
    },
    {
      step: 'المحطة الخامسة',
      title: 'عامٌ كامل من الحكاية',
      description: 'اكتملت فصول 2026 شهرًا بعد شهر، وبقي الأهم: أننا وصلنا إلى آخر صفحة ونحن معًا.'
    },
    {
      step: 'المحطة السادسة',
      title: 'وها نحن في 2027',
      description: 'بداية عام جديد نحمل إليه امتنان الماضي، وأملًا هادئًا بأيام أكثر طمأنينة وجمالًا.'
    }
  ],

  // EDIT HERE — LOVE LETTER (الرسالة الأدبية والمصرية الدافئة إلى Kitty)
  loveLetterParagraphs: [
    {
      type: 'poetic',
      text: 'إلى Kitty، حين أعود بذاكرتي إلى 2026، لا أراه مجرد اثني عشر شهرًا انقضت من التقويم، بل أراه صفحاتٍ امتلأت بتفاصيل صغيرة، صارت مع الوقت جزءًا عزيزًا من الحكاية. لم تكن كل الأيام متشابهة، ولم يكن الطريق خاليًا من التعب، لكن الجميل أننا وصلنا إلى نهايته ونحن ما زلنا هنا… معًا.'
    },
    {
      type: 'egyptian',
      text: 'يا Kitty، يمكن أجمل حاجة في السنة دي إنها عدّت وإنتِ جزء من تفاصيلها. في كلام بسيط من غير ترتيب، وضحكة تيجي فجأة فتغيّر اليوم كله، واهتمام صغير يمكن يبان عادي في وقته، لكنه بيفضل في الذاكرة وقت طويل أوي.'
    },
    {
      type: 'poetic',
      text: 'في زحمة الأيام، يكتشف الإنسان أن القيمة الحقيقية ليست في اللحظات الصاخبة، بل في تلك السكينة التي يجدها حين يطمئن أن هناك من يفهمه دون كثير شرح، ويقدّر وجوده بصدقٍ وهدوء.'
    },
    {
      type: 'egyptian',
      text: 'وأنا مش عايز أقول إن كل حاجة كانت مثالية؛ فالحكايات الحقيقية مش مطالبة تكون مثالية أصلاً. يكفي إنها صادقة، وإن أصحابها بيتعلموا من الأيام، وبيفضل عندهم دايمًا مساحة للتفاهم، وطولة البال، والحنية اللي بتهوّن أي وقت صعب.'
    },
    {
      type: 'poetic',
      text: 'وها نحن نعبر معًا إلى 2027… لا نحمل معنا رقمًا جديدًا فحسب، بل نحمل ذكريات عامٍ كامل عشناه، وأمنياتٍ لأيام أهدأ وأجمل، وفرصة جديدة لنصنع لحظات تستحق أن نتذكرها بابتسامة.'
    },
    {
      type: 'egyptian',
      text: 'كل عام وأنتِ بخير يا Kitty، وكل عام والحكاية بتكبر وبتزداد جمال بتفاصيلها… وإحنا لسه بنكملها سوا.'
    }
  ],

  // EDIT HERE — MESSAGE CARDS (20 بطاقة شتوية فريدة)
  loveNotes: [
    'يا Kitty، بعض الأشخاص لا يمرّون في العام… بل يجعلونه أجمل.',
    'كملنا سنة كاملة سوا، ودي لوحدها ذكرى تستاهل تتحفظ.',
    'في حاجات صغيرة منكِ بتفضل في بالي حتى بعد ما اليوم يخلص.',
    'أجمل ما في بداية 2027 إننا وصلنالها ومعانا حكاية من 2026.',
    'لعلّ حضوركِ من تلك النعم التي لا تحتاج إلى ضجيج كي تُشعَر.',
    'أنا بحب التفاصيل العادية اللي بتبقى مميزة لمجرد إنك موجودة فيها.',
    'في شتاء 2026 تعلّمت أن الدفء الحقيقي يسكن في الكلمات الصادقة.',
    'حتى في الأيام الهادئة اللي مفيش فيها أحداث كبيرة، وجودك بيفرق.',
    'يا Kitty، ضحكتك ليها طريقة غريبة في إنها تخفف أي يوم تقيل.',
    'ليس شرطًا أن نملك إجابات لكل شيء في 2027، يكفي أن نستقبله بقلوب صافية.',
    'ممتن لكل مرة اخترنا فيها التفاهم والهدوء بدل أي زعل يطوّل.',
    'كل شهر في 2026 ساب علامة حلوة، وأحلى علامة إننا مكملين.',
    'أنتِ من الناس اللي وجودهم يدي طمأنينة من غير ما يطلبوا حاجة.',
    'حين ننظر للخلف يومًا ما، سنبتسم لأن 2026 كان بداية جميلة لما بعده.',
    'في تفاصيلك بساطة وذوق بيخلّوا الكلام معاكي مريح دايمًا.',
    '2027 مش مجرد سنة جديدة على النتيجة، دي صفحة جديدة لحكايتنا.',
    'شكرًا على كل مرة سألتِ فيها باهتمام حقيقي من القلب.',
    'بعض الذكريات لا تحتاج إلى صور… لأنها محفورة في الشعور نفسه.',
    'يا Kitty، أتمنى لكِ في العام الجديد راحة بال تشبه هدوء ليلة ثلجية.',
    'عامٌ مضى وأنتِ جزء من جماله، وعامٌ يبدأ وأنتِ أجمل ما فيه.'
  ],

  // EDIT HERE — ENVELOPES (8 أظرف سرية)
  envelopes: [
    {
      label: 'افتحيني لما تحتاجي ابتسامة',
      message: 'افتكري إن في حد دايمًا بيفرح لما يشوفك بخير ومبسوطة، وإن وجودك لوحده سبب كفاية لابتسامة صادقة النهاردة.'
    },
    {
      label: 'افتحيني في ليلة شتوية',
      message: 'في برد الشتاء وهدوء الليل، أتمنى لقلبك دفئًا يشبه كوبًا ساخنًا وأضواءً هادئة، وطمأنينة تملأ أيامك يا Kitty.'
    },
    {
      label: 'افتحيني لما تفتكري 2026',
      message: '2026 كان عامًا مليئًا بالتفاصيل التي كبرت معنا؛ كل موقف، وكل حديث، وكل ضحكة كانت خطوة وصلتنا إلى هنا معًا.'
    },
    {
      label: 'افتحيني في أول أيام 2027',
      message: 'أهلًا بكِ في 2027 يا Kitty! بداية جديدة، وأيام بيضاء تنتظر أن نملأها بالخير والهدوء والذكريات الطيبة.'
    },
    {
      label: 'افتحيني بعد يوم طويل',
      message: 'خدي نفسًا هادئًا… مش مطلوب منكِ تشيلي همّ كل حاجة النهاردة. ارتاحي، وبكرة دايمًا بيحمل بداية أخف وألطف.'
    },
    {
      label: 'افتحيني لما تحبي تسمعي كلام حلو',
      message: 'أنتِ شخص نادر في رقته وهدوئه، وتستاهلي دايمًا التقدير والكلام الطيب اللي يليق بقلبك يا Kitty.'
    },
    {
      label: 'افتحيني من غير مناسبة',
      message: 'أحيانًا أجمل الرسائل هي التي تأتي بلا سبب… فقط لأقول لكِ: شكرًا لأنكِ جزء جميل من هذه الحكاية.'
    },
    {
      label: 'افتحيني لما تحبي تعرفي أمنية ليكي',
      message: 'أمنيتي لكِ في 2027 أن يرزقكِ الله راحة البال، ونجاحًا يرضيكِ، وأيامًا تشبه صفاء قلبك.'
    }
  ],

  // EDIT HERE — GALLERY PHOTOS (6 إطارات: ضع رابط الصورة أو مسارها في image أو اتركه فارغًا للرسم الشتوي)
  gallery: [
    {
      title: 'مكان لذكرى جميلة',
      subtitle: 'صورة نحب إضافتها هنا • 2026',
      caption: 'إطار مخصص للحظة جمعتنا في عام 2026 وتستحق أن تبقى مضيئة.',
      image: '',
      scene: 'cabin'
    },
    {
      title: 'تفصيلة لا تُنسى',
      subtitle: 'مكان لذكرى جميلة',
      caption: 'مساحة تنتظر صورة تعبّر عن يومٍ هادئ وضحكة صادقة.',
      image: '',
      scene: 'forest'
    },
    {
      title: 'أمسية شتوية',
      subtitle: 'صورة نحب إضافتها هنا',
      caption: 'إطار شتوي دافئ مهيأ لأجمل لقطاتنا في موسم الشتاء.',
      image: '',
      scene: 'lantern'
    },
    {
      title: 'محطة من العام',
      subtitle: 'مكان لذكرى جميلة',
      caption: 'كل صورة هنا هي نافذة صغيرة نعود منها إلى أجمل الأيام.',
      image: '',
      scene: 'lake'
    },
    {
      title: 'لحظة امتنان',
      subtitle: 'صورة نحب إضافتها هنا',
      caption: 'لقطة تروي حكاية عامٍ كامل عشنا تفاصيله معًا.',
      image: '',
      scene: 'cocoa'
    },
    {
      title: 'أول صفحة في 2027',
      subtitle: 'مكان لذكرى جميلة • 2027',
      caption: 'إطار ينتظر أولى ذكرياتنا الجميلة في العام الجديد 2027.',
      image: '',
      scene: 'clocktower'
    }
  ],

  // EDIT HERE — WISHES (8 أمنيات أساسية + أمنية تاسعة قابلة للتعديل)
  wishes: [
    { text: 'مزيد من الأيام الهادئة.', sub: 'سكينة تملأ القلب وتبعد عنه أي قلق.', color: '#D8B878', x: 50, y: 27 },
    { text: 'ضحكات لا تحتاج إلى سبب.', sub: 'بهجة عفوية تضيء تفاصيل يومنا.', color: '#B9E6FF', x: 38, y: 37 },
    { text: 'ذكريات جميلة تستحق الصور.', sub: 'لحظات نعيشها بصدق ونحتفظ بها.', color: '#FFF4DF', x: 62, y: 39 },
    { text: 'نجاح وخطوات جديدة.', sub: 'توفيق يرافق طموحكِ في كل طريق.', color: '#8F3448', x: 31, y: 52 },
    { text: 'راحة وطمأنينة.', sub: 'أمان داخلي يهوّن أي تعب.', color: '#D8B878', x: 50, y: 50 },
    { text: 'لحظات مليئة بالحنية.', sub: 'لطفٌ يظهر في أبسط المواقف.', color: '#B9E6FF', x: 69, y: 53 },
    { text: 'تفاهم يكبر مع الأيام.', sub: 'قلوب تصغي وتزداد قربًا ونضجًا.', color: '#FFF4DF', x: 26, y: 70 },
    { text: 'سنة تحمل لنا ما هو أجمل.', sub: '2027 مليء بالخير والبركة لنا معًا.', color: '#8F3448', x: 50, y: 72 },
    // EDIT HERE — PERSONAL WISH (الأمنية التاسعة القابلة للتعديل)
    { text: 'أمنية خاصة لكِ يا Kitty في 2027.', sub: 'يمكنك تعديل نص هذه الأمنية من قسم SITE_CONFIG داخل الكود.', color: '#D8B878', x: 74, y: 70 }
  ]
};

/* ==========================================================================
   1. APPLY PERSONALIZED NAMES & SIGNATURE
   ========================================================================== */
function applyPersonalization() {
  document.querySelectorAll('[data-kitty-name]').forEach((el) => {
    el.textContent = SITE_CONFIG.kittyName;
  });

  const sigEl = document.getElementById('sender-signature');
  if (sigEl) {
    sigEl.textContent = SITE_CONFIG.senderSignature;
  }
}

/* ==========================================================================
   2. MULTI-LAYER SNOWFALL ENGINE (خلفية + متوسطة + أمامية + وضع الاحتفال)
   ========================================================================== */
function initGlobalSnow() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  let flakes = [];
  let boostTimer = 0;
  let animId = null;

  function createFlakes(count) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const layer = i % 3 === 0 ? 2 : i % 2 === 0 ? 1 : 0;
      arr.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: layer === 2 ? 2.6 + Math.random() * 2.2 : layer === 1 ? 1.5 + Math.random() * 1.3 : 0.8 + Math.random() * 0.9,
        vy: layer === 2 ? 1.15 + Math.random() * 0.8 : layer === 1 ? 0.65 + Math.random() * 0.5 : 0.3 + Math.random() * 0.3,
        vx: (Math.random() - 0.5) * 0.55,
        driftPhase: Math.random() * Math.PI * 2,
        opacity: layer === 2 ? 0.65 : layer === 1 ? 0.5 : 0.32,
        layer
      });
    }
    return arr;
  }

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const targetCount = prefersReduced ? 28 : width < 640 ? 75 : 130;
    flakes = createFlakes(targetCount);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  function render() {
    ctx.clearRect(0, 0, width, height);
    const speedMult = boostTimer > 0 ? 2.6 : 1;
    if (boostTimer > 0) boostTimer--;

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.driftPhase += 0.015;
      f.y += f.vy * speedMult;
      f.x += f.vx + Math.sin(f.driftPhase) * 0.35;

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;

      ctx.beginPath();
      ctx.fillStyle = `rgba(245, 250, 255, ${f.opacity})`;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!prefersReduced) {
      animId = requestAnimationFrame(render);
    }
  }

  render();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (animId) cancelAnimationFrame(animId);
    } else if (!prefersReduced) {
      animId = requestAnimationFrame(render);
    }
  });

  window.triggerSnowBurst = (frames = 140) => {
    boostTimer = frames;
  };
}

/* ==========================================================================
   3. SECTION A — SECRET WINTER GATE INTERACTION
   ========================================================================== */
function initGate() {
  const openBtn = document.getElementById('open-story-btn');
  const gateCard = document.getElementById('gate-card');
  const lightSweep = document.getElementById('light-sweep');
  const transitionSection = document.getElementById('transition');

  if (!openBtn || !transitionSection) return;

  openBtn.addEventListener('click', () => {
    if (gateCard) gateCard.classList.add('opening');
    if (lightSweep) {
      lightSweep.classList.remove('active');
      void lightSweep.offsetWidth;
      lightSweep.classList.add('active');
    }
    if (window.triggerSnowBurst) window.triggerSnowBurst(150);

    setTimeout(() => {
      transitionSection.scrollIntoView({ behavior: 'smooth' });
      triggerYearTransition();
    }, 520);
  });
}

/* ==========================================================================
   4. SECTION B — 2026 → 2027 CINEMATIC TRANSITION & GOLD PARTICLES
   ========================================================================== */
let triggerYearTransition = () => {};

function initYearTransition() {
  const stage = document.getElementById('year-stage');
  const canvas = document.getElementById('year-particles-canvas');
  const replayBtn = document.getElementById('replay-year-btn');
  if (!stage || !canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = stage.clientWidth;
    canvas.height = stage.clientHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  function spawnGoldSparks() {
    resizeCanvas();
    particles = [];
    const cx = canvas.width * 0.65;
    const cy = canvas.height * 0.42;

    for (let i = 0; i < 65; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.6 + Math.random() * 2.6;
      particles.push({
        x: cx + (Math.random() - 0.5) * 90,
        y: cy + (Math.random() - 0.5) * 50,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5,
        r: 1.5 + Math.random() * 2.5,
        alpha: 1,
        gold: i % 3 !== 0
      });
    }
    animateSparks();
  }

  function animateSparks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.013;
      if (p.alpha > 0) {
        alive = true;
        ctx.beginPath();
        ctx.fillStyle = p.gold
          ? `rgba(216, 184, 120, ${p.alpha})`
          : `rgba(185, 230, 255, ${p.alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (alive) requestAnimationFrame(animateSparks);
  }

  triggerYearTransition = () => {
    stage.classList.remove('animate-years');
    void stage.offsetWidth;
    stage.classList.add('animate-years');
    spawnGoldSparks();
  };

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      triggerYearTransition();
      if (window.triggerSnowBurst) window.triggerSnowBurst(90);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          triggerYearTransition();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );
  observer.observe(stage);
}

/* ==========================================================================
   5. SECTION C — TIMELINE BUILDER & SCROLL PROGRESS
   ========================================================================== */
function initTimeline() {
  const container = document.getElementById('timeline-items');
  const wrapper = document.getElementById('timeline-wrapper');
  const progress = document.getElementById('timeline-progress');
  if (!container) return;

  container.innerHTML = SITE_CONFIG.timeline
    .map((item, i) => `
      <article class="glass-card milestone-card">
        <span class="milestone-dot" aria-hidden="true"></span>
        <span class="milestone-step">${item.step}</span>
        <h3 class="milestone-title">${item.title}</h3>
        <p class="milestone-desc">${item.description}</p>
        <textarea class="write-area milestone-write" id="write-step-${i + 1}" data-title="${item.title}" rows="2" maxlength="300" aria-label="${item.title}" placeholder="✎ اكتبي هنا ردّك أو ذكرى من عندك..."></textarea>
      </article>
    `
    )
    .join('');

  const cards = container.querySelectorAll('.milestone-card');
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.2 }
  );
  cards.forEach((c) => cardObserver.observe(c));

  if (wrapper && progress) {
    window.addEventListener(
      'scroll',
      () => {
        const rect = wrapper.getBoundingClientRect();
        const viewH = window.innerHeight;
        const total = rect.height;
        const scrolled = Math.min(Math.max(viewH * 0.65 - rect.top, 0), total);
        const pct = total > 0 ? (scrolled / total) * 100 : 0;
        progress.style.height = `${pct}%`;
      },
      { passive: true }
    );
  }
}

/* ==========================================================================
   6. SECTION D — LETTER TO KITTY (LINE-BY-LINE REVEAL & REPLAY)
   ========================================================================== */
function initLetter() {
  const body = document.getElementById('letter-body');
  const replayBtn = document.getElementById('replay-letter-btn');
  if (!body) return;

  body.innerHTML = SITE_CONFIG.loveLetterParagraphs
    .map(
      (p) =>
        `<p class="${p.type === 'poetic' ? 'poetic-para' : 'egyptian-para'}">${p.text}</p>`
    )
    .join('');

  const paragraphs = Array.from(body.querySelectorAll('p'));
  let timers = [];

  function playLetterAnimation() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
    paragraphs.forEach((p) => p.classList.remove('revealed'));

    paragraphs.forEach((p, idx) => {
      const t = setTimeout(() => {
        p.classList.add('revealed');
      }, idx * 360 + 120);
      timers.push(t);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          playLetterAnimation();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  observer.observe(body);

  if (replayBtn) {
    replayBtn.addEventListener('click', playLetterAnimation);
  }
}

/* ==========================================================================
   7. SECTION E — 20 LITTLE LOVE NOTES (3D FLIP + SUBTLE TILT)
   ========================================================================== */
function initLoveNotes() {
  const grid = document.getElementById('notes-grid');
  if (!grid) return;

  grid.innerHTML = SITE_CONFIG.loveNotes
    .map(
      (msg, i) => `
      <button class="note-card" type="button" aria-pressed="false" aria-label="بطاقة رقم ${i + 1}">
        <div class="note-card-inner">
          <div class="note-face note-front">
            <div class="note-front-top">
              <span>بطاقة #${String(i + 1).padStart(2, '0')}</span>
              <span aria-hidden="true">❄</span>
            </div>
            <div class="note-front-title">رسالة شتوية مخبأة</div>
            <div class="note-tap-hint">المسي لفتح البطاقة ✦</div>
          </div>
          <div class="note-face note-back">
            <p>«${msg}»</p>
          </div>
        </div>
      </button>
    `
    )
    .join('');

  grid.querySelectorAll('.note-card').forEach((card) => {
    card.addEventListener('click', () => {
      const flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(flipped));
    });
  });
}

/* ==========================================================================
   8. SECTION F — SECRET CHRISTMAS ENVELOPES (3D OPENING)
   ========================================================================== */
function initEnvelopes() {
  const grid = document.getElementById('envelopes-grid');
  if (!grid) return;

  grid.innerHTML = SITE_CONFIG.envelopes
    .map(
      (env, idx) => `
      <div class="envelope-item" data-env-index="${idx}">
        <div class="envelope-box">
          <div class="envelope-flap" aria-hidden="true"></div>
          <button class="envelope-seal-btn" type="button" aria-label="افتحي ظرف: ${env.label}">
            ❄
          </button>
          <div class="envelope-label-area">
            <h3 class="envelope-label-title">«${env.label}»</h3>
            <button class="btn-ghost open-env-trigger" type="button">افتحي الظرف</button>
          </div>
          <div class="envelope-letter-sheet" role="region" aria-label="${env.label}">
            <p>${env.message}</p>
            <button class="close-envelope-btn" type="button">إغلاق الظرف ✕</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  grid.querySelectorAll('.envelope-item').forEach((item) => {
    const openBtns = item.querySelectorAll('.envelope-seal-btn, .open-env-trigger');
    const closeBtn = item.querySelector('.close-envelope-btn');

    openBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        item.classList.add('is-open');
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        item.classList.remove('is-open');
      });
    }
  });
}

/* ==========================================================================
   9. SECTION G — WINTER MEMORY GALLERY & LIGHTBOX
   ========================================================================== */
function getWinterIllustrationSVG(scene) {
  const scenes = {
    cabin: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#0b223d"/><circle cx="315" cy="64" r="24" fill="#FFF4DF" opacity="0.9"/><path d="M0,225 Q120,190 250,220 T400,215 L400,300 L0,300 Z" fill="#dceefa"/><rect x="145" y="155" width="90" height="62" rx="4" fill="#4b3226"/><polygon points="135,157 190,115 245,157" fill="#8F3448"/><rect x="165" y="172" width="20" height="20" fill="#ffd98e"/><rect x="198" y="172" width="20" height="20" fill="#ffd98e"/></svg>`,
    forest: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#091c33"/><circle cx="95" cy="70" r="28" fill="#B9E6FF" opacity="0.3"/><polygon points="110,85 65,215 155,215" fill="#173D35"/><polygon points="210,65 155,220 265,220" fill="#1f4e44"/><polygon points="305,95 260,218 350,218" fill="#14352e"/><rect y="215" width="400" height="85" fill="#eaf5fd"/></svg>`,
    lantern: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#08182c"/><circle cx="200" cy="145" r="85" fill="#D8B878" opacity="0.2"/><rect x="175" y="95" width="50" height="80" rx="8" fill="#ffd98e" stroke="#D8B878" stroke-width="5"/><rect x="168" y="85" width="64" height="12" rx="4" fill="#3b261c"/><rect x="168" y="173" width="64" height="12" rx="4" fill="#3b261c"/><path d="M0,235 Q200,210 400,235 L400,300 L0,300 Z" fill="#f5faff"/></svg>`,
    lake: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#0d294a"/><circle cx="200" cy="78" r="22" fill="#FFF4DF"/><path d="M0,165 L120,105 L240,165 L330,115 L400,165 Z" fill="#163c66"/><rect y="165" width="400" height="135" fill="#103258"/><ellipse cx="200" cy="225" rx="75" ry="18" fill="#FFF4DF" opacity="0.28"/></svg>`,
    cocoa: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#102B4C"/><circle cx="110" cy="60" r="6" fill="#D8B878"/><circle cx="200" cy="48" r="6" fill="#FFF4DF"/><circle cx="290" cy="62" r="6" fill="#B9E6FF"/><rect x="150" y="145" width="100" height="82" rx="14" fill="#8F3448"/><path d="M250,162 Q278,162 278,186 T250,210" fill="none" stroke="#8F3448" stroke-width="10"/><ellipse cx="200" cy="148" rx="46" ry="10" fill="#FFF4DF"/></svg>`,
    clocktower: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#071426"/><rect x="162" y="85" width="76" height="165" fill="#17385e"/><polygon points="154,85 200,38 246,85" fill="#8F3448"/><circle cx="200" cy="130" r="24" fill="#FFF4DF" stroke="#D8B878" stroke-width="4"/><line x1="200" y1="130" x2="200" y2="114" stroke="#071426" stroke-width="3"/><rect y="242" width="400" height="58" fill="#f5faff"/></svg>`
  };
  return scenes[scene] || scenes.cabin;
}

function initGallery() {
  const grid = document.getElementById('gallery-grid');
  const modal = document.getElementById('lightbox-modal');
  const backdrop = document.getElementById('lightbox-backdrop');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const mediaBox = document.getElementById('lightbox-media');
  const titleEl = document.getElementById('lightbox-title');
  const captionEl = document.getElementById('lightbox-caption');

  if (!grid || !modal) return;
  let currentIndex = 0;

  function renderMedia(item) {
    if (item.image && item.image.trim() !== '') {
      return `<img src="${item.image}" alt="${item.title}" loading="lazy" />`;
    }
    return getWinterIllustrationSVG(item.scene);
  }

  grid.innerHTML = SITE_CONFIG.gallery
    .map(
      (item, idx) => `
      <article class="glass-card gallery-frame" tabindex="0" role="button" data-index="${idx}" aria-label="افتحي إطار: ${item.title}">
        <div class="frame-viewport">
          ${renderMedia(item)}
          <span class="frame-badge">${item.image ? 'ذكرى مصورة' : 'إطار جاهز للإضافة'}</span>
        </div>
        <div class="frame-caption">
          <div>
            <h3>${item.title}</h3>
            <span>${item.subtitle}</span>
          </div>
          <span aria-hidden="true">❄</span>
        </div>
      </article>
    `
    )
    .join('');

  function openLightbox(idx) {
    currentIndex = (idx + SITE_CONFIG.gallery.length) % SITE_CONFIG.gallery.length;
    const item = SITE_CONFIG.gallery[currentIndex];
    mediaBox.innerHTML = renderMedia(item);
    titleEl.textContent = item.title;
    captionEl.textContent = item.caption;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    closeBtn.focus();
  }

  function closeLightbox() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  grid.querySelectorAll('.gallery-frame').forEach((card) => {
    const idx = Number(card.dataset.index);
    card.addEventListener('click', () => openLightbox(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  backdrop.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => openLightbox(currentIndex - 1));
  nextBtn.addEventListener('click', () => openLightbox(currentIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentIndex + 1);
    if (e.key === 'ArrowRight') openLightbox(currentIndex - 1);
  });
}

/* ==========================================================================
   10. SECTION H — MAGIC SNOW GLOBE (SHAKE & SWIRL)
   ========================================================================== */
function initSnowGlobe() {
  const stage = document.getElementById('snow-globe-stage');
  const btn = document.getElementById('shake-globe-btn');
  const canvas = document.getElementById('globe-canvas');
  if (!stage || !canvas) return;

  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  let swirlBoost = 0;

  const globeFlakes = Array.from({ length: 75 }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.2 + Math.random() * 2.2,
    vy: 0.4 + Math.random() * 0.8,
    vx: (Math.random() - 0.5) * 0.6,
    isGold: i % 5 === 0
  }));

  function animateGlobe() {
    ctx.clearRect(0, 0, w, h);
    const mult = swirlBoost > 0 ? 3.5 : 1;
    if (swirlBoost > 0) swirlBoost--;

    for (const f of globeFlakes) {
      if (swirlBoost > 0) {
        f.x += (Math.random() - 0.5) * 6;
        f.y -= Math.random() * 3.5;
      } else {
        f.y += f.vy * mult;
        f.x += f.vx;
      }

      if (f.y > h) f.y = 0;
      if (f.y < 0) f.y = h;
      if (f.x > w) f.x = 0;
      if (f.x < 0) f.x = w;

      ctx.beginPath();
      ctx.fillStyle = f.isGold ? 'rgba(216, 184, 120, 0.85)' : 'rgba(255, 255, 255, 0.82)';
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(animateGlobe);
  }
  animateGlobe();

  function shakeGlobe() {
    stage.classList.remove('shaking');
    void stage.offsetWidth;
    stage.classList.add('shaking');
    swirlBoost = 95;
  }

  if (btn) btn.addEventListener('click', shakeGlobe);
  stage.addEventListener('click', shakeGlobe);
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      shakeGlobe();
    }
  });
}

/* ==========================================================================
   11. SECTION I — 2027 WISH TREE ORNAMENTS
   ========================================================================== */
function initWishTree() {
  const layer = document.getElementById('ornaments-layer');
  const badge = document.getElementById('wish-badge');
  const textEl = document.getElementById('wish-text');
  const subEl = document.getElementById('wish-subtext');
  if (!layer || !textEl) return;

  layer.innerHTML = SITE_CONFIG.wishes
    .map(
      (w, idx) => `
      <button
        class="ornament-btn"
        type="button"
        style="left:${w.x}%; top:${w.y}%; background:${w.color}; animation-delay:${idx * 0.25}s;"
        data-wish-idx="${idx}"
        aria-label="أمنية رقم ${idx + 1}"
      >
        ✦
      </button>
    `
    )
    .join('');

  const buttons = layer.querySelectorAll('.ornament-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const idx = Number(btn.dataset.wishIdx);
      const wish = SITE_CONFIG.wishes[idx];
      badge.textContent = `أمنية 2027 • #${idx + 1}`;
      textEl.textContent = `«${wish.text}»`;
      subEl.textContent = wish.sub;
    });
  });
}

/* ==========================================================================
   12. SECTION K — THE FINAL GIFT BOX & RISING PARTICLES
   ========================================================================== */
function initFinalGift() {
  const openBtn = document.getElementById('open-final-gift-btn');
  const box = document.getElementById('gift-box-3d');
  const letter = document.getElementById('final-letter-reveal');
  const canvas = document.getElementById('gift-particles-canvas');
  if (!openBtn || !box || !letter) return;

  const ctx = canvas ? canvas.getContext('2d') : null;
  let sparks = [];

  function burstGiftParticles() {
    if (!canvas || !ctx) return;
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    const cx = canvas.width / 2;
    const cy = 180;

    sparks = Array.from({ length: 75 }, (_, i) => ({
      x: cx + (Math.random() - 0.5) * 90,
      y: cy,
      vx: (Math.random() - 0.5) * 3.4,
      vy: -1.4 - Math.random() * 3.4,
      r: 2 + Math.random() * 2.8,
      alpha: 1,
      gold: i % 2 === 0
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= 0.011;
        if (s.alpha > 0) {
          active = true;
          ctx.beginPath();
          ctx.fillStyle = s.gold
            ? `rgba(216, 184, 120, ${s.alpha})`
            : `rgba(245, 250, 255, ${s.alpha})`;
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (active) requestAnimationFrame(draw);
    }
    draw();
  }

  openBtn.addEventListener('click', () => {
    box.classList.add('is-opened');
    letter.classList.add('is-visible');
    letter.setAttribute('aria-hidden', 'false');
    openBtn.textContent = 'فُتحت هديتك بكل حب ✨';
    burstGiftParticles();
    if (window.triggerSnowBurst) window.triggerSnowBurst(130);
  });
}

/* ==========================================================================
   13. NAVIGATION OBSERVER, SECTION REVEALS & BACK-TO-TOP
   ========================================================================== */
function initNavigationAndReveals() {
  const sections = document.querySelectorAll('.reveal-section');
  const allObserved = document.querySelectorAll('header[id], section[id]');
  const navDots = document.querySelectorAll('.nav-dot');
  const backTop = document.getElementById('back-to-top');

  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.12 }
  );
  sections.forEach((sec) => revealObs.observe(sec));

  const navObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navDots.forEach((dot) => {
            dot.classList.toggle('active', dot.dataset.target === id);
          });
        }
      });
    },
    { threshold: 0.35 }
  );
  allObserved.forEach((sec) => navObs.observe(sec));

  if (backTop) {
    window.addEventListener(
      'scroll',
      () => {
        backTop.classList.toggle('visible', window.scrollY > 500);
      },
      { passive: true }
    );

    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   INITIALIZE ALL EXPERIENCES
   ========================================================================== */
/* ==========================================================================
   WRITING SPACES → ONE WHATSAPP MESSAGE
   ========================================================================== */
// EDIT HERE — رقم الواتساب بكود الدولة من غير + أو مسافات
const WHATSAPP_NUMBER = '201025037036';

function initWriting() {
  const areas = document.querySelectorAll('.write-area');
  const preview = document.getElementById('write-preview');
  const button = document.getElementById('write-send');
  if (!preview || !button) return;

  const collect = () => {
    const parts = Array.from(areas)
      .filter((a) => a.value.trim())
      .map((a) => `❄️ *${a.dataset.title}*\n${a.value.trim()}`);
    if (!parts.length) return '';
    return ['💌 *رسالة من Kitty*', '━━━━━━━━━━', parts.join('\n\n'), '━━━━━━━━━━', '✨ 2026 ← 2027 🤍'].join('\n');
  };

  const update = () => {
    preview.textContent = collect().replace(/\*/g, '') || 'لسه مفيش حاجة مكتوبة.';
    button.disabled = !collect();
    button.style.opacity = button.disabled ? '0.5' : '1';
  };

  areas.forEach((area) => {
    // حفظ المكتوب على نفس الجهاز لو الصفحة اتقفلت
    try { area.value = localStorage.getItem(area.id) || ''; } catch (e) {}
    area.addEventListener('input', () => {
      try { localStorage.setItem(area.id, area.value); } catch (e) {}
      update();
    });
  });

  button.addEventListener('click', () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(collect())}`;
    window.open(url, '_blank', 'noopener');
  });

  update();
}

document.addEventListener('DOMContentLoaded', () => {
  applyPersonalization();
  initGlobalSnow();
  initGate();
  initYearTransition();
  initTimeline();
  initLetter();
  initLoveNotes();
  initEnvelopes();
  initGallery();
  initSnowGlobe();
  initWishTree();
  initFinalGift();
  initNavigationAndReveals();
  initWriting(); // بعد رسم المحطات
});
