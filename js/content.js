/* ============================================================
   OUR LOVE STORY — content
   Everything here is meant to be edited. Text, photos, songs.
   ============================================================ */
const CONTENT = {
  name: { en: "Sagi", ar: "سجي" },
  coverTitle: { en: "OUR LOVE STORY", ar: "قصة حبنا" },
  // sha256 of the secret word. Default word: ourstory
  passwordHash: "3d947380ca2730aad38f37d9946106382824181651a872aba7b537e271dc3224",
  strings: {
    en: {
      brand: "Our Love Story", locked: "Chapter I · Locked", steps: "Step {n} of 3",
      heroEyebrow: "A private letter · For one person only",
      heroTitle: "A Story<br>Written Just<br>For You...",
      heroBody: "There is something I've been wanting to tell you. It has been sitting in my chest for a while, and it finally found a place to live.",
      openLetter: "Open My Letter", sealed: "Sealed · The book stays locked until you answer",
      letterEyebrow: "The Confession", letterTitle: "Before the book,<br>a few honest words.",
      step1: "Read the letter", step2: "Answer one question", step3: "Unlock with the secret word",
      cont: "Continue", qEyebrow: "One question, no wrong answer",
      yes: "Yes, I would love to", later: "I need a little more time...",
      savedPrivately: "Your answer is saved privately with the exact date and time",
      yesTitle: "Then it's time to unlock the first chapter of our story...",
      yesBody: "He will send you the secret word himself. Nothing opens until he does.",
      laterTitle: "Take all the time you need.",
      laterBody: "No pressure, no countdown. The book will still be here, and so will he.",
      pwEyebrow: "The secret word", pwTitle: "The first chapter<br>is waiting for you.",
      pwBody: "The book opens only with the word he sent you, the one that lives in our story and nowhere else.",
      pwLabel: "Enter the password", pwBtn: "Unlock the Book", pwWrong: "That word isn't the one. Try again.",
      pwOk: "Unlocked. Turning to page one...", remember: "Remember me on this device",
      reader: "Reader", prev: "Previous", next: "Next"
    },
    ar: {
      brand: "قصة حبنا", locked: "الفصل الأول · مقفول", steps: "خطوة {n} من ٣",
      heroEyebrow: "خطاب خاص · لشخص واحد بس",
      heroTitle: "قصة كتبتها<br>مخصوص<br>عشانك...",
      heroBody: "في حاجة كنت عايز أقولهالك من فترة. فضلت جوايا لحد ما لقيتلها مكان تعيش فيه.",
      openLetter: "افتحي خطابي", sealed: "مختوم · الكتاب مش هيتفتح غير لما تجاوبي",
      letterEyebrow: "الاعتراف", letterTitle: "قبل الكتاب،<br>كلمتين بصدق.",
      step1: "اقري الخطاب", step2: "جاوبي على سؤال", step3: "افتحي بالكلمة السرية",
      cont: "كمّلي", qEyebrow: "سؤال واحد، ومفيش إجابة غلط",
      yes: "أيوه، نفسي", later: "محتاجة وقت شوية...",
      savedPrivately: "إجابتك بتتحفظ بشكل خاص مع التاريخ والوقت",
      yesTitle: "يبقى الوقت جه نفتح أول فصل في قصتنا...",
      yesBody: "هو اللي هيبعتلك الكلمة السرية بنفسه. مفيش حاجة بتتفتح من غيره.",
      laterTitle: "خدي وقتك كله.",
      laterBody: "مفيش ضغط ولا عدّاد. الكتاب هيفضل هنا، وهو كمان.",
      pwEyebrow: "الكلمة السرية", pwTitle: "أول فصل<br>مستنيك.",
      pwBody: "الكتاب بيتفتح بالكلمة اللي بعتهالك بس، الكلمة اللي عايشة في قصتنا ومش موجودة في أي حتة تانية.",
      pwLabel: "اكتبي الكلمة", pwBtn: "افتحي الكتاب", pwWrong: "الكلمة دي مش هي. جربي تاني.",
      pwOk: "اتفتح. بنقلب على أول صفحة...", remember: "افتكريني على الجهاز ده",
      reader: "الكتاب", prev: "السابق", next: "التالي"
    }
  },
  letter: {
    en: { greet: "Sagi,", p1: "I'm not good at saying things like this out loud, so I built you a place where I could say them properly. Somewhere quiet, where the words don't rush.", p2: "I don't know what this becomes. But I know that my days got lighter the day you walked into them, and I'd like to find out what happens next, together.", sig: "Always yours", date: "Written 12 December" },
    ar: { greet: "سجي،", p1: "أنا مش شاطر أقول حاجات زي دي بصوت عالي، فبنيتلك مكان أقولهالك فيه صح. مكان هادي، الكلام فيه مش بيجري.", p2: "مش عارف ده هيبقى إيه. بس عارف إن أيامي بقت أخف من يوم ما دخلتيها، ونفسي نعرف اللي جاي إيه، مع بعض.", sig: "دايماً ليكي", date: "مكتوب ١٢ ديسمبر" }
  },
  question: { en: "Would you give us a chance to start our own beautiful story?", ar: "هتدي فرصة نبدأ قصتنا الحلوة؟" },
  pages: [
    {
      id: "poem", type: "poem", label: { en: "Our Poem", ar: "قصيدتنا" },
      en: { chapter: "Chapter One", title: "Our Poem", ded: "For Sagi, who made an ordinary December feel like the first page of something.", lines: ["When I met you,", "the days were just days —", "morning, afternoon, night, repeat.", "Then you laughed at something small,", "and the ordinary learned your name."], body: ["I don't ask for forever tonight.", "Only for one page, then the next:", "your hand in mine on the paper,", "two names written in the same ink."], sig: "so turn it slowly, Sagi", note: "The story starts where you say yes" },
      ar: { chapter: "الفصل الأول", title: "قصيدتنا", ded: "لسجي، اللي خلّت ديسمبر عادي يبقى أول صفحة في حاجة جديدة.", lines: ["لما عرفتك،", "كانت الأيام مجرد أيام —", "صبح، ضهر، ليل، وتكرار.", "وبعدين ضحكتي على حاجة صغيرة،", "والعادي اتعلّم اسمك."], body: ["مش بطلب العمر كله الليلة.", "بس صفحة، وبعدها اللي بعدها:", "إيدك في إيدي على الورق،", "واسمين مكتوبين بنفس الحبر."], sig: "فاقلبيها على مهلك يا سجي", note: "الحكاية بتبدأ من عند إجابتك" }
    },
    {
      id: "memories", type: "memories", label: { en: "Our Memories", ar: "ذكرياتنا" },
      en: { chapter: "Chapter Two", title: "Our Memories", sub: "Little days that turned out to be the big ones.", cap1: "the first coffee", cap2: "you, laughing", date: "12 February · Cairo", text: "We stayed until the café turned its chairs upside down. I remember your coat, not the coffee.", big: "our first sunset", bigDate: "Ras Sudr · 4 April 2026" },
      ar: { chapter: "الفصل التاني", title: "ذكرياتنا", sub: "أيام صغيرة طلعت هي الكبيرة.", cap1: "أول قعدة", cap2: "ضحكتك", date: "١٢ فبراير · القاهرة", text: "قعدنا لحد ما القهوة قلبت الكراسي. فاكرة الكوتشي بتاعك، مش القهوة.", big: "أول غروب", bigDate: "رأس سدر · ٤ أبريل ٢٠٢٦" }
    },
    {
      id: "music", type: "music", label: { en: "Our Music", ar: "مزيكتنا" },
      en: { chapter: "The soundtrack", title: "Our Music", sub: "Songs that belong to a page, not just a playlist.", now: "Now playing", song: "Our Song", artist: "the one playing when you said yes", meta: "3:18 · attached to “our first sunset”", tracks: [["Our Song", "playing now · 3:18"], ["The Long Drive", "for the Cairo → Sokhna road · 4:02"], ["Slow December", "the night we first talked till 3am · 2:51"], ["Her Voice Note", "kept forever · 0:38"]], note: "Every song can be pinned to a memory page, so the music starts when she reaches it." },
      ar: { chapter: "الموسيقى", title: "مزيكتنا", sub: "أغاني بتخص صفحة، مش مجرد قائمة تشغيل.", now: "بتشتغل دلوقتي", song: "أغنيتنا", artist: "اللي كانت شغالة وقت ما قولتي أيوه", meta: "٣:١٨ · مربوطة بـ«أول غروب»", tracks: [["أغنيتنا", "بتشتغل دلوقتي · ٣:١٨"], ["الطريق الطويل", "على طريق القاهرة → السخنة · ٤:٠٢"], ["ديسمبر الهادي", "ليلة أول كلام لحد ٣ الصبح · ٢:٥١"], ["فويس نوت صوتك", "محفوظ للأبد · ٠:٣٨"]], note: "كل أغنية بتتربط بصفحة ذكرى، فالموسيقى تبدأ أول ما توصلها." }
    },
    {
      id: "videos", type: "videos", label: { en: "Our Videos", ar: "فيديوهاتنا" },
      en: { chapter: "Chapter Two · Motion", title: "Our Videos", cap: "first sunset together", text: "You kept saying the light was too pretty to go home. So we stayed, and I recorded the sea instead of you, because you were watching it.", date: "Ras Sudr · 4 April · 1080p", clips: [["The day we got lost", "Wrong turn, right company.", "22 May 2026"], ["Your laugh, recorded", "I play this on bad days.", "3 July 2026"]] },
      ar: { chapter: "الفصل التاني · حركة", title: "فيديوهاتنا", cap: "أول غروب مع بعض", text: "فضلتي تقولي النور حلو أوي مش ناقص غير إننا نروح. فقعدنا، وصورت البحر بدالك، لأنك كنتي بتتفرجي عليه.", date: "رأس سدر · ٤ أبريل · 1080p", clips: [["يوم ما تهنا", "طريق غلط، وصحبة صح.", "٢٢ مايو ٢٠٢٦"], ["ضحكتك مسجلة", "بشغّلها في الأيام الوحشة.", "٣ يوليو ٢٠٢٦"]] }
    },
    {
      id: "notes", type: "notes", label: { en: "Notes", ar: "ملاحظات" },
      en: { chapter: "Chapter Three", title: "Things I love about you", items: ["The way you argue with the sea when a wave ruins your plan.", "You send voice notes instead of texts, because you think out loud.", "Your handwriting on the corner of my notebook, half a sentence.", "How you say my name when you're tired. Softer, like it's yours.", "You keep every receipt from every place we eat at.", "That you found this book at all. That you opened it."], sealed: "Sealed until 1 March", letterTitle: "A letter for your birthday", letterBody: "If you're reading this, the year is over and you're still here. Thank you for staying through the version of me that was still learning how to be someone's person.", letterSig: "always, me" },
      ar: { chapter: "الفصل التالت", title: "حاجات بحبها فيكي", items: ["طريقتك في الجدال مع البحر لما موجة تخرب خطتك.", "بتبعتلي فويس نوت مش رسايل، لأنك بتفكري بصوت عالي.", "خط إيدك على كورنر النوتة، نص جملة.", "طريقة ما بتقولي اسمي لما تكوني تعبانة. أهدى، كأنه بتاعك.", "بتحتفظي بكل فاتورة من كل مكان أكلنا فيه.", "إنك لقيتي الكتاب ده أصلاً. وإنك فتحتيه."], sealed: "مقفول لحد ١ مارس", letterTitle: "رسالة عيد ميلادك", letterBody: "لو بتقري ده، يبقى السنة خلصت وإنتي لسه هنا. شكراً إنك فضلتي مع النسخة اللي كانت لسه بتتعلم تبقى شخص حد.", letterSig: "دايماً، أنا" }
    }
  ],
  photos: { a: "img/mock-letters.jpg", b: "img/mock-petals.jpg", c: "img/mock-beach.jpg", d: "img/mock-bokeh.jpg", e: "img/mock-silk.jpg" }
};
