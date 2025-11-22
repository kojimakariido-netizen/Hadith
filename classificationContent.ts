// This structure keeps large content blocks separate for maintainability.

const purple = { border: "border-purple-500", bg: "bg-purple-50 dark:bg-purple-900 dark:bg-opacity-20", text: "text-purple-600 dark:text-purple-400" };
const green = { border: "border-green-500", bg: "bg-green-50 dark:bg-green-900 dark:bg-opacity-20", text: "text-green-600 dark:text-green-400" };
const blue = { border: "border-blue-500", bg: "bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20", text: "text-blue-600 dark:text-blue-400" };
const red = { border: "border-red-500", bg: "bg-red-50 dark:bg-red-900 dark:bg-opacity-20", text: "text-red-600 dark:text-red-400" };
const orange = { border: "border-orange-500", bg: "bg-orange-50 dark:bg-orange-900 dark:bg-opacity-20", text: "text-orange-600 dark:text-orange-400" };
const yellow = { border: "border-yellow-500", bg: "bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20", text: "text-yellow-600 dark:text-yellow-400" };


export const classificationContent = {
  ku: {
    bySource: {
      title: "یەکەم: پۆلێنکردن بەپێی سەرچاوەی گێڕانەوەکە (منتهى السند)",
      types: [
        {
            id: 'qudsi', title: "حەدیسی قودسی (الحديث القدسي)",
            definition: "ئەو فەرموودەیەیە کە پێغەمبەر (ﷺ) لە خوای گەورەوە دەیگێڕێتەوە، بەڵام قورئان نییە.",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "لەم جۆرەدا، مانا و واتاکەی لەلایەن خواوەیە، بەڵام دەربڕین و وشەکانی لەلایەن پێغەمبەرەوەیە (ﷺ). جیاوازە لە قورئان کە وشە و مانا هەردووکی لەلایەن خواوەیە. زۆربەی کات باسی گەورەیی خوا، ڕەحمەت، و هاندان بۆ کردەوەی چاک دەکات.",
                example: { text: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ، أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ: «قَالَ اللَّهُ: أَنَا عِنْدَ ظَنِّ عَبْدِي بِي...»", sanad: "رواه البخاري ومسلم" },
                ruling: "پلەی صەحیح و زەعیفی هەیە وەک حەدیسەکانی تر، بەپێی سەنەدەکەی."
            }
        },
        {
            id: 'marfu', title: "حەدیسی مەرفوع (الحديث المرفوع)",
            definition: "ئەو فەرموودەیەیە کە ڕاستەوخۆ دەدرێتە پاڵ پێغەمبەر (ﷺ).",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "ئەمە باوترین جۆری حەدیسە کە وتە، کردار، دانپێدانان، یان سیفەتێکی پێغەمبەر (ﷺ) دەگێڕێتەوە. گرنگ نییە سەنەدەکە پچڕاوە یان پێکەوەبەستراوە.",
                example: { text: "پێغەمبەر (ﷺ) فەرمووی: «ئاین ئامۆژگارییە»." },
                ruling: "دەکرێت صەحیح، حەسەن، یان زەعیف بێت، بەپێی سەنەدەکەی."
            }
        },
        {
            id: 'mawquf', title: "حەدیسی مەوقوف (الحديث الموقوف)",
            definition: "ئەو وتە و کردارانەیە کە دەدرێنە پاڵ هاوەڵان (الصحابة).",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "ئەم جۆرە وتەی خودی پێغەمبەر (ﷺ) نییە، بەڵکو وتەی یەکێک لە هاوەڵانە. هەندێک جار حوکمی مەرفوعی هەیە ئەگەر بابەتەکە پەیوەندی بە شتە غەیبییەکانەوە هەبێت کە بە بۆچوون ناوترێت.",
                example: { text: "عەلی کوڕی ئەبی تالیب (خوای لێ ڕازی بێت) فەرمووی: «قسە لەگەڵ خەڵک بکەن بەپێی تێگەیشتنیان، ئایا دەتانەوێت خوا و پێغەمبەرەکەی بەدرۆ بخرێنەوە؟»", sanad: "رواه البخاري" },
                ruling: "بە حەدیسی پێغەمبەر دانانرێت، مەگەر بەڵگەی تر هەبێت."
            }
        },
        {
            id: 'maqtu', title: "حەدیسی مەقطوع (الحديث المقطوع)",
            definition: "ئەو وتە و کردارانەیە کە دەدرێنە پاڵ شوێنکەوتووان (التابعين).",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "ئەم جۆرە لە پلەی مەوقوف نزمترە، چونکە وتەی تابعینە نەک هاوەڵان. بە هیچ شێوەیەک بە بەڵگەی شەرعی دانانرێت مەگەر زانایان کۆدەنگییان لەسەری هەبێت.",
                example: { text: "حەسەنی بەصری فەرمووی: «داهێنەر لە دیندا نوێژ و ڕۆژووی لێ وەرناگیرێت...»" },
                ruling: "بەڵگە نییە لە حوکمە شەرعییەکاندا."
            }
        }
      ]
    },
    maqbul: {
        title: "دووەم: حەدیسی وەرگیراو (المقبول)",
        types: [
            {
                id: 'sahih', title: "صەحیح (الصحيح)",
                definition: "ئەو حەدیسەیە کە بەرزترین پلەی ڕاستی هەیە.",
                icon: { name: 'CheckCircleIcon', className: "w-8 h-8 text-green-600 dark:text-green-400" }, colorClasses: green,
                details: {
                    explanation: "حەدیسی صەحیح ئەو حەدیسەیە کە هەموو مەرجەکانی وەرگرتنی تێدایە.",
                    conditions: [
                        "سەنەدەکەی پێکەوە بەستراو بێت (اتصال السند).",
                        "هەموو گێڕەرەوەکانی عادل بن (عدالة الرواة)، واتە موسڵمان، باڵغ، عاقڵ، و دووربن لە فسق.",
                        "هەموو گێڕەرەوەکانی یادگەیان بەهێز بێت (تمام الضبط).",
                        "هیچ لادانێکی تێدا نەبێت (عدم الشذوذ)، واتە پێچەوانەی گێڕانەوەی کەسێکی متمانەپێکراوتر نەبێت.",
                        "هیچ هۆکارێکی شاراوەی تێدا نەبێت کە زیان بە ڕاستییەکەی بگەیەنێت (عدم العلة)."
                    ],
                    example: { text: "«إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ...»" },
                    ruling: "بەڵگەیەکی شەرعی بەهێزە و کاری پێدەکرێت."
                }
            },
            {
                id: 'hasan', title: "حەسەن (الحسن)",
                definition: "ئەو حەدیسەیە کە لە پلەی صەحیح نزمترە بەڵام هێشتا وەرگیراوە.",
                icon: { name: 'CheckCircleIcon', className: "w-8 h-8 text-blue-600 dark:text-blue-400" }, colorClasses: blue,
                details: {
                    explanation: "حەدیسی حەسەن هەموو مەرجەکانی صەحیحی تێدایە، تەنها یەک خاڵ نەبێت.",
                    conditions: [
                        "یادگەی یەکێک لە گێڕەرەوەکانی کەمێک لاوازترە لە گێڕەرەوەکانی حەدیسی صەحیح (خفة الضبط)، بەڵام هێشتا متمانەپێکراوە."
                    ],
                    example: { text: "«لَوْلَا أَنْ أَشُقَّ عَلَى أُمَّتِي لَأَمَرْتُهُمْ بِالسِّوَاكِ عِنْدَ كُلِّ صَلَاةٍ»" },
                    ruling: "بەڵگەیەکی شەرعییە و کاری پێدەکرێت، بەڵام لە بەهێزیدا لەدوای صەحیح دێت."
                }
            }
        ]
    },
    mardud: {
        title: "سێیەم: حەدیسی ڕەتکراوە (المردود)",
        sections: [
            {
                cause: "هۆکار: پچڕان لە سەنەددا (سقط في الإسناد)",
                types: [
                    {
                        id: 'muallaq', title: "المعلق",
                        definition: "ئەو حەدیسەیە کە یەکێک یان زیاتر لە گێڕەرەوەکانی لە سەرەتای سەنەدەوە لابراون.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "بۆ نموونە، ئیمامی بوخاری هەندێک جار دەڵێت: «پێغەمبەر (ﷺ) فەرمووی...» بەبێ ئەوەی سەنەدەکەی خۆی تا پێغەمبەر باس بکات. ئەم جۆرە لە صەحیحی بوخاریدا حوکمی تایبەتی هەیە.",
                            ruling: "زەعیفە، چونکە باری ئەو گێڕەرەوەیەی لابراوە نازانرێت."
                        }
                    },
                    {
                        id: 'mursal', title: "المرسل",
                        definition: "ئەو حەدیسەیە کە تابعینێک ڕاستەوخۆ لە پێغەمبەرەوە (ﷺ) دەیگێڕێتەوە بەبێ باسکردنی ناوی هاوەڵەکە.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "بۆ نموونە، سەعیدی کوڕی موسەییب (کە تابعییە) دەڵێت: «پێغەمبەر (ﷺ) فەرمووی...». لێرەدا ناوی ئەو هاوەڵەی کە لێی بیستووە، نەهاتووە.",
                            ruling: "لە بنەڕەتدا زەعیفە، بەڵام هەندێک لە زانایان بە مەرج وەریدەگرن."
                        }
                    },
                    {
                        id: 'mudal', title: "المعضل",
                        definition: "ئەو حەدیسەیە کە دوو گێڕەرەوە یان زیاتر بەدوای یەکدا لە سەنەدەکەیدا لابراون.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "ئەمە جۆرێکی تری پچڕانە بەڵام لە مەرسەل خراپترە چونکە زیاتر لە کەسێک لابراوە.",
                            ruling: "زەعیفە."
                        }
                    },
                    {
                        id: 'munqati', title: "المنقطع",
                        definition: "ئەو حەدیسەیە کە پچڕانێک لە هەر شوێنێکی سەنەدەکەیدا هەبێت.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "ئەم ناوە گشتییە و هەموو جۆرەکانی پچڕان دەگرێتەوە جگە لە مەرسەل و موعەلەق.",
                            ruling: "زەعیفە."
                        }
                    }
                ]
            },
            {
                cause: "هۆکار: تانەدان لە گێڕەرەوە (طعن في الراوي)",
                types: [
                    {
                        id: 'mawdu', title: "الموضوع",
                        definition: "حەدیسی هەڵبەستراو و درۆ. خراپترین جۆری حەدیسی زەعیفە.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-yellow-600 dark:text-yellow-400" }, colorClasses: yellow,
                        details: {
                            explanation: "ئەمە قسەیەکە کە کەسێک خۆی دروستی کردووە و داویەتییە پاڵ پێغەمبەر (ﷺ).",
                            ruling: "درۆیە، گێڕانەوەی حەرامە مەگەر بۆ ئاگادارکردنەوەی خەڵک."
                        }
                    },
                     {
                        id: 'matruk', title: "المتروك",
                        definition: "ئەو حەدیسەیە کە لە سەنەدەکەیدا گێڕەرەوەیەک هەبێت کە تۆمەتبارە بە درۆکردن.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "پلەکەی لە دوای مەوزوعەوە دێت. گێڕەرەوەکە بە ڕاشکاوی درۆی نەکردووە بەڵام لە ژیانی ئاساییدا بە درۆ ناسراوە.",
                            ruling: "زۆر زەعیفە (ضعيف جداً)."
                        }
                    },
                    {
                        id: 'munkar', title: "المنكر",
                        definition: "ئەو حەدیسەیە کە گێڕەرەوەیەکی لاواز گێڕاویەتییەوە و پێچەوانەی گێڕانەوەی کەسێکی متمانەپێکراوە.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "لێرەدا دوو کێشە هەیە: هم گێڕەرەوەکە لاوازە و هم گێڕانەوەکەی پێچەوانەی کەسانی بەهێزترە.",
                            ruling: "زۆر زەعیفە."
                        }
                    },
                    {
                        id: 'shadh', title: "الشاذ",
                        definition: "ئەو حەدیسەیە کە گێڕەرەوەیەکی متمانەپێکراو گێڕاویەتییەوە بەڵام پێچەوانەی گێڕانەوەی کەسانێکی متمانەپێکراوترە لە خۆی.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "جیاوازی لەگەڵ مونکەر ئەوەیە کە لێرەدا گێڕەرەوەکە خۆی متمانەپێکراوە، بەڵام هەڵەی کردووە.",
                            ruling: "ڕەتدەکرێتەوە و کاری پێناکرێت."
                        }
                    },
                    {
                        id: 'muallal', title: "المعلل",
                        definition: "ئەو حەدیسەیە کە لە ڕواڵەتدا صەحیحە، بەڵام دوای لێکۆڵینەوەی ورد، هۆکارێکی شاراوە (علة)ی تێدا دەدۆزرێتەوە کە زیان بە ڕاستییەکەی دەگەیەنێت.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "ناسینی ئەم جۆرە پێویستی بە شارەزایی زۆر وردی زانایانی گەورەی حەدیس هەیە. بۆ نموونە، لەوانەیە حەدیسێک بە مەرفوعی گێڕدرابێتەوە، بەڵام لە ڕاستیدا مەوقوف بێت.",
                            ruling: "زەعیفە."
                        }
                    }
                ]
            }
        ]
    }
  },
  en: {
    bySource: {
      title: "First: Classification by the Source of the Narration (Muntahā al-Sanad)",
      types: [
        {
            id: 'qudsi', title: "Hadith Qudsi (Sacred Hadith)",
            definition: "A hadith that the Prophet (ﷺ) narrates from Allah the Almighty, but it is not part of the Quran.",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "In this type, the meaning is from Allah, but the wording is from the Prophet (ﷺ). It differs from the Quran, where both wording and meaning are from Allah. It often discusses the greatness of Allah, His mercy, and encouragement for good deeds.",
                example: { text: "On the authority of Abu Hurairah (may Allah be pleased with him), that the Messenger of Allah (ﷺ) said: 'Allah said: I am as My servant thinks I am...'", sanad: "Narrated by al-Bukhari and Muslim" },
                ruling: "It can be Sahih (authentic) or Da'if (weak) like other hadiths, depending on its chain of narration."
            }
        },
        {
            id: 'marfu', title: "Hadith Marfu' (Raised Hadith)",
            definition: "A narration that is directly attributed to the Prophet (ﷺ).",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "This is the most common type of hadith, narrating a saying, action, approval, or attribute of the Prophet (ﷺ). It does not matter if the chain is connected or broken.",
                example: { text: "The Prophet (ﷺ) said: 'Religion is advice.'" },
                ruling: "It can be Sahih, Hasan, or Da'if, depending on its chain of narration."
            }
        },
        {
            id: 'mawquf', title: "Hadith Mawquf (Stopped Hadith)",
            definition: "A narration attributed to a Companion (Sahabi).",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "This type is not a saying of the Prophet (ﷺ) himself, but of one of his Companions. Sometimes it takes the ruling of a Marfu' hadith if the subject matter deals with unseen matters that cannot be known through opinion.",
                example: { text: "Ali ibn Abi Talib (may Allah be pleased with him) said: 'Speak to people according to their level of understanding. Do you wish that Allah and His Messenger be disbelieved?'", sanad: "Narrated by al-Bukhari" },
                ruling: "It is not considered a prophetic hadith unless other evidence supports it."
            }
        },
        {
            id: 'maqtu', title: "Hadith Maqtu' (Severed Hadith)",
            definition: "A narration attributed to a Successor (Tabi'i).",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "This type is of a lower rank than Mawquf, as it is the saying of a Successor, not a Companion. It is not considered a source of Islamic law unless there is a scholarly consensus on it.",
                example: { text: "Al-Hasan al-Basri said: 'The innovator in religion, his prayer and fasting are not accepted...'" },
                ruling: "It is not evidence in Islamic rulings."
            }
        }
      ]
    },
    maqbul: {
        title: "Second: Accepted Hadith (al-Maqbūl)",
        types: [
            {
                id: 'sahih', title: "Sahih (Authentic)",
                definition: "A hadith that has the highest grade of authenticity.",
                icon: { name: 'CheckCircleIcon', className: "w-8 h-8 text-green-600 dark:text-green-400" }, colorClasses: green,
                details: {
                    explanation: "A Sahih hadith is one that meets all the conditions of acceptance.",
                    conditions: [
                        "Its chain of narrators is connected (Ittisal al-Sanad).",
                        "All its narrators are of upright character ('Adalah al-Ruwah), meaning they are Muslim, mature, sane, and free from major sins.",
                        "All its narrators have excellent memory (Tamam al-Dabt).",
                        "It is free from any anomaly (Adam al-Shudhudh), meaning it does not contradict a more reliable narration.",
                        "It is free from any hidden defect (Adam al-'Illah) that would undermine its authenticity."
                    ],
                    example: { text: "'Verily, actions are but by intentions...'" },
                    ruling: "It is a strong legal proof and must be acted upon."
                }
            },
            {
                id: 'hasan', title: "Hasan (Good)",
                definition: "A hadith that is lower in rank than Sahih but is still accepted.",
                icon: { name: 'CheckCircleIcon', className: "w-8 h-8 text-blue-600 dark:text-blue-400" }, colorClasses: blue,
                details: {
                    explanation: "A Hasan hadith meets all the conditions of a Sahih hadith, except for one point.",
                    conditions: [
                        "The memory of one of its narrators is slightly less perfect than that of the narrators of a Sahih hadith (Khiffat al-Dabt), but is still reliable."
                    ],
                    example: { text: "'Were it not that I would impose a hardship on my Ummah, I would have ordered them to use the Siwak for every prayer.'" },
                    ruling: "It is a legal proof and is acted upon, but it is of a lesser strength than Sahih."
                }
            }
        ]
    },
    mardud: {
        title: "Third: Rejected Hadith (al-Mardūd)",
        sections: [
            {
                cause: "Reason: A gap in the chain of narration (Saqt fi al-Isnad)",
                types: [
                    {
                        id: 'muallaq', title: "Mu'allaq (Suspended)",
                        definition: "A hadith where one or more narrators are omitted from the beginning of the chain.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "For example, Imam al-Bukhari sometimes says: 'The Prophet (ﷺ) said...' without mentioning his own chain up to the Prophet. This type has a special ruling in Sahih al-Bukhari.",
                            ruling: "It is weak because the condition of the omitted narrator is unknown."
                        }
                    },
                    {
                        id: 'mursal', title: "Mursal (Hurried)",
                        definition: "A hadith that a Successor (Tabi'i) narrates directly from the Prophet (ﷺ) without mentioning the Companion's name.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "For example, Sa'id ibn al-Musayyib (who is a Tabi'i) says: 'The Prophet (ﷺ) said...'. Here, the name of the Companion from whom he heard it is missing.",
                            ruling: "It is weak in principle, but some scholars accept it under certain conditions."
                        }
                    },
                    {
                        id: 'mudal', title: "Mu'dal (Problematic)",
                        definition: "A hadith where two or more consecutive narrators are omitted from the chain.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "This is another type of discontinuity but is worse than Mursal because more than one person is omitted.",
                            ruling: "Weak."
                        }
                    },
                    {
                        id: 'munqati', title: "Munqati' (Broken)",
                        definition: "A hadith with a broken chain of narration at any point.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "This is a general term that covers all types of breaks in the chain except Mursal and Mu'allaq.",
                            ruling: "Weak."
                        }
                    }
                ]
            },
            {
                cause: "Reason: A flaw in a narrator (Ta'n fi al-Rawi)",
                types: [
                    {
                        id: 'mawdu', title: "Mawdu' (Fabricated)",
                        definition: "A fabricated and false hadith. It is the worst type of weak hadith.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-yellow-600 dark:text-yellow-400" }, colorClasses: yellow,
                        details: {
                            explanation: "This is a statement that someone invented and falsely attributed to the Prophet (ﷺ).",
                            ruling: "It is a lie. It is forbidden to narrate it except to warn people against it."
                        }
                    },
                     {
                        id: 'matruk', title: "Matruk (Abandoned)",
                        definition: "A hadith in whose chain there is a narrator accused of lying.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "Its rank is after Mawdu'. The narrator has not been proven to lie in hadith but is known for lying in his daily life.",
                            ruling: "Very weak (Da'if Jiddan)."
                        }
                    },
                    {
                        id: 'munkar', title: "Munkar (Denounced)",
                        definition: "A hadith narrated by a weak narrator that contradicts a narration from a reliable narrator.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "There are two problems here: the narrator is weak, and his narration contradicts that of stronger narrators.",
                            ruling: "Very weak."
                        }
                    },
                    {
                        id: 'shadh', title: "Shadh (Anomalous)",
                        definition: "A hadith narrated by a reliable narrator that contradicts the narration of more reliable narrators.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "The difference with Munkar is that here the narrator himself is reliable but has made a mistake.",
                            ruling: "It is rejected and not acted upon."
                        }
                    },
                    {
                        id: 'muallal', title: "Mu'allal (Defective)",
                        definition: "A hadith that appears to be authentic on the surface, but after careful investigation, a hidden defect ('illah) is found that undermines its authenticity.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "Identifying this type requires the deep expertise of great hadith scholars. For example, a hadith might be narrated as Marfu', but is in reality Mawquf.",
                            ruling: "Weak."
                        }
                    }
                ]
            }
        ]
    }
  },
  ar: {
    bySource: {
      title: "أولاً: التصنيف بحسب منتهى السند",
      types: [
        {
            id: 'qudsi', title: "الحديث القدسي",
            definition: "هو الحديث الذي يرويه النبي (ﷺ) عن ربه عز وجل، ولكنه ليس قرآناً.",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "في هذا النوع، المعنى من الله واللفظ من النبي (ﷺ). يختلف عن القرآن الذي لفظه ومعناه من الله. غالبًا ما يتناول عظمة الله، رحمته، والحث على الأعمال الصالحة.",
                example: { text: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ، أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ: «قَالَ اللَّهُ: أَنَا عِنْدَ ظَنِّ عَبْدِي بِي...»", sanad: "رواه البخاري ومسلم" },
                ruling: "له مراتب الصحة والضعف كغيره من الأحاديث، وذلك بحسب سنده."
            }
        },
        {
            id: 'marfu', title: "الحديث المرفوع",
            definition: "هو ما أضيف إلى النبي (ﷺ) من قول أو فعل أو تقرير أو صفة.",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "هذا هو أشهر أنواع الحديث، حيث يروي قولًا أو فعلًا أو تقريرًا أو صفة للنبي (ﷺ). لا يهم إذا كان السند متصلاً أو منقطعاً.",
                example: { text: "قال رسول الله (ﷺ): «الدين النصيحة»." },
                ruling: "قد يكون صحيحاً، أو حسناً، أو ضعيفاً، بحسب حالة سنده."
            }
        },
        {
            id: 'mawquf', title: "الحديث الموقوف",
            definition: "هو ما أضيف إلى الصحابة رضوان الله عليهم.",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "هذا النوع ليس من قول النبي (ﷺ) نفسه، بل من قول أحد الصحابة. أحيانًا يأخذ حكم المرفوع إذا كان موضوعه من الأمور الغيبية التي لا مجال للرأي فيها.",
                example: { text: "قال علي بن أبي طالب رضي الله عنه: «حدثوا الناس بما يعرفون، أتريدون أن يكذب الله ورسوله؟»", sanad: "رواه البخاري" },
                ruling: "لا يعتبر حديثًا نبويًا إلا إذا قامت قرينة على رفعه."
            }
        },
        {
            id: 'maqtu', title: "الحديث المقطوع",
            definition: "هو ما أضيف إلى التابعين فمن دونهم.",
            icon: { name: 'LayersIcon', className: "w-8 h-8 text-purple-600 dark:text-purple-400" }, colorClasses: purple,
            details: {
                explanation: "هذا النوع أدنى مرتبة من الموقوف، لأنه قول تابعي وليس صحابي. لا يعتبر حجة شرعية على الإطلاق إلا إذا أجمع عليه العلماء.",
                example: { text: "قال الحسن البصري: «المبتدع لا يقبل الله له صلاة ولا صياماً...»" },
                ruling: "ليس بحجة في الأحكام الشرعية."
            }
        }
      ]
    },
    maqbul: {
        title: "ثانياً: الحديث المقبول",
        types: [
            {
                id: 'sahih', title: "الصحيح",
                definition: "هو الحديث الذي يتمتع بأعلى درجات الصحة.",
                icon: { name: 'CheckCircleIcon', className: "w-8 h-8 text-green-600 dark:text-green-400" }, colorClasses: green,
                details: {
                    explanation: "الحديث الصحيح هو ما استوفى جميع شروط القبول.",
                    conditions: [
                        "اتصال السند: كل راوٍ قد أخذ الحديث مباشرة عمن فوقه.",
                        "عدالة الرواة: جميع رواته مسلمون، بالغون، عقلاء، سالمون من الفسق وخوارم المروءة.",
                        "تمام الضبط: جميع رواته تامو الحفظ والضبط.",
                        "عدم الشذوذ: ألا يخالف الراوي الثقة من هو أوثق منه.",
                        "عدم العلة: ألا يكون فيه سبب خفي غامض يقدح في صحته."
                    ],
                    example: { text: "«إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ...»" },
                    ruling: "حجة شرعية قوية ويجب العمل به."
                }
            },
            {
                id: 'hasan', title: "الحسن",
                definition: "هو حديث أقل مرتبة من الصحيح ولكنه لا يزال مقبولاً.",
                icon: { name: 'CheckCircleIcon', className: "w-8 h-8 text-blue-600 dark:text-blue-400" }, colorClasses: blue,
                details: {
                    explanation: "الحديث الحسن استوفى جميع شروط الصحيح، إلا في نقطة واحدة.",
                    conditions: [
                        "ضبط أحد رواته أخف قليلاً من رواة الحديث الصحيح (خفة الضبط)، مع كونه ثقة.",
                    ],
                    example: { text: "«لَوْلَا أَنْ أَشُقَّ عَلَى أُمَّتِي لَأَمَرْتُهُمْ بِالسِّوَاكِ عِنْدَ كُلِّ صَلَاةٍ»" },
                    ruling: "حجة شرعية ويعمل به، ولكنه يأتي بعد الصحيح في القوة."
                }
            }
        ]
    },
    mardud: {
        title: "ثالثاً: الحديث المردود",
        sections: [
            {
                cause: "السبب: سقط في الإسناد",
                types: [
                    {
                        id: 'muallaq', title: "المعلق",
                        definition: "هو الحديث الذي حذف من أول إسناده راوٍ أو أكثر.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "مثال: أن يقول البخاري أحيانًا: «قال النبي (ﷺ)...» دون أن يذكر سنده إلى النبي. هذا النوع في صحيح البخاري له حكم خاص.",
                            ruling: "ضعيف، لجهالة حال الراوي المحذوف."
                        }
                    },
                    {
                        id: 'mursal', title: "المرسل",
                        definition: "هو الحديث الذي يرويه التابعي عن النبي (ﷺ) مباشرة دون ذكر الصحابي.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "مثال: أن يقول سعيد بن المسيب (وهو تابعي): «قال النبي (ﷺ)...». هنا، اسم الصحابي الذي سمع منه الحديث محذوف.",
                            ruling: "ضعيف من حيث المبدأ، لكن بعض العلماء يقبله بشروط."
                        }
                    },
                    {
                        id: 'mudal', title: "المعضل",
                        definition: "هو الحديث الذي سقط من إسناده راويان أو أكثر على التوالي.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "هذا نوع آخر من الانقطاع ولكنه أسوأ من المرسل لأن أكثر من شخص محذوف.",
                            ruling: "ضعيف."
                        }
                    },
                    {
                        id: 'munqati', title: "المنقطع",
                        definition: "هو الحديث الذي يوجد في أي موضع من سنده انقطاع.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-red-600 dark:text-red-400" }, colorClasses: red,
                        details: {
                            explanation: "هذا اسم عام يشمل كل أنواع الانقطاع ما عدا المرسل والمعلق.",
                            ruling: "ضعيف."
                        }
                    }
                ]
            },
            {
                cause: "السبب: طعن في الراوي",
                types: [
                    {
                        id: 'mawdu', title: "الموضوع",
                        definition: "الحديث المكذوب والمختلق. وهو أسوأ أنواع الحديث الضعيف.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-yellow-600 dark:text-yellow-400" }, colorClasses: yellow,
                        details: {
                            explanation: "هو كلام اخترعه شخص ونسبه كذباً إلى النبي (ﷺ).",
                            ruling: "كذب، وتحرم روايته إلا للتحذير منه."
                        }
                    },
                     {
                        id: 'matruk', title: "المتروك",
                        definition: "الحديث الذي في سنده راوٍ متهم بالكذب.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "مرتبته بعد الموضوع. الراوي لم يثبت كذبه في الحديث النبوي ولكنه معروف بالكذب في حياته العادية.",
                            ruling: "ضعيف جداً."
                        }
                    },
                    {
                        id: 'munkar', title: "المنكر",
                        definition: "الحديث الذي يرويه راوٍ ضعيف مخالفاً لرواية الثقة.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "هنا مشكلتان: الراوي ضعيف، وروايته تخالف رواية من هو أقوى منه.",
                            ruling: "ضعيف جداً."
                        }
                    },
                    {
                        id: 'shadh', title: "الشاذ",
                        definition: "الحديث الذي يرويه راوٍ ثقة مخالفاً لرواية من هو أوثق منه.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "الفرق بينه وبين المنكر هو أن الراوي هنا ثقة، ولكنه أخطأ.",
                            ruling: "مردود ولا يعمل به."
                        }
                    },
                    {
                        id: 'muallal', title: "المعلل",
                        definition: "هو حديث ظاهره الصحة، ولكن بعد البحث الدقيق، يُكتشف فيه سبب خفي (علة) يقدح في صحته.",
                        icon: { name: 'XCircleIcon', className: "w-8 h-8 text-orange-600 dark:text-orange-400" }, colorClasses: orange,
                        details: {
                            explanation: "معرفة هذا النوع تتطلب خبرة دقيقة من كبار علماء الحديث. على سبيل المثال، قد يُروى حديث على أنه مرفوع، ولكنه في الحقيقة موقوف.",
                            ruling: "ضعيف."
                        }
                    }
                ]
            }
        ]
    }
  }
};