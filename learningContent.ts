// This structure keeps large content blocks separate for maintainability.

export const learningSectionsContent = {
  ku: [
    {
      title: 'بابەتی یەکەم: پێشەکییەک لەسەر سوننەت و گرنگییەکەی',
      icon: { name: 'InfoIcon' },
      colorClasses: { accent: 'border-t-blue-500', bg: 'bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20', text: 'text-blue-600 dark:text-blue-400', iconBg: 'bg-blue-100 dark:bg-blue-900 dark:bg-opacity-50' },
      content: {
        intro: [
          { type: 'h3', content: 'پێناسەی سوننەت و جۆرەکانی' },
          { type: 'p', content: "سوننەتی پێغەمبەر (ﷺ) لە زمانەوانیدا بە واتای 'ڕێگا و ڕێباز' دێت، بەڵام لە زاراوەی شەرعیدا دووەم سەرچاوەی یاسادانانی ئیسلامە. بریتییە لە هەموو ئەوەی لە پێغەمبەرەوە (ﷺ) گێڕدراوەتەوە، کە دەکرێت بە چوار بەشی سەرەکییەوە:" },
          { type: 'ul', items: [
              "<strong>سوننەتی وتەیی (القولية):</strong> بریتییە لەو وتانەی پێغەمبەر (ﷺ) کە بۆ مەبەستی یاسادانان و ڕێنمایی فەرموویەتی، وەک فەرموودەی «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ».",
              "<strong>سوننەتی کرداریی (الفعلية):</strong> بریتییە لەو کارانەی پێغەمبەر (ﷺ) ئەنجامی داون، وەک چۆنیەتی نوێژکردن، حەجکردن، و دەستنوێژگرتن.",
              "<strong>سوننەتی دانپێدانان (التقريرية):</strong> بریتییە لە بێدەنگبوون یان ڕەزامەندی پێغەمبەر (ﷺ) لەسەر وتە یان کرداری هاوەڵێک کە لە ئامادەبوونی ئەودا ئەنجامدراوە.",
              "<strong>سوننەتی سیفاتی (الوصفية):</strong> بریتییە لە سیفەتە جەستەیی (الخَلقية) و ڕەوشتییە (الخُلقية) بەرزەکانی پێغەمبەر (ﷺ)."
          ]}
        ],
        importance: [
          { type: 'h3', content: 'پێگە و گرنگی سوننەت لە شەریعەتدا' },
          { type: 'p', content: 'تێگەیشتن لە دین بەبێ تێگەیشتن لە سوننەت مەحاڵە. سوننەت چەندین ڕۆڵی گرنگی هەیە:' },
          { type: 'ul', items: [
              "<strong>ڕوونکەرەوەی قورئان (مبينة للقرآن):</strong> زۆرێک لە ئایەتەکانی قورئان بەشێوەی گشتی (مجمل) هاتوون، سوننەت دێت و وردەکارییەکانی ڕوون دەکاتەوە. بۆ نموونە قورئان فەرمانی نوێژ دەکات، بەڵام سوننەت چۆنیەتی و ژمارەی ڕکاتەکانمان فێردەکات.",
              "<strong>جەختکەرەوەی قورئان (مؤكدة للقرآن):</strong> هەندێک حوکم هەن کە هەم لە قورئان و هەم لە سوننەتدا هاتوون، سوننەت لێرەدا جەخت لەسەر گرنگییەکەی دەکاتەوە.",
              "<strong>دامەزرێنەری حوکم (مؤسسة للأحكام):</strong> هەندێک حوکمی شەرعی هەن کە تەنها لە سوننەتدا هاتوون و لە قورئاندا ئاماژەیان پێ نەکراوە، وەک حەرامکردنی خواردنی گۆشتی کەر و پۆشینی ئاوریشم بۆ پیاوان.",
              "<strong>بەڵگەی سوننەت لە قورئانەوە:</strong> خوای گەورە لە چەندین ئایەتدا فەرمانمان پێدەکات شوێنی پێغەمبەر (ﷺ) بکەوین:",
          ]},
          { type: 'quote', content: '"وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانتَهُوا"' },
          { type: 'quote', content: '"مَّن يُطِعِ الرَّسُولَ فَقَدْ أَطَاعَ اللَّهَ"' }
        ]
      }
    },
    {
      title: 'بابەتی دووەم: پێکهاتەی حەدیس (سەنەد و مەتن)',
      icon: { name: 'BookOpenIcon' },
      colorClasses: { accent: 'border-t-teal-500', bg: 'bg-teal-50 dark:bg-teal-900 dark:bg-opacity-20', text: 'text-teal-600 dark:text-teal-400', iconBg: 'bg-teal-100 dark:bg-teal-900 dark:bg-opacity-50' },
      content: {
          definition: [
              { type: 'h3', content: 'پێناسەی سەنەد و مەتن' },
              { type: 'p', content: 'هەر حەدیسێک لە دوو بەشی سەرەکی پێکدێت:' },
              { type: 'ul', items: [
                  "<strong>سەنەد (السند):</strong> بریتییە لە زنجیرەی ئەو کەسانەی (گێڕەرەوەکان) کە حەدیسەکەیان یەک لەدوای یەک گواستووەتەوە تا دەگاتەوە بە پێغەمبەر (ﷺ). لێکۆڵینەوە لە سەنەد زانستێکی سەربەخۆیە بە ناوی (علم الرجال) کە تایبەتە بە ناسینی باری گێڕەرەوەکان لە ڕووی متمانەپێکراوی و یادگە و ڕەوشتەوە.",
                  "<strong>مەتن (المتن):</strong> بریتییە لە دەقی حەدیسەکە خۆی، واتە ئەو وتە یان کردارەی کە دەدرێتە پاڵ پێغەمبەر (ﷺ) دوای کۆتایی هاتنی زنجیرەی سەنەدەکە."
              ]}
          ],
          example: [
              { type: 'h3', content: 'نموونەیەکی ڕوون' },
              { type: 'p', content: 'بۆ تێگەیشتنێکی باشتر، با سەیری بەناوبانگترین حەدیس بکەین:' },
              { type: 'component', componentName: 'AnimatedHadithExample' }
          ]
      }
    },
    {
      title: 'بابەتی سێیەم: زاراوە سەرەکییەکانی زانستی حەدیس',
      icon: { name: 'UsersIcon' },
      colorClasses: { accent: 'border-t-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900 dark:bg-opacity-20', text: 'text-indigo-600 dark:text-indigo-400', iconBg: 'bg-indigo-100 dark:bg-indigo-900 dark:bg-opacity-50' },
      content: {
          terms: [
              { type: 'h3', content: 'ناساندنی زاراوە بنەڕەتییەکان' },
              { type: 'ul', items: [
                  "<strong>الحديث:</strong> هەموو ئەوەی دەدرێتە پاڵ پێغەمبەر (ﷺ) لە وتە، کردار، دانپێدانان، یان سیفەت.",
                  "<strong>الخبر:</strong> لەلای زۆربەی زانایان هەمان واتای حەدیسی هەیە، هەندێکیان دەڵێن گشتیترە و ژیاننامەی غەیری پێغەمبەریش (ﷺ) دەگرێتەوە.",
                  "<strong>الأثر:</strong> زۆرجار بۆ وتەی هاوەڵان (الصحابة) و شوێنکەوتووان (التابعين) بەکاردێت.",
                  "<strong>الإسناد (یان السند):</strong> زنجیرەی گێڕەرەوەکان.",
                  "<strong>المُحدِّث:</strong> ئەو زانایەی کە پسپۆڕە لە زانستی حەدیسدا، شارەزایە لە سەنەد و مەتن و باری گێڕەرەوەکاندا.",
                  "<strong>الراوي:</strong> گێڕەرەوەی حەدیس، هەر کەسێک لە زنجیرەی سەنەدەکەدا.",
                  "<strong>الصحابي:</strong> ئەو کەسەی کە بە باوەڕەوە پێغەمبەری (ﷺ) بینیوە و لەسەر ئیسلام مردووە.",
                  "<strong>التابعي:</strong> ئەو کەسەی کە هاوەڵێکی بینیوە و لەسەر ئیسلام مردووە."
              ]}
          ]
      }
    },
    {
      title: 'بابەتی چوارەم: چۆنیەتی پاراستن و کۆکردنەوەی حەدیس',
      icon: { name: 'CheckCircleIcon' },
      colorClasses: { accent: 'border-t-green-500', bg: 'bg-green-50 dark:bg-green-900 dark:bg-opacity-20', text: 'text-green-600 dark:text-green-400', iconBg: 'bg-green-100 dark:bg-green-900 dark:bg-opacity-50' },
      content: {
          stages: [
              { type: 'h3', content: 'قۆناغەکانی پاراستنی سوننەت' },
              { type: 'p', content: "سوننەتی پێغەمبەر (ﷺ) بە چەند قۆناغێکی ورد و زانستیدا تێپەڕیوە تا بە ئێمە گەیشتووە:" },
              { type: 'ul', items: [
                  "<strong>قۆناغی یەکەم (سەردەمی پێغەمبەر ﷺ):</strong> هاوەڵان بە پەرۆشەوە گوێیان لە فەرموودەکان دەگرت و لەبەریان دەکرد و بۆ یەکتریان دەگێڕایەوە. هەندێکیان مۆڵەتی نووسینەوەیان وەرگرتبوو، وەک عەبدوڵڵای کوڕی عەمری کوڕی عاس.",
                  "<strong>قۆناغی دووەم (سەردەمی هاوەڵان و تابعین):</strong> دوای کۆچی دوایی پێغەمبەر (ﷺ)، هاوەڵان لە شارە جیاوازەکاندا بڵاوبوونەوە. ترسی لەناوچوونی سوننەت و دەرکەوتنی درۆ بەناوی پێغەمبەرەوە (ﷺ) وایکرد کە زۆر بەوریاییەوە حەدیس وەربگرن و پرسیار لە سەنەد بکەن.",
                  "<strong>قۆناغی سێیەم (سەدەی دووەم و سێیەمی کۆچی - سەردەمی زێڕین):</strong> لەسەر فەرمانی خەلیفە عومەری کوڕی عەبدولعەزیز، پرۆسەی فەرمی کۆکردنەوە و نووسینەوەی حەدیس دەستیپێکرد. لەم سەردەمەدا بوو کە کتێبە گەورەکانی حەدیس نووسرانەوە و زانستی حەدیس گەیشتە لوتکە."
              ]}
          ]
      }
    },
    {
      title: 'بابەتی پێنجەم: ناساندنی کتێبە سەرەکییەکانی حەدیس',
      icon: { name: 'LibraryIcon' },
      colorClasses: { accent: 'border-t-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20', text: 'text-yellow-600 dark:text-yellow-400', iconBg: 'bg-yellow-100 dark:bg-yellow-900 dark:bg-opacity-50' },
      content: {
          kutub: [
              { type: 'h3', content: 'گرنگترین سەرچاوەکانی حەدیس' },
              { type: 'p', content: "ئەو کتێبانەی کە بە سەرچاوەی سەرەکی دادەنرێن لە زانستی حەدیسدا بریتین لە 'الكتب الستة' (شەش کتێبەکە) و چەند کتێبێکی تر:" },
              { type: 'ul', items: [
                  "<strong>صحيح البخاري:</strong> بە ڕاستترین کتێب دادەنرێت دوای قورئانی پیرۆز. ئیمامی بوخاری مەرجی زۆر توندی داناوە بۆ وەرگرتنی حەدیسەکان.",
                  "<strong>صحيح مسلم:</strong> لە پلەی دووەمدایە لەدوای بوخاری. ئیمامی موسلیم ڕێکخستنێکی زانستیانەتری بۆ کتێبەکەی کردووە.",
                  "<strong>سنن أبي داود:</strong> گرنگی بەو حەدیسانە داوە کە بوونەتە بنەما بۆ حوکمە شەرعییەکان (أحاديث الأحكام).",
                  "<strong>جامع الترمذي:</strong> بەوە ناسراوە کە دوای هەر حەدیسێک، پلەکەی (صحيح، حسن، ضعيف) دیاری دەکات و بۆچوونی زانایانیش باس دەکات.",
                  "<strong>سنن النسائي:</strong> بەوە ناسراوە کە مەرجی توندی هەبووە لە وەرگرتنی گێڕەرەوەکاندا، هەربۆیە کەمترین حەدیسی زەعیفی تێدایە لەدوای صحیحین.",
                  "<strong>سنن ابن ماجه:</strong> لە پلەی شەشەمدایە و هەندێک حەدیسی زۆر زەعیفی تێدایە بە بەراورد بەوانی تر.",
                  "<strong>موطأ الإمام مالك:</strong> یەکێکە لە کۆنترین کتێبەکانی حەدیس و فیقهـ."
              ]}
          ]
      }
    }
  ],
  en: [
    {
      title: 'Topic 1: Introduction to the Sunnah and its Importance',
      icon: { name: 'InfoIcon' },
      colorClasses: { accent: 'border-t-blue-500', bg: 'bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20', text: 'text-blue-600 dark:text-blue-400', iconBg: 'bg-blue-100 dark:bg-blue-900 dark:bg-opacity-50' },
      content: {
        intro: [
          { type: 'h3', content: 'Definition and Types of Sunnah' },
          { type: 'p', content: "Linguistically, the Sunnah of the Prophet (ﷺ) means 'way or path.' In Islamic terminology, it is the second source of Islamic legislation. It comprises everything narrated from the Prophet (ﷺ), which can be divided into four main categories:" },
          { type: 'ul', items: [
              "<strong>Verbal Sunnah (al-Qawliyyah):</strong> These are the sayings of the Prophet (ﷺ) for the purpose of legislation and guidance, such as the hadith, 'Verily, actions are by intentions.'",
              "<strong>Action-based Sunnah (al-Fi'liyyah):</strong> These are the actions performed by the Prophet (ﷺ), such as the manner of praying, performing Hajj, and making ablution.",
              "<strong>Tacit Approval Sunnah (al-Taqririyyah):</strong> This refers to the silence or approval of the Prophet (ﷺ) regarding a saying or action of a companion performed in his presence.",
              "<strong>Attributive Sunnah (al-Wasfiyyah):</strong> This includes the noble physical (al-Khalqiyyah) and moral (al-Khuluqiyyah) attributes of the Prophet (ﷺ)."
          ]}
        ],
        importance: [
          { type: 'h3', content: 'The Status and Importance of Sunnah in Sharia' },
          { type: 'p', content: "Understanding the religion is impossible without understanding the Sunnah. The Sunnah has several important roles:" },
          { type: 'ul', items: [
              "<strong>Clarifier of the Quran (Mubayyinah lil-Quran):</strong> Many verses of the Quran are general (mujmal), and the Sunnah comes to explain their details. For example, the Quran commands prayer, but the Sunnah teaches us how to pray and the number of rak'ahs.",
              "<strong>Confirmer of the Quran (Mu'akkidah lil-Quran):</strong> Some rulings are mentioned in both the Quran and the Sunnah. Here, the Sunnah emphasizes their importance.",
              "<strong>Establisher of Rulings (Mu'assisah lil-Ahkam):</strong> Some legal rulings are found only in the Sunnah and are not mentioned in the Quran, such as the prohibition of eating donkey meat and wearing silk for men.",
              "<strong>Evidence for the Sunnah from the Quran:</strong> Allah the Almighty commands us in many verses to follow the Prophet (ﷺ):",
          ]},
          { type: 'quote', content: '"And whatever the Messenger has given you - take it; and what he has forbidden you - refrain from."' },
          { type: 'quote', content: '"He who obeys the Messenger has obeyed Allah."' }
        ]
      }
    },
    {
      title: 'Topic 2: Structure of a Hadith (Sanad & Matn)',
      icon: { name: 'BookOpenIcon' },
      colorClasses: { accent: 'border-t-teal-500', bg: 'bg-teal-50 dark:bg-teal-900 dark:bg-opacity-20', text: 'text-teal-600 dark:text-teal-400', iconBg: 'bg-teal-100 dark:bg-teal-900 dark:bg-opacity-50' },
      content: {
          definition: [
              { type: 'h3', content: 'Definition of Sanad and Matn' },
              { type: 'p', content: 'Every hadith consists of two main parts:' },
              { type: 'ul', items: [
                  "<strong>Sanad (Chain of Narrators):</strong> This is the chain of individuals (narrators) who have transmitted the hadith from one to another until it reaches the Prophet (ﷺ). The study of the Sanad is a science in itself, known as 'Ilm al-Rijal' (The Science of Men), which specializes in assessing the narrators in terms of their reliability, memory, and character.",
                  "<strong>Matn (Text):</strong> This is the actual text of the hadith itself, i.e., the saying or action attributed to the Prophet (ﷺ) that comes after the chain of narrators."
              ]}
          ],
          example: [
              { type: 'h3', content: 'A Clear Example' },
              { type: 'p', content: 'For a better understanding, let\'s look at the most famous hadith:' },
              { type: 'component', componentName: 'AnimatedHadithExample' }
          ]
      }
    },
    {
      title: 'Topic 3: Key Terminologies in Hadith Science',
      icon: { name: 'UsersIcon' },
      colorClasses: { accent: 'border-t-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900 dark:bg-opacity-20', text: 'text-indigo-600 dark:text-indigo-400', iconBg: 'bg-indigo-100 dark:bg-indigo-900 dark:bg-opacity-50' },
      content: {
          terms: [
              { type: 'h3', content: 'Introduction to Basic Terms' },
              { type: 'ul', items: [
                  "<strong>Al-Hadith:</strong> Everything attributed to the Prophet (ﷺ), including his sayings, actions, approvals, or characteristics.",
                  "<strong>Al-Khabar (Report):</strong> According to most scholars, it has the same meaning as Hadith. Some say it is more general and includes reports about others besides the Prophet (ﷺ).",
                  "<strong>Al-Athar (Trace):</strong> Often used for the sayings of the Companions (Sahabah) and the Successors (Tabi'in).",
                  "<strong>Al-Isnad (or Al-Sanad):</strong> The chain of narrators.",
                  "<strong>Al-Muhaddith (The Hadith Scholar):</strong> A scholar who specializes in the science of hadith, knowledgeable in the sanad, matn, and the conditions of the narrators.",
                  "<strong>Al-Rawi (The Narrator):</strong> A transmitter of a hadith, any person in the sanad.",
                  "<strong>Al-Sahabi (The Companion):</strong> A person who met the Prophet (ﷺ) while believing in him and died as a Muslim.",
                  "<strong>Al-Tabi'i (The Successor):</strong> A person who met a Companion and died as a Muslim."
              ]}
          ]
      }
    },
    {
      title: 'Topic 4: The Preservation and Compilation of Hadith',
      icon: { name: 'CheckCircleIcon' },
      colorClasses: { accent: 'border-t-green-500', bg: 'bg-green-50 dark:bg-green-900 dark:bg-opacity-20', text: 'text-green-600 dark:text-green-400', iconBg: 'bg-green-100 dark:bg-green-900 dark:bg-opacity-50' },
      content: {
          stages: [
              { type: 'h3', content: 'Stages of Preserving the Sunnah' },
              { type: 'p', content: "The Sunnah of the Prophet (ﷺ) went through several precise and scholarly stages to reach us:" },
              { type: 'ul', items: [
                  "<strong>First Stage (Era of the Prophet ﷺ):</strong> The Companions eagerly listened to the hadiths, memorized them, and narrated them to each other. Some of them received permission to write them down, like Abdullah ibn 'Amr ibn al-'As.",
                  "<strong>Second Stage (Era of Companions and Successors):</strong> After the Prophet's (ﷺ) death, the Companions spread to different cities. The fear of the Sunnah being lost and the emergence of fabricated hadiths made them extremely cautious in accepting hadiths and inquiring about the sanad.",
                  "<strong>Third Stage (2nd and 3rd Centuries AH - The Golden Age):</strong> Upon the order of Caliph Umar ibn Abd al-Aziz, the official process of collecting and writing down hadiths began. It was during this era that the major hadith books were compiled, and the science of hadith reached its peak."
              ]}
          ]
      }
    },
    {
      title: 'Topic 5: Introduction to the Major Hadith Collections',
      icon: { name: 'LibraryIcon' },
      colorClasses: { accent: 'border-t-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20', text: 'text-yellow-600 dark:text-yellow-400', iconBg: 'bg-yellow-100 dark:bg-yellow-900 dark:bg-opacity-50' },
      content: {
          kutub: [
              { type: 'h3', content: 'The Most Important Sources of Hadith' },
              { type: 'p', content: "The books considered primary sources in the science of hadith are the 'Kutub al-Sittah' (The Six Books) and a few others:" },
              { type: 'ul', items: [
                  "<strong>Sahih al-Bukhari:</strong> Considered the most authentic book after the Holy Quran. Imam al-Bukhari set very strict conditions for accepting hadiths.",
                  "<strong>Sahih Muslim:</strong> Ranks second after al-Bukhari. Imam Muslim organized his book more systematically.",
                  "<strong>Sunan Abi Dawud:</strong> Focuses on hadiths that form the basis for legal rulings (Ahadith al-Ahkam).",
                  "<strong>Jami' al-Tirmidhi:</strong> Known for specifying the grade of each hadith (Sahih, Hasan, Da'if) and mentioning the opinions of scholars.",
                  "<strong>Sunan al-Nasa'i:</strong> Known for his strict criteria in accepting narrators, thus it contains the fewest weak hadiths after the two Sahihs.",
                  "<strong>Sunan Ibn Majah:</strong> Ranks sixth and contains some very weak hadiths compared to the others.",
                  "<strong>Muwatta Imam Malik:</strong> One of the earliest books of hadith and fiqh."
              ]}
          ]
      }
    }
  ],
  ar: [
    {
      title: 'الموضوع الأول: مقدمة في السنة وأهميتها',
      icon: { name: 'InfoIcon' },
      colorClasses: { accent: 'border-t-blue-500', bg: 'bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20', text: 'text-blue-600 dark:text-blue-400', iconBg: 'bg-blue-100 dark:bg-blue-900 dark:bg-opacity-50' },
      content: {
        intro: [
          { type: 'h3', content: 'تعريف السنة وأنواعها' },
          { type: 'p', content: "سنة النبي (ﷺ) لغةً تعني 'الطريقة والمنهج'، وفي اصطلاح الشرع هي المصدر الثاني للتشريع الإسلامي. وتشمل كل ما نُقل عن النبي (ﷺ)، ويمكن تقسيمها إلى أربعة أقسام رئيسية:" },
          { type: 'ul', items: [
              "<strong>السنة القولية:</strong> وهي أقوال النبي (ﷺ) التي قالها لغرض التشريع والإرشاد، مثل حديث «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ».",
              "<strong>السنة الفعلية:</strong> وهي الأفعال التي قام بها النبي (ﷺ)، مثل كيفية الصلاة والحج والوضوء.",
              "<strong>السنة التقريرية:</strong> وهي سكوت النبي (ﷺ) أو موافقته على قول أو فعل صحابي تم في حضرته.",
              "<strong>السنة الوصفية:</strong> وهي الصفات الجسدية (الخَلقية) والأخلاقية (الخُلقية) الرفيعة للنبي (ﷺ)."
          ]}
        ],
        importance: [
          { type: 'h3', content: 'مكانة وأهمية السنة في الشريعة' },
          { type: 'p', content: 'فهم الدين مستحيل بدون فهم السنة. للسنة أدوار هامة متعددة:' },
          { type: 'ul', items: [
              "<strong>مبينة للقرآن:</strong> كثير من آيات القرآن جاءت مجملة، فتأتي السنة لتوضح تفاصيلها. على سبيل المثال، يأمر القرآن بالصلاة، ولكن السنة تعلمنا كيفية الصلاة وعدد الركعات.",
              "<strong>مؤكدة للقرآن:</strong> هناك بعض الأحكام التي وردت في القرآن والسنة معًا، وهنا تؤكد السنة على أهميتها.",
              "<strong>مؤسسة للأحكام:</strong> هناك بعض الأحكام الشرعية التي وردت في السنة فقط ولم تذكر في القرآن، مثل تحريم أكل لحم الحمار ولبس الحرير للرجال.",
              "<strong>دليل السنة من القرآن:</strong> يأمرنا الله تعالى في آيات كثيرة باتباع النبي (ﷺ):",
          ]},
          { type: 'quote', content: '"وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانتَهُوا"' },
          { type: 'quote', content: '"مَّن يُطِعِ الرَّسُولَ فَقَدْ أَطَاعَ اللَّهَ"' }
        ]
      }
    },
    {
      title: 'الموضوع الثاني: بنية الحديث (السند والمتن)',
      icon: { name: 'BookOpenIcon' },
      colorClasses: { accent: 'border-t-teal-500', bg: 'bg-teal-50 dark:bg-teal-900 dark:bg-opacity-20', text: 'text-teal-600 dark:text-teal-400', iconBg: 'bg-teal-100 dark:bg-teal-900 dark:bg-opacity-50' },
      content: {
          definition: [
              { type: 'h3', content: 'تعريف السند والمتن' },
              { type: 'p', content: 'يتكون كل حديث من جزأين رئيسيين:' },
              { type: 'ul', items: [
                  "<strong>السند:</strong> هو سلسلة الرجال (الرواة) الذين نقلوا الحديث واحداً عن الآخر حتى يصل إلى النبي (ﷺ). دراسة السند علم قائم بذاته يسمى 'علم الرجال'، وهو متخصص في معرفة أحوال الرواة من حيث الثقة والضبط والأخلاق.",
                  "<strong>المتن:</strong> هو نص الحديث نفسه، أي القول أو الفعل المنسوب إلى النبي (ﷺ) الذي يأتي بعد نهاية سلسلة السند."
              ]}
          ],
          example: [
              { type: 'h3', content: 'مثال توضيحي' },
              { type: 'p', content: 'لفهم أفضل، دعونا نلقي نظرة على أشهر حديث:' },
              { type: 'component', componentName: 'AnimatedHadithExample' }
          ]
      }
    },
    {
      title: 'الموضوع الثالث: المصطلحات الرئيسية في علم الحديث',
      icon: { name: 'UsersIcon' },
      colorClasses: { accent: 'border-t-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900 dark:bg-opacity-20', text: 'text-indigo-600 dark:text-indigo-400', iconBg: 'bg-indigo-100 dark:bg-indigo-900 dark:bg-opacity-50' },
      content: {
          terms: [
              { type: 'h3', content: 'مقدمة في المصطلحات الأساسية' },
              { type: 'ul', items: [
                  "<strong>الحديث:</strong> كل ما أضيف إلى النبي (ﷺ) من قول أو فعل أو تقرير أو صفة.",
                  "<strong>الخبر:</strong> عند جمهور العلماء له نفس معنى الحديث. بعضهم يرى أنه أعم ويشمل سيرة غير النبي (ﷺ).",
                  "<strong>الأثر:</strong> غالباً ما يستخدم لأقوال الصحابة والتابعين.",
                  "<strong>الإسناد (أو السند):</strong> سلسلة الرواة.",
                  "<strong>المُحدِّث:</strong> العالم المتخصص في علم الحديث، الخبير بالسند والمتن وأحوال الرواة.",
                  "<strong>الراوي:</strong> ناقل الحديث، أي شخص في سلسلة السند.",
                  "<strong>الصحابي:</strong> من لقي النبي (ﷺ) مؤمناً به ومات على الإسلام.",
                  "<strong>التابعي:</strong> من لقي صحابياً ومات على الإسلام."
              ]}
          ]
      }
    },
    {
      title: 'الموضوع الرابع: كيفية حفظ وتدوين الحديث',
      icon: { name: 'CheckCircleIcon' },
      colorClasses: { accent: 'border-t-green-500', bg: 'bg-green-50 dark:bg-green-900 dark:bg-opacity-20', text: 'text-green-600 dark:text-green-400', iconBg: 'bg-green-100 dark:bg-green-900 dark:bg-opacity-50' },
      content: {
          stages: [
              { type: 'h3', content: 'مراحل حفظ السنة' },
              { type: 'p', content: "مرت سنة النبي (ﷺ) بعدة مراحل دقيقة وعلمية حتى وصلت إلينا:" },
              { type: 'ul', items: [
                  "<strong>المرحلة الأولى (عصر النبي ﷺ):</strong> كان الصحابة يستمعون للأحاديث بشغف ويحفظونها ويروونها لبعضهم البعض. بعضهم أُذن له بالكتابة، مثل عبد الله بن عمرو بن العاص.",
                  "<strong>المرحلة الثانية (عصر الصحابة والتابعين):</strong> بعد وفاة النبي (ﷺ)، انتشر الصحابة في مختلف الأمصار. الخوف من ضياع السنة وظهور الكذب على النبي (ﷺ) جعلهم شديدي الحرص في قبول الأحاديث والسؤال عن السند.",
                  "<strong>المرحلة الثالثة (القرنان الثاني والثالث الهجري - العصر الذهبي):</strong> بأمر من الخليفة عمر بن عبد العزيز، بدأت عملية التدوين الرسمي للحديث. في هذا العصر، دُوِّنت كتب الحديث الكبرى وبلغ علم الحديث ذروته."
              ]}
          ]
      }
    },
    {
      title: 'الموضوع الخامس: التعريف بكتب الحديث الرئيسية',
      icon: { name: 'LibraryIcon' },
      colorClasses: { accent: 'border-t-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20', text: 'text-yellow-600 dark:text-yellow-400', iconBg: 'bg-yellow-100 dark:bg-yellow-900 dark:bg-opacity-50' },
      content: {
          kutub: [
              { type: 'h3', content: 'أهم مصادر الحديث' },
              { type: 'p', content: "الكتب التي تعتبر المصادر الرئيسية في علم الحديث هي 'الكتب الستة' وبعض الكتب الأخرى:" },
              { type: 'ul', items: [
                  "<strong>صحيح البخاري:</strong> يعتبر أصح كتاب بعد القرآن الكريم. وضع الإمام البخاري شروطاً صارمة جداً لقبول الأحاديث.",
                  "<strong>صحيح مسلم:</strong> في المرتبة الثانية بعد البخاري. نظم الإمام مسلم كتابه بشكل أكثر منهجية.",
                  "<strong>سنن أبي داود:</strong> اهتم بالأحاديث التي أصبحت أصلاً للأحكام الشرعية (أحاديث الأحكام).",
                  "<strong>جامع الترمذي:</strong> يُعرف بأنه يذكر درجة الحديث (صحيح، حسن، ضعيف) بعد كل حديث، ويذكر آراء العلماء.",
                  "<strong>سنن النسائي:</strong> يُعرف بشروطه الصارمة في قبول الرواة، ولذلك يحتوي على أقل عدد من الأحاديث الضعيفة بعد الصحيحين.",
                  "<strong>سنن ابن ماجه:</strong> في المرتبة السادسة ويحتوي على بعض الأحاديث شديدة الضعف مقارنة بالبقية.",
                  "<strong>موطأ الإمام مالك:</strong> من أقدم كتب الحديث والفقه."
              ]}
          ]
      }
    }
  ]
};