// Complete 262-question bank (1-50 Adult, 51-100 Everyday Classics, 101-125 Hypotheticals & Chaos, 126-150 Modern Life & Pet Peeves, 151-175 Christmas & Holidays, 176-262 Real Family Feud)
const questionBank = [
{
    "question": "Name a reason someone might secretly check their partner's phone.",
    "category": "Adult",
    "answers": [
      {"text": "Suspect cheating", "points": 45, "synonyms": ["cheating", "affair", "unfaithful", "infidelity", "sneaking around", "lying", "trust issues"]},
      {"text": "Curiosity/Snooping", "points": 20, "synonyms": ["curiosity", "snooping", "nosy", "bored", "just looking", "peeking"]},
      {"text": "Looking for a password", "points": 15, "synonyms": ["password", "login", "passcode", "wifi", "account info", "pin"]},
      {"text": "Checking messages from an ex", "points": 10, "synonyms": ["ex", "old flame", "texts from ex", "dms", "messaging ex"]},
      {"text": "To find a surprise gift", "points": 5, "synonyms": ["gift", "present", "surprise", "birthday", "amazon orders", "shopping"]},
      {"text": "Checking bank/money apps", "points": 5, "synonyms": ["money", "bank", "finances", "spending", "venmo", "cashapp", "bills"]}
    ]
  },
  {
    "question": "Name something you might do if you wake up with a massive hangover.",
    "category": "Adult",
    "answers": [
      {"text": "Drink water/Gatorade", "points": 35, "synonyms": ["water", "hydrate", "gatorade", "electrolytes", "pedialyte", "liquid iv", "chug water"]},
      {"text": "Take pain meds", "points": 25, "synonyms": ["advil", "tylenol", "ibuprofen", "aspirin", "medicine", "pills", "painkillers"]},
      {"text": "Go back to sleep", "points": 20, "synonyms": ["sleep", "nap", "stay in bed", "pass out", "lay in bed", "rest"]},
      {"text": "Eat greasy food", "points": 10, "synonyms": ["greasy food", "fast food", "bacon", "burger", "breakfast", "mcdonalds", "pizza"]},
      {"text": "Call out sick", "points": 6, "synonyms": ["skip work", "call in sick", "cancel plans", "stay home", "miss work"]},
      {"text": "Swear off drinking", "points": 4, "synonyms": ["never drink again", "quit drinking", "stop drinking", "regret", "vow"]}
    ]
  },
  {
    "question": "Name a place you definitely don't want your boss to catch you.",
    "category": "Adult",
    "answers": [
      {"text": "At a bar/club", "points": 35, "synonyms": ["bar", "club", "pub", "nightclub", "happy hour", "party"]},
      {"text": "In bed/Sleeping", "points": 25, "synonyms": ["bed", "sleeping", "napping", "asleep", "bedroom", "passed out"]},
      {"text": "Interviewing for another job", "points": 15, "synonyms": ["job interview", "interview", "competitor", "new job", "applying"]},
      {"text": "The bathroom", "points": 12, "synonyms": ["bathroom", "restroom", "toilet", "stall", "hiding in bathroom"]},
      {"text": "A strip club", "points": 8, "synonyms": ["strip club", "gentlemens club", "adult club", "strippers"]},
      {"text": "Stealing office supplies", "points": 5, "synonyms": ["stealing", "supply closet", "taking supplies", "theft"]}
    ]
  },
  {
    "question": "Name something a person might fake.",
    "category": "Adult",
    "answers": [
      {"text": "An orgasm", "points": 40, "synonyms": ["orgasm", "climax", "finishing", "cumming", "fake orgasm"]},
      {"text": "Being sick", "points": 30, "synonyms": ["sick", "illness", "fever", "headache", "calling out", "flu", "cough"]},
      {"text": "A smile/Being happy", "points": 15, "synonyms": ["smile", "happiness", "laugh", "mood", "being okay", "joy"]},
      {"text": "Liking a gift", "points": 8, "synonyms": ["gift", "present", "liking food", "compliment", "excitement"]},
      {"text": "Listening/Interest", "points": 4, "synonyms": ["listening", "paying attention", "caring", "interest", "liking someone"]},
      {"text": "Confidence", "points": 3, "synonyms": ["confident", "bravery", "knowing what they're doing", "wealth"]}
    ]
  },
  {
    "question": "Name a reason you might pretend not to see someone you know in public.",
    "category": "Adult",
    "answers": [
      {"text": "You owe them money", "points": 35, "synonyms": ["owe money", "debt", "borrowed money", "unpaid", "cash"]},
      {"text": "They talk too much", "points": 25, "synonyms": ["annoying", "talkative", "chatty", "boring", "long conversation", "stuck talking"]},
      {"text": "You look like a mess", "points": 15, "synonyms": ["look bad", "pajamas", "no makeup", "sweatpants", "rough", "messy"]},
      {"text": "They are an ex", "points": 12, "synonyms": ["ex", "ex girlfriend", "ex boyfriend", "old flame", "hookup", "awkward"]},
      {"text": "You're in a hurry", "points": 8, "synonyms": ["busy", "rushing", "late", "no time", "in a rush"]},
      {"text": "You just don't like them", "points": 5, "synonyms": ["hate them", "dislike", "beef", "drama", "enemy", "not friends"]}
    ]
  },
  {
    "question": "Name a place people often have sex that isn't a bed.",
    "category": "Adult",
    "answers": [
      {"text": "Couch/Sofa", "points": 35, "synonyms": ["couch", "sofa", "living room", "futon", "loveseat"]},
      {"text": "The shower/Tub", "points": 25, "synonyms": ["shower", "bathtub", "tub", "bathroom", "hot tub", "jacuzzi"]},
      {"text": "In a car", "points": 20, "synonyms": ["car", "backseat", "truck", "vehicle", "suv", "van"]},
      {"text": "On the floor", "points": 10, "synonyms": ["floor", "carpet", "rug", "ground"]},
      {"text": "Kitchen counter", "points": 7, "synonyms": ["kitchen", "counter", "table", "dining table", "island"]},
      {"text": "Hotel balcony", "points": 3, "synonyms": ["balcony", "outside", "patio", "beach", "woods", "pool"]}
    ]
  },
  {
    "question": "Name something you lie about on a first date to sound better.",
    "category": "Adult",
    "answers": [
      {"text": "Your income/Job", "points": 35, "synonyms": ["money", "salary", "job", "career", "income", "wealth", "how much you make"]},
      {"text": "Your age", "points": 25, "synonyms": ["age", "how old", "birthday", "older", "younger"]},
      {"text": "Your hobbies/Interests", "points": 15, "synonyms": ["hobbies", "interests", "working out", "gym", "reading", "travel", "music"]},
      {"text": "Body count/Past relationships", "points": 12, "synonyms": ["body count", "exes", "past", "partners", "dating history", "number of partners"]},
      {"text": "Living situation", "points": 8, "synonyms": ["where you live", "roommates", "living with parents", "house", "apartment"]},
      {"text": "Cooking skills", "points": 5, "synonyms": ["cooking", "chef", "food", "baking"]}
    ]
  },
  {
    "question": "Name an excuse people use to leave a bad date early.",
    "category": "Adult",
    "answers": [
      {"text": "Sick/Not feeling well", "points": 40, "synonyms": ["sick", "stomach ache", "nauseous", "ill", "not feeling good", "throwing up"]},
      {"text": "Fake emergency call", "points": 25, "synonyms": ["emergency", "family emergency", "fake call", "phone call", "urgent"]},
      {"text": "Early morning tomorrow", "points": 15, "synonyms": ["work early", "early morning", "wake up early", "busy tomorrow", "early flight"]},
      {"text": "Pet needs to be fed/walked", "points": 10, "synonyms": ["dog", "cat", "pet", "walk the dog", "feed my pet", "babysitter"]},
      {"text": "Friend needs help", "points": 6, "synonyms": ["friend", "roommate", "locked out", "ride", "help a friend"]},
      {"text": "Tired/Headache", "points": 4, "synonyms": ["tired", "sleepy", "exhausted", "headache", "migraine"]}
    ]
  },
  {
    "question": "Name a common regret after a wild night out.",
    "category": "Adult",
    "answers": [
      {"text": "Drinking too much/Hangover", "points": 40, "synonyms": ["too much alcohol", "hangover", "shots", "getting wasted", "blacking out"]},
      {"text": "Spending too much money", "points": 25, "synonyms": ["tab", "expensive", "broke", "bank account", "buying rounds"]},
      {"text": "Hooking up with someone", "points": 15, "synonyms": ["hookup", "one night stand", "sleeping with someone", "making out", "going home with someone"]},
      {"text": "Texting an ex", "points": 10, "synonyms": ["texting ex", "drunk texting", "calling ex", "drunk dial", "messaging ex"]},
      {"text": "Posting embarrassing photos", "points": 7, "synonyms": ["social media", "posting", "instagram", "snapchat", "stories", "photos", "videos"]},
      {"text": "Losing phone/wallet", "points": 3, "synonyms": ["lost phone", "lost wallet", "lost keys", "losing stuff", "missing purse"]}
    ]
  },
  {
    "question": "Name something people do when they think no one is watching.",
    "category": "Adult",
    "answers": [
      {"text": "Pick their nose", "points": 45, "synonyms": ["pick nose", "boogers", "digging for gold", "nose"]},
      {"text": "Scratch inappropriate places", "points": 25, "synonyms": ["scratch", "scratch butt", "scratch balls", "crotch", "itch", "private parts"]},
      {"text": "Adjust underwear", "points": 15, "synonyms": ["wedgie", "underwear", "bra", "adjust pants", "pull up pants", "fix clothes"]},
      {"text": "Talk to themselves", "points": 7, "synonyms": ["talk to self", "sing", "dance", "make faces", "practice"]},
      {"text": "Smell their armpits", "points": 5, "synonyms": ["smell pits", "sniff", "body odor", "smell hand", "check breath"]},
      {"text": "Fart", "points": 3, "synonyms": ["pass gas", "rip one", "burp", "toot", "gas"]}
    ]
  },
  {
    "question": "Name something you might buy at a convenience store at 2 AM.",
    "category": "Adult",
    "answers": [
      {"text": "Condoms", "points": 35, "synonyms": ["condoms", "protection", "trojans", "rubbers", "plan b", "lube"]},
      {"text": "Beer/Alcohol", "points": 25, "synonyms": ["beer", "alcohol", "booze", "liquor", "wine", "seltzer"]},
      {"text": "Junk food/Snacks", "points": 20, "synonyms": ["snacks", "chips", "candy", "munchies", "ice cream", "hot dog", "pizza"]},
      {"text": "Cigarettes/Vapes", "points": 10, "synonyms": ["cigarettes", "smokes", "vape", "lighter", "rolling papers", "blunts", "cigs"]},
      {"text": "Pain medicine", "points": 6, "synonyms": ["advil", "tylenol", "tums", "medicine", "pain reliever", "pepto"]},
      {"text": "Energy drinks", "points": 4, "synonyms": ["red bull", "monster", "coffee", "caffeine", "water", "gatorade", "soda"]}
    ]
  },
  {
    "question": "Name something that might get you kicked out of a bar.",
    "category": "Adult",
    "answers": [
      {"text": "Fighting", "points": 45, "synonyms": ["fight", "brawl", "punching", "arguing", "starting trouble", "violence"]},
      {"text": "Being too drunk", "points": 25, "synonyms": ["too drunk", "wasted", "passed out", "sloppy", "falling over", "intoxicated"]},
      {"text": "Throwing up", "points": 15, "synonyms": ["puking", "vomiting", "barfing", "getting sick", "puke"]},
      {"text": "Disrespecting the bartender", "points": 8, "synonyms": ["rude", "yelling", "harassing", "groping", "annoying staff", "bouncer"]},
      {"text": "Not paying the tab", "points": 4, "synonyms": ["dine and dash", "no money", "declined card", "stealing", "skipping tab"]},
      {"text": "Underage/Fake ID", "points": 3, "synonyms": ["fake id", "underage", "no id", "drugs", "smoking inside"]}
    ]
  },
  {
    "question": "Name a sign that you're definitely getting older.",
    "category": "Adult",
    "answers": [
      {"text": "Body aches/Knee pain", "points": 35, "synonyms": ["back pain", "knee pain", "joint pain", "aches", "sore", "creaking", "groaning"]},
      {"text": "Going to bed early", "points": 25, "synonyms": ["bed early", "tired", "sleepy", "staying in", "naps", "9pm"]},
      {"text": "Gray hair", "points": 20, "synonyms": ["gray", "white hair", "balding", "hair loss", "wrinkles", "receding"]},
      {"text": "Hangovers last for days", "points": 10, "synonyms": ["hangovers", "two day hangover", "cant drink", "heartburn"]},
      {"text": "Excited about home appliances", "points": 6, "synonyms": ["vacuum", "appliances", "sponge", "furniture", "cleaning", "lawn"]},
      {"text": "Forgetting names", "points": 4, "synonyms": ["memory", "forgetful", "reading glasses", "squinting", "music too loud"]}
    ]
  },
  {
    "question": "Name a reason someone might wear sunglasses indoors.",
    "category": "Adult",
    "answers": [
      {"text": "Hungover", "points": 45, "synonyms": ["hangover", "drunk", "rough night", "migraine", "headache", "tired"]},
      {"text": "Black eye", "points": 25, "synonyms": ["bruise", "punch", "eye injury", "pink eye", "swollen eye", "crying"]},
      {"text": "They think they look cool", "points": 12, "synonyms": ["cool", "fashion", "celebrity", "douche", "style", "trying to be cool", "famous"]},
      {"text": "High/Red eyes", "points": 10, "synonyms": ["high", "stoned", "weed", "baked", "bloodshot", "drugs"]},
      {"text": "Eye doctor dilation", "points": 5, "synonyms": ["eye doctor", "dilated", "optometrist", "blind", "prescription", "light sensitive"]},
      {"text": "Hiding from someone", "points": 3, "synonyms": ["hiding", "incognito", "disguise", "avoiding someone", "undercover"]}
    ]
  },
  {
    "question": "Name a profession where people are known to sleep around.",
    "category": "Adult",
    "answers": [
      {"text": "Musician/Rockstar", "points": 35, "synonyms": ["musician", "rockstar", "singer", "rapper", "dj", "band"]},
      {"text": "Actor/Celebrity", "points": 25, "synonyms": ["actor", "actress", "celebrity", "movie star", "hollywood", "model"]},
      {"text": "Doctor/Nurse", "points": 15, "synonyms": ["doctor", "nurse", "medical", "hospital", "surgeon", "emt"]},
      {"text": "Bartender", "points": 12, "synonyms": ["bartender", "waiter", "server", "restaurant", "club promoter", "stripper"]},
      {"text": "Flight Attendant", "points": 8, "synonyms": ["flight attendant", "pilot", "stewardess", "airline", "aviation"]},
      {"text": "Athlete", "points": 5, "synonyms": ["athlete", "sports", "football", "basketball", "player", "coach", "trainer"]}
    ]
  },
  {
    "question": "Name something a man might leave at a woman's house to mark his territory.",
    "category": "Adult",
    "answers": [
      {"text": "Hoodie/Jacket", "points": 40, "synonyms": ["hoodie", "sweatshirt", "jacket", "shirt", "t-shirt", "clothes"]},
      {"text": "Toothbrush", "points": 30, "synonyms": ["toothbrush", "toiletries", "razor", "deodorant"]},
      {"text": "Boxers/Underwear", "points": 15, "synonyms": ["boxers", "underwear", "briefs", "socks", "shoes"]},
      {"text": "Cologne", "points": 7, "synonyms": ["cologne", "body spray", "scent", "perfume"]},
      {"text": "Watch", "points": 5, "synonyms": ["watch", "hat", "cap", "glasses", "jewelry", "wallet"]},
      {"text": "Phone charger", "points": 3, "synonyms": ["charger", "cord", "cable", "playstation", "xbox", "controller"]}
    ]
  },
  {
    "question": "Name a topic you should avoid bringing up at Thanksgiving dinner.",
    "category": "Adult",
    "answers": [
      {"text": "Politics", "points": 55, "synonyms": ["politics", "president", "election", "government", "voting"]},
      {"text": "Religion", "points": 20, "synonyms": ["religion", "church", "god", "faith", "atheism"]},
      {"text": "Money/Debt", "points": 10, "synonyms": ["money", "salary", "debt", "finances", "will", "inheritance", "loans"]},
      {"text": "Exes/Divorce", "points": 8, "synonyms": ["ex", "divorce", "dating", "marriage", "single", "babies", "kids"]},
      {"text": "Family drama", "points": 5, "synonyms": ["drama", "secrets", "gossip", "past fights", "arrests", "jail"]},
      {"text": "Weight/Diet", "points": 2, "synonyms": ["weight", "fat", "diet", "looks", "appearance"]}
    ]
  },
  {
    "question": "Name something you might whisper during a movie.",
    "category": "Adult",
    "answers": [
      {"text": "What did they say?", "points": 35, "synonyms": ["what did they say", "huh", "what happened", "didnt hear", "repeat that"]},
      {"text": "I have to pee", "points": 25, "synonyms": ["pee", "bathroom", "restroom", "hold my seat", "brb"]},
      {"text": "Who is that?", "points": 20, "synonyms": ["who is that", "actor", "where do i know them from", "is that"]},
      {"text": "Pass the popcorn", "points": 10, "synonyms": ["popcorn", "candy", "snacks", "drink", "soda"]},
      {"text": "This movie sucks", "points": 6, "synonyms": ["boring", "bad movie", "sucks", "lets leave", "long"]},
      {"text": "I love you", "points": 4, "synonyms": ["love you", "kiss me", "sweet nothings", "dirty talk", "horny"]}
    ]
  },
  {
    "question": "Name something you do in the shower besides washing.",
    "category": "Adult",
    "answers": [
      {"text": "Sing", "points": 35, "synonyms": ["sing", "singing", "concert", "music", "dance"]},
      {"text": "Pee", "points": 30, "synonyms": ["pee", "urinate", "go to the bathroom", "piss"]},
      {"text": "Shave", "points": 15, "synonyms": ["shave", "shaving", "trim", "brush teeth"]},
      {"text": "Cry", "points": 8, "synonyms": ["cry", "crying", "sob", "break down"]},
      {"text": "Think/Argue in your head", "points": 7, "synonyms": ["think", "daydream", "argue", "zone out", "relax", "stand there"]},
      {"text": "Masturbate", "points": 5, "synonyms": ["masturbate", "touch yourself", "jerk off", "pleasure"]}
    ]
  },
  {
    "question": "Name a piece of clothing you take off as soon as you get home.",
    "category": "Adult",
    "answers": [
      {"text": "Shoes", "points": 40, "synonyms": ["shoes", "heels", "boots", "sneakers", "footwear"]},
      {"text": "Bra", "points": 35, "synonyms": ["bra", "brassiere", "underwire"]},
      {"text": "Pants/Jeans", "points": 15, "synonyms": ["pants", "jeans", "trousers", "slacks", "belt", "skirt"]},
      {"text": "Tie", "points": 5, "synonyms": ["tie", "necktie", "suit", "dress shirt", "work clothes"]},
      {"text": "Socks", "points": 3, "synonyms": ["socks", "stockings", "tights"]},
      {"text": "Jacket", "points": 2, "synonyms": ["jacket", "coat", "sweater", "hoodie"]}
    ]
  },
  {
    "question": "Name something people hide when guests come over.",
    "category": "Adult",
    "answers": [
      {"text": "Mess/Clutter", "points": 40, "synonyms": ["mess", "clutter", "junk", "trash", "dishes", "mail"]},
      {"text": "Dirty laundry", "points": 25, "synonyms": ["laundry", "dirty clothes", "underwear", "hamper"]},
      {"text": "Valuables/Money", "points": 15, "synonyms": ["money", "cash", "jewelry", "valuables", "wallet", "expensive"]},
      {"text": "Sex toys", "points": 10, "synonyms": ["sex toys", "vibrator", "dildo", "lube", "condoms", "adult items"]},
      {"text": "Medications", "points": 6, "synonyms": ["pills", "medicine", "prescriptions", "rx", "drugs"]},
      {"text": "Bongs/Weed", "points": 4, "synonyms": ["weed", "bong", "marijuana", "pot", "pipe", "paraphernalia", "alcohol"]}
    ]
  },
  {
    "question": "Name a reason someone might block you on social media.",
    "category": "Adult",
    "answers": [
      {"text": "Bad breakup/Ex", "points": 45, "synonyms": ["ex", "breakup", "broke up", "dumped", "heartbreak", "cheated"]},
      {"text": "Too annoying/Spamming", "points": 20, "synonyms": ["annoying", "spam", "posting too much", "mlm", "selling", "drama"]},
      {"text": "Creepy messages", "points": 15, "synonyms": ["creepy", "stalking", "harassing", "weird dms", "dick pic", "unsolicited"]},
      {"text": "Owe them money", "points": 10, "synonyms": ["money", "scam", "debt", "owe"]},
      {"text": "Political arguments", "points": 6, "synonyms": ["politics", "arguing", "trolling", "rude comments", "fight", "disagreement"]},
      {"text": "They got a new partner", "points": 4, "synonyms": ["new girlfriend", "new boyfriend", "jealous partner", "married", "dating"]}
    ]
  },
  {
    "question": "Name a bad habit you wouldn't want to admit on a first date.",
    "category": "Adult",
    "answers": [
      {"text": "Picking nose", "points": 30, "synonyms": ["pick nose", "boogers", "nose picking"]},
      {"text": "Biting nails", "points": 25, "synonyms": ["bite nails", "nail biting", "chewing nails", "picking skin"]},
      {"text": "Smoking", "points": 15, "synonyms": ["smoke", "cigarettes", "vaping", "vape", "weed", "drugs"]},
      {"text": "Being messy", "points": 12, "synonyms": ["messy", "slob", "dirty", "hoarder", "never clean", "lazy"]},
      {"text": "Snoring", "points": 10, "synonyms": ["snore", "farting", "burping", "bad hygiene", "not showering"]},
      {"text": "Drinking too much", "points": 8, "synonyms": ["drinking", "alcohol", "gambling", "spending", "cheating", "gossiping"]}
    ]
  },
  {
    "question": "Name a place you might go to cry in private.",
    "category": "Adult",
    "answers": [
      {"text": "The shower", "points": 40, "synonyms": ["shower", "bathtub", "tub", "bathroom"]},
      {"text": "Your car", "points": 30, "synonyms": ["car", "truck", "parking lot", "driving"]},
      {"text": "Bedroom/Closet", "points": 15, "synonyms": ["bedroom", "bed", "closet", "under covers", "pillow", "room"]},
      {"text": "Work bathroom", "points": 10, "synonyms": ["work", "office bathroom", "stall", "restroom", "walk-in freezer"]},
      {"text": "The woods/Outdoors", "points": 3, "synonyms": ["woods", "park", "outside", "beach", "nature", "walk"]},
      {"text": "Stairwell", "points": 2, "synonyms": ["stairs", "stairwell", "basement", "garage", "attic"]}
    ]
  },
  {
    "question": "Name a warning sign that your relationship might be over.",
    "category": "Adult",
    "answers": [
      {"text": "Stop talking/communicating", "points": 35, "synonyms": ["no communication", "not talking", "silent treatment", "ignoring", "distant", "cold"]},
      {"text": "No sex/intimacy", "points": 25, "synonyms": ["no sex", "dead bedroom", "no intimacy", "no affection", "not kissing", "no touch"]},
      {"text": "Constant fighting", "points": 20, "synonyms": ["fighting", "arguing", "yelling", "bickering", "mad", "resentment"]},
      {"text": "Hiding their phone", "points": 10, "synonyms": ["hiding phone", "secretive", "passcode", "texting late", "suspicious"]},
      {"text": "Spending all time apart", "points": 6, "synonyms": ["never home", "avoiding", "no time together", "working late", "always out"]},
      {"text": "Cheating", "points": 4, "synonyms": ["cheating", "affair", "someone else", "lying", "unfaithful"]}
    ]
  },
  {
    "question": "Name something you might delete from your search history before letting someone use your phone.",
    "category": "Adult",
    "answers": [
      {"text": "Porn/Adult sites", "points": 45, "synonyms": ["porn", "pornhub", "xxx", "nsfw", "adult", "onlyfans", "adult sites"]},
      {"text": "Embarrassing medical symptoms", "points": 20, "synonyms": ["medical", "webmd", "symptoms", "rash", "std", "sti", "health", "doctor"]},
      {"text": "Ex's social media", "points": 15, "synonyms": ["ex", "stalking ex", "instagram", "facebook", "old flame", "ex girlfriend", "ex boyfriend"]},
      {"text": "Stupid/Basic questions", "points": 10, "synonyms": ["dumb questions", "stupid", "spelling", "how to", "embarrassing questions", "math"]},
      {"text": "Surprise gift ideas", "points": 6, "synonyms": ["gift", "present", "surprise", "ring", "birthday", "shopping"]},
      {"text": "Job hunting", "points": 4, "synonyms": ["new job", "jobs", "indeed", "linkedin", "resume", "quitting"]}
    ]
  },
  {
    "question": "Name a reason someone might walk out of a bedroom looking disappointed.",
    "category": "Adult",
    "answers": [
      {"text": "Bad sex", "points": 42, "synonyms": ["bad sex", "bad in bed", "finished too fast", "whiskey dick", "didnt finish", "no orgasm", "lame"]},
      {"text": "Partner fell asleep", "points": 24, "synonyms": ["fell asleep", "asleep", "sleeping", "passed out", "tired", "snoring"]},
      {"text": "Rejected/Not in the mood", "points": 16, "synonyms": ["rejected", "not in the mood", "headache", "turned down", "said no"]},
      {"text": "Outfit didn't fit/Look right", "points": 10, "synonyms": ["outfit", "clothes", "too tight", "lingerie", "dress", "nothing to wear"]},
      {"text": "Had an argument", "points": 8, "synonyms": ["argument", "fight", "arguing", "mad", "upset", "crying"]}
    ]
  },
  {
    "question": "Name something you might find under a hotel bed that you wish you hadn't.",
    "category": "Adult",
    "answers": [
      {"text": "Used condom", "points": 38, "synonyms": ["condom", "rubber", "wrapper", "protection", "used condom"]},
      {"text": "Dirty underwear", "points": 24, "synonyms": ["dirty underwear", "panties", "boxers", "bra", "thong", "socks", "clothes"]},
      {"text": "Old food/Trash", "points": 15, "synonyms": ["old food", "trash", "garbage", "pizza", "mold", "wrappers", "bottles"]},
      {"text": "Sex toy", "points": 11, "synonyms": ["vibrator", "dildo", "sex toy", "lube", "handcuffs", "adult toy"]},
      {"text": "Drugs/Paraphernalia", "points": 7, "synonyms": ["drugs", "weed", "pills", "needle", "syringe", "pipe", "cocaine"]},
      {"text": "Dead bug/Mouse", "points": 5, "synonyms": ["bug", "roach", "cockroach", "mouse", "rat", "bed bugs", "spider"]}
    ]
  },
  {
    "question": "Name something you never want to hear right before hooking up.",
    "category": "Adult",
    "answers": [
      {"text": "The wrong name", "points": 35, "synonyms": ["wrong name", "ex name", "someone elses name", "different name"]},
      {"text": "I have an STI/rash", "points": 25, "synonyms": ["std", "sti", "herpes", "rash", "burning", "itching", "infection", "disease"]},
      {"text": "I forgot protection", "points": 15, "synonyms": ["no condom", "no protection", "forgot condoms", "pull out", "birth control"]},
      {"text": "Let me call my ex/mom", "points": 10, "synonyms": ["mom", "parents", "ex", "wife", "husband", "girlfriend", "boyfriend", "phone call"]},
      {"text": "Make it quick", "points": 9, "synonyms": ["hurry up", "fast", "quick", "tired", "i have to leave", "dont take long"]},
      {"text": "Are we filming this?", "points": 6, "synonyms": ["camera", "video", "record", "filming", "onlyfans", "watch"]}
    ]
  },
  {
    "question": "Name something people lie about to their doctor.",
    "category": "Adult",
    "answers": [
      {"text": "How much they drink", "points": 35, "synonyms": ["how much they drink", "drinking", "alcohol", "beer", "wine", "liquor", "booze"]},
      {"text": "Their weight", "points": 20, "synonyms": ["weight", "pounds", "heavy", "scale", "how much they weigh"]},
      {"text": "Exercise habits", "points": 15, "synonyms": ["exercise", "working out", "gym", "running", "active", "fitness"]},
      {"text": "Smoking/Drug use", "points": 12, "synonyms": ["smoking", "vaping", "weed", "drugs", "cigarettes", "marijuana"]},
      {"text": "Their diet", "points": 10, "synonyms": ["diet", "eating", "junk food", "fast food", "vegetables", "sugar"]},
      {"text": "Number of sexual partners", "points": 8, "synonyms": ["sexual partners", "body count", "unprotected sex", "sex life"]}
    ]
  },
  {
    "question": "Name a place where you would be mortified to run into your ex.",
    "category": "Adult",
    "answers": [
      {"text": "On a date with someone new", "points": 32, "synonyms": ["date", "restaurant", "dinner", "new partner", "new girlfriend", "new boyfriend"]},
      {"text": "Grocery store in pajamas", "points": 24, "synonyms": ["grocery store", "walmart", "target", "supermarket", "pajamas", "sweatpants", "looking rough"]},
      {"text": "The gym looking sweaty", "points": 18, "synonyms": ["gym", "working out", "sweaty", "fitness", "yoga"]},
      {"text": "Doctor's office/Clinic", "points": 12, "synonyms": ["doctor", "clinic", "hospital", "planned parenthood", "std clinic", "pharmacy", "therapy"]},
      {"text": "A hotel lobby", "points": 8, "synonyms": ["hotel", "motel", "vacation", "airport", "bar", "club"]},
      {"text": "A strip club", "points": 6, "synonyms": ["strip club", "sex shop", "adult store", "wedding", "funeral"]}
    ]
  },
  {
    "question": "Name something people do in the car when they think no one can see them.",
    "category": "Adult",
    "answers": [
      {"text": "Pick their nose", "points": 40, "synonyms": ["pick nose", "boogers", "nose"]},
      {"text": "Sing at the top of their lungs", "points": 25, "synonyms": ["sing", "singing", "jamming", "dancing", "concert", "rap"]},
      {"text": "Curse/Yell at drivers", "points": 14, "synonyms": ["curse", "swear", "yell", "road rage", "middle finger", "flip off", "scream"]},
      {"text": "Adjust clothes/Put on makeup", "points": 10, "synonyms": ["adjust bra", "fix underwear", "makeup", "lip gloss", "hair", "mirror"]},
      {"text": "Talk to themselves", "points": 6, "synonyms": ["talk to self", "cry", "argue", "rehearse", "practice"]},
      {"text": "Eat messy food", "points": 5, "synonyms": ["messy food", "fast food", "burger", "tacos", "snacks"]}
    ]
  },
  {
    "question": "Name an item you would be embarrassed for airport security to pull out of your bag.",
    "category": "Adult",
    "answers": [
      {"text": "Sex toy/Vibrator", "points": 46, "synonyms": ["vibrator", "dildo", "sex toy", "adult toy", "butt plug"]},
      {"text": "Dirty underwear", "points": 20, "synonyms": ["dirty underwear", "panties", "boxers", "lingerie", "thong", "laundry"]},
      {"text": "Condoms/Lube", "points": 14, "synonyms": ["condoms", "lube", "lubricant", "protection", "massage oil"]},
      {"text": "Weed/Drugs", "points": 10, "synonyms": ["weed", "edibles", "drugs", "vape", "bong", "pipe", "marijuana"]},
      {"text": "Embarrassing medication", "points": 6, "synonyms": ["viagra", "pills", "cream", "laxatives", "medication", "tampons", "diapers"]},
      {"text": "Handcuffs", "points": 4, "synonyms": ["handcuffs", "whip", "bdsm", "rope", "kink gear"]}
    ]
  },
  {
    "question": "Name a reason you might ghost someone after a first date.",
    "category": "Adult",
    "answers": [
      {"text": "No chemistry/Boring", "points": 30, "synonyms": ["boring", "no spark", "no vibe", "no connection", "awkward", "not interested", "dull"]},
      {"text": "Creepy/Major red flags", "points": 24, "synonyms": ["creepy", "weird", "crazy", "red flags", "clingy", "pushy", "handsy", "scary"]},
      {"text": "Bad breath/Hygiene", "points": 16, "synonyms": ["smelled bad", "stinky", "bad breath", "bo", "gross", "dirty", "hygiene"]},
      {"text": "Talked about their ex", "points": 12, "synonyms": ["ex", "talked about ex", "not over ex", "talked about themselves", "bragged"]},
      {"text": "Rude to the server", "points": 10, "synonyms": ["rude", "mean", "bad tipper", "cheap", "didnt pay", "arrogant", "waiter"]},
      {"text": "Looked nothing like their photos", "points": 8, "synonyms": ["catfish", "ugly", "old photos", "lied", "different in person", "short"]}
    ]
  },
  {
    "question": "Name something people do at work when they're supposed to be working.",
    "category": "Adult",
    "answers": [
      {"text": "Scroll social media", "points": 35, "synonyms": ["phone", "social media", "tiktok", "instagram", "reddit", "texting", "youtube", "scroll"]},
      {"text": "Online shopping", "points": 24, "synonyms": ["shopping", "amazon", "buying stuff", "browsing", "ebay"]},
      {"text": "Hide in the bathroom", "points": 16, "synonyms": ["bathroom", "pooping", "restroom", "stall", "hiding"]},
      {"text": "Apply for other jobs", "points": 12, "synonyms": ["job search", "applying", "linkedin", "indeed", "resume", "interviews"]},
      {"text": "Gossip with coworkers", "points": 8, "synonyms": ["gossip", "chatting", "talking", "slack", "teams", "hanging out"]},
      {"text": "Take a nap", "points": 5, "synonyms": ["sleep", "nap", "doze off", "games", "play games"]}
    ]
  },
  {
    "question": "Name a sign that your neighbor is having a wild night.",
    "category": "Adult",
    "answers": [
      {"text": "Loud music", "points": 35, "synonyms": ["loud music", "bass", "party", "shouting", "yelling", "screaming", "noise"]},
      {"text": "Loud moaning/Bed banging", "points": 30, "synonyms": ["moaning", "bed banging", "headboard", "screaming", "creaking", "walls shaking"]},
      {"text": "Police showing up", "points": 15, "synonyms": ["cops", "police", "sirens", "ambulance", "flashing lights", "arrest"]},
      {"text": "Lots of cars parked outside", "points": 10, "synonyms": ["cars", "ubers", "people", "crowd", "guests", "parking"]},
      {"text": "Smell of weed", "points": 6, "synonyms": ["smell of weed", "weed smoke", "pot", "marijuana", "smell"]},
      {"text": "Breaking glass", "points": 4, "synonyms": ["breaking glass", "bottles", "fighting", "arguing", "throwing things"]}
    ]
  },
  {
    "question": "Name something you definitely shouldn't say to a cop who just pulled you over.",
    "category": "Adult",
    "answers": [
      {"text": "Do you know who I am?", "points": 30, "synonyms": ["do you know who i am", "who i am", "famous", "important", "my dad", "lawyer"]},
      {"text": "I'm not even drunk", "points": 26, "synonyms": ["not even drunk", "had a few", "two beers", "high", "weed", "sober"]},
      {"text": "Don't you have real criminals to catch?", "points": 18, "synonyms": ["real criminals", "nothing better to do", "donuts", "quota", "waste of time"]},
      {"text": "I pay your salary", "points": 12, "synonyms": ["pay your salary", "taxes", "my taxes", "work for me"]},
      {"text": "What seems to be the officer, problem?", "points": 8, "synonyms": ["officer problem", "pig", "curse", "shut up", "rude"]},
      {"text": "Don't check the trunk", "points": 6, "synonyms": ["dont check the trunk", "trunk", "drugs", "gun", "weapon", "warrant", "stolen"]}
    ]
  },
  {
    "question": "Name a reason a couple might get into a fight on vacation.",
    "category": "Adult",
    "answers": [
      {"text": "Spending too much money", "points": 30, "synonyms": ["spending too much", "budget", "expensive", "spending", "cost", "bills"]},
      {"text": "Getting lost/Directions", "points": 24, "synonyms": ["getting lost", "lost", "directions", "gps", "driving", "map", "navigation", "traffic"]},
      {"text": "Running late/Missing a flight", "points": 18, "synonyms": ["running late", "late", "flight", "airport", "packing", "forgot passport", "schedule"]},
      {"text": "Drinking too much", "points": 12, "synonyms": ["drinking too much", "drunk", "alcohol", "hangover", "partying"]},
      {"text": "Deciding where to eat", "points": 10, "synonyms": ["where to eat", "hungry", "hangry", "restaurant", "dinner", "itinerary", "plans"]},
      {"text": "Checking out someone else", "points": 6, "synonyms": ["checking out someone else", "flirting", "looking", "jealousy", "taking photos"]}
    ]
  },
  {
    "question": "Name something someone might pack 'just in case' they spend the night with a date.",
    "category": "Adult",
    "answers": [
      {"text": "Toothbrush", "points": 30, "synonyms": ["toothbrush", "toothpaste", "mouthwash", "mints"]},
      {"text": "Extra underwear", "points": 25, "synonyms": ["extra underwear", "underwear", "panties", "boxers", "lingerie", "clean underwear"]},
      {"text": "Deodorant/Makeup", "points": 18, "synonyms": ["deodorant", "makeup", "perfume", "cologne", "face wash", "skincare", "toiletries"]},
      {"text": "Condoms", "points": 14, "synonyms": ["condoms", "protection", "lube", "birth control", "plan b"]},
      {"text": "Phone charger", "points": 8, "synonyms": ["phone charger", "charger", "cord", "battery pack", "cable"]},
      {"text": "Change of clothes", "points": 5, "synonyms": ["change of clothes", "clothes", "shirt", "pajamas", "leggings", "hairbrush", "contacts"]}
    ]
  },
  {
    "question": "Name a guilty pleasure people are embarrassed to admit they enjoy.",
    "category": "Adult",
    "answers": [
      {"text": "Trashy reality TV", "points": 35, "synonyms": ["reality tv", "bachelor", "kardashians", "love island", "housewives", "trash tv", "drama"]},
      {"text": "Fast food/Junk food", "points": 24, "synonyms": ["fast food", "mcdonalds", "taco bell", "junk food", "ice cream", "candy", "chocolate"]},
      {"text": "Cheesy pop music", "points": 15, "synonyms": ["pop music", "boy bands", "cheesy music", "singing"]},
      {"text": "Stalking people online", "points": 12, "synonyms": ["stalking", "gossip", "snooping", "social media", "lurking", "tiktok"]},
      {"text": "Popping pimples", "points": 8, "synonyms": ["popping pimples", "pimples", "zits", "popping", "dr pimple popper"]},
      {"text": "Spicy romance novels", "points": 6, "synonyms": ["romance novels", "smut", "erotica", "fanfiction", "rom coms"]}
    ]
  },
  {
    "question": "Name something you would panic about accidentally sending to the wrong person.",
    "category": "Adult",
    "answers": [
      {"text": "Nude photo", "points": 42, "synonyms": ["nude", "nudes", "naked", "dick pic", "sexy photo", "explicit", "nude photo"]},
      {"text": "Talking trash about them", "points": 30, "synonyms": ["gossip", "trash talk", "screenshot", "talking bad", "complaining", "insult", "mean text"]},
      {"text": "A drunk text", "points": 14, "synonyms": ["drunk text", "flirty text", "sexting", "dirty text", "booty call"]},
      {"text": "I love you", "points": 8, "synonyms": ["i love you", "love you", "crush", "confession", "secret"]},
      {"text": "Bank/Password info", "points": 6, "synonyms": ["venmo", "zelle", "password", "ssn", "credit card", "bank info"]}
    ]
  },
  {
    "question": "Name a reason someone might sneak out of a house at 5 AM.",
    "category": "Adult",
    "answers": [
      {"text": "Regrettable one-night stand", "points": 45, "synonyms": ["one night stand", "hookup", "walk of shame", "regret", "bad hookup", "tinder"]},
      {"text": "Having an affair", "points": 25, "synonyms": ["cheating", "affair", "married", "spouse coming home", "side piece", "secret"]},
      {"text": "Going to work early", "points": 14, "synonyms": ["work early", "early shift", "flight", "gym", "running"]},
      {"text": "Avoiding roommates/parents", "points": 10, "synonyms": ["parents", "roommates", "kids", "awkward", "dont want to talk", "curfew"]},
      {"text": "They stole something", "points": 6, "synonyms": ["stole", "robbery", "burglar", "theft", "broke something"]}
    ]
  },
{
    "question": "Name a sound you never want to hear coming from the bathroom stall next to you.",
    "category": "Adult",
    "answers": [
      {"text": "Loud farting", "points": 28, "synonyms": ["fart", "farting", "toot", "gas", "passing gas"]},
      {"text": "Vomiting", "points": 22, "synonyms": ["puking", "throwing up", "barfing", "gagging", "retching", "vomit"]},
      {"text": "Diarrhea/Plops", "points": 20, "synonyms": ["diarrhea", "poop", "plop", "splash", "explosion"]},
      {"text": "Moaning/Grunting", "points": 12, "synonyms": ["moaning", "grunting", "groaning", "heavy breathing", "strain"]},
      {"text": "Crying/Sobbing", "points": 10, "synonyms": ["crying", "sobbing", "yelling", "screaming", "oh god"]},
      {"text": "Someone on a phone call", "points": 8, "synonyms": ["phone", "talking on phone", "facetime", "speakerphone", "video call"]}
    ]
  },
  {
    "question": "Name something that instantly ruins the mood in the bedroom.",
    "category": "Adult",
    "answers": [
      {"text": "Phone ringing/Texting", "points": 28, "synonyms": ["phone ringing", "texting", "alarm", "notification", "phone call", "mom calling"]},
      {"text": "Kid or pet walking in", "points": 24, "synonyms": ["kids", "baby crying", "dog", "cat", "pet", "roommate", "parents", "knocking"]},
      {"text": "Farting", "points": 20, "synonyms": ["fart", "farting", "gas", "burp", "queef", "smell"]},
      {"text": "Bad breath/Body odor", "points": 12, "synonyms": ["bad breath", "bo", "stinky", "sweat", "hygiene", "body odor"]},
      {"text": "Saying the wrong name", "points": 10, "synonyms": ["wrong name", "ex name", "talking about work", "arguing", "weird comment"]},
      {"text": "Getting a leg cramp", "points": 6, "synonyms": ["leg cramp", "charley horse", "cramp", "injury", "headache", "falling asleep"]}
    ]
  },
  {
    "question": "Name a reason someone might suddenly start working out and dressing way better.",
    "category": "Adult",
    "answers": [
      {"text": "Just got dumped/Single", "points": 40, "synonyms": ["breakup", "dumped", "single", "divorce", "revenge body", "dating again", "ex"]},
      {"text": "Cheating/New crush", "points": 25, "synonyms": ["cheating", "affair", "crush", "new partner", "impress someone", "coworker", "dating"]},
      {"text": "Upcoming wedding/Reunion", "points": 15, "synonyms": ["wedding", "reunion", "vacation", "beach", "summer", "trip", "event"]},
      {"text": "New Year's resolution", "points": 10, "synonyms": ["new year", "resolution", "health", "self improvement", "confidence"]},
      {"text": "Doctor's warning", "points": 6, "synonyms": ["doctor", "health scare", "gained weight", "clothes dont fit", "midlife crisis"]},
      {"text": "New job", "points": 4, "synonyms": ["job", "promotion", "interview", "raise", "rich"]}
    ]
  },
  {
    "question": "Name something people routinely steal from hotel rooms.",
    "category": "Adult",
    "answers": [
      {"text": "Towels/Bathrobe", "points": 35, "synonyms": ["towels", "robe", "bathrobe", "washcloth", "slippers"]},
      {"text": "Shampoo/Toiletries", "points": 30, "synonyms": ["shampoo", "conditioner", "soap", "lotion", "toiletries", "shower cap"]},
      {"text": "Pens/Notepads", "points": 14, "synonyms": ["pens", "paper", "notepad", "stationary", "bible", "key card"]},
      {"text": "Coffee/Tea packets", "points": 10, "synonyms": ["coffee", "tea", "sugar", "cups", "snacks", "water", "mini bar"]},
      {"text": "Pillows", "points": 6, "synonyms": ["pillows", "blanket", "sheets", "pillowcase"]},
      {"text": "Coat hangers", "points": 5, "synonyms": ["hangers", "batteries", "remote", "hair dryer", "toilet paper", "tissues"]}
    ]
  },
  {
    "question": "Name a classic lie people tell when calling in sick to work.",
    "category": "Adult",
    "answers": [
      {"text": "Food poisoning/Stomach bug", "points": 35, "synonyms": ["food poisoning", "stomach bug", "diarrhea", "throwing up", "puking", "nausea", "upset stomach"]},
      {"text": "Migraine/Headache", "points": 24, "synonyms": ["migraine", "headache", "dizzy", "hungover"]},
      {"text": "Family emergency", "points": 16, "synonyms": ["family emergency", "emergency", "grandma died", "funeral", "sick kid", "pet"]},
      {"text": "Fever/Flu", "points": 12, "synonyms": ["fever", "flu", "covid", "cold", "cough", "sore throat", "contagious"]},
      {"text": "Car trouble", "points": 8, "synonyms": ["car trouble", "flat tire", "battery", "accident", "traffic", "locked out"]},
      {"text": "Doctor's appointment", "points": 5, "synonyms": ["doctor", "dentist", "appointment", "plumber", "delivery"]}
    ]
  },
  {
    "question": "Name something on a dating app profile that is an instant red flag.",
    "category": "Adult",
    "answers": [
      {"text": "Holding a dead fish", "points": 28, "synonyms": ["dead fish", "fishing", "hunting", "dead animal", "deer"]},
      {"text": "Only group photos", "points": 20, "synonyms": ["group photos", "friends", "cant tell who", "sunglasses", "heavy filters"]},
      {"text": "Shirtless bathroom selfies", "points": 18, "synonyms": ["shirtless", "mirror selfie", "gym selfie", "abs", "bathroom selfie", "flexing"]},
      {"text": "Bashing their ex/No drama", "points": 15, "synonyms": ["no drama", "bashing ex", "negative", "angry", "bitter", "fluent in sarcasm"]},
      {"text": "Empty bio", "points": 10, "synonyms": ["empty bio", "no bio", "blank bio", "instagram handle", "venmo", "cashapp"]},
      {"text": "Married/Looking for a third", "points": 9, "synonyms": ["married", "enm", "poly", "couple", "threesome", "open relationship"]}
    ]
  },
  {
    "question": "Name something people do right after a bad breakup.",
    "category": "Adult",
    "answers": [
      {"text": "Drink/Go out partying", "points": 28, "synonyms": ["get drunk", "alcohol", "bar", "club", "party", "wine", "partying"]},
      {"text": "Eat ice cream/Junk food", "points": 22, "synonyms": ["ice cream", "pizza", "chocolate", "junk food", "comfort food", "binge eating"]},
      {"text": "Rebound hookup", "points": 18, "synonyms": ["rebound", "hookup", "tinder", "dating apps", "sleep around", "one night stand"]},
      {"text": "Change their hair/Look", "points": 12, "synonyms": ["haircut", "bangs", "dye hair", "new hair", "tattoo", "piercing", "makeover"]},
      {"text": "Cry to sad music", "points": 10, "synonyms": ["cry", "sad music", "bed", "depressed", "vent", "call friends"]},
      {"text": "Hit the gym", "points": 6, "synonyms": ["gym", "work out", "exercise", "revenge body"]},
      {"text": "Stalk their ex online", "points": 4, "synonyms": ["stalk ex", "block ex", "delete photos", "drunk text", "burn stuff"]}
    ]
  },
  {
    "question": "Name a reason you might pretend your phone battery died.",
    "category": "Adult",
    "answers": [
      {"text": "Avoiding a clingy date/ex", "points": 35, "synonyms": ["ex", "clingy date", "annoying person", "ignoring someone", "dont want to talk", "ghosting"]},
      {"text": "Ignoring your boss/work", "points": 25, "synonyms": ["boss", "work", "coworker", "weekend", "day off", "shift"]},
      {"text": "Late/Flaking on plans", "points": 18, "synonyms": ["late", "flaking", "bail", "cancel", "staying home", "asleep"]},
      {"text": "Didn't want to talk to parents", "points": 12, "synonyms": ["mom", "dad", "parents", "family", "partner", "spouse"]},
      {"text": "Out somewhere you shouldn't be", "points": 10, "synonyms": ["cheating", "sneaking out", "bar", "partying", "hiding", "location", "trouble"]}
    ]
  },
// === 51-100: Everyday Classics ===
  {
    "question": "Name something people always forget to pack for a trip.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Toothbrush", "points": 24, "synonyms": ["toothbrush", "toothpaste", "dental", "floss"]},
      {"text": "Phone charger", "points": 22, "synonyms": ["phone charger", "charger", "cord", "cable", "power bank", "plug"]},
      {"text": "Underwear", "points": 14, "synonyms": ["underwear", "panties", "boxers", "undies"]},
      {"text": "Socks", "points": 12, "synonyms": ["socks", "ankle socks"]},
      {"text": "Deodorant", "points": 10, "synonyms": ["deodorant", "shampoo", "razor", "lotion", "soap", "toiletries"]},
      {"text": "Medications", "points": 8, "synonyms": ["meds", "pills", "prescriptions", "vitamins", "medicine"]},
      {"text": "Sunglasses", "points": 6, "synonyms": ["sunglasses", "glasses", "shades"]},
      {"text": "Sunscreen", "points": 4, "synonyms": ["sunscreen", "sunblock", "spf", "hat", "swimsuit"]}
    ]
  },
  {
    "question": "Name a food that tastes just as good—or better—as leftovers.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Pizza", "points": 34, "synonyms": ["pizza", "cold pizza", "slice"]},
      {"text": "Pasta", "points": 18, "synonyms": ["pasta", "spaghetti", "mac and cheese", "noodles", "ziti"]},
      {"text": "Lasagna", "points": 14, "synonyms": ["lasagna", "baked ziti"]},
      {"text": "Chili", "points": 10, "synonyms": ["chili", "stew", "gumbo", "curry"]},
      {"text": "Chinese takeout", "points": 10, "synonyms": ["chinese", "takeout", "fried rice", "lo mein", "asian food"]},
      {"text": "Soup", "points": 6, "synonyms": ["soup", "chicken noodle", "broth"]},
      {"text": "Thanksgiving turkey", "points": 4, "synonyms": ["turkey", "ham", "thanksgiving", "stuffing", "roast"]},
      {"text": "Meatloaf", "points": 4, "synonyms": ["meatloaf", "casserole", "pot roast", "bbq", "pulled pork"]}
    ]
  },
  {
    "question": "Name a chore people put off for as long as possible.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Laundry", "points": 32, "synonyms": ["laundry", "folding clothes", "washing clothes", "ironing"]},
      {"text": "Washing dishes", "points": 22, "synonyms": ["dishes", "dishwasher", "pots and pans", "washing dishes"]},
      {"text": "Cleaning the bathroom", "points": 16, "synonyms": ["bathroom", "toilet", "shower", "tub", "scrubbing"]},
      {"text": "Vacuuming", "points": 10, "synonyms": ["vacuum", "vacuuming", "carpet", "dusting"]},
      {"text": "Mopping", "points": 8, "synonyms": ["mop", "mopping", "sweep", "sweeping", "floors"]},
      {"text": "Taking out the trash", "points": 7, "synonyms": ["trash", "garbage", "recycling", "bins"]},
      {"text": "Mowing the lawn", "points": 5, "synonyms": ["lawn", "grass", "yard work", "weeding", "raking"]}
    ]
  },
  {
    "question": "Name something you might lose in your house every single week.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Keys", "points": 32, "synonyms": ["keys", "car keys", "house keys", "keychain"]},
      {"text": "Phone", "points": 24, "synonyms": ["phone", "cell phone", "iphone", "smartphone"]},
      {"text": "TV remote", "points": 16, "synonyms": ["remote", "clicker", "controller", "tv remote"]},
      {"text": "Glasses", "points": 10, "synonyms": ["glasses", "reading glasses", "specs"]},
      {"text": "Wallet", "points": 8, "synonyms": ["wallet", "purse", "bag", "credit card", "id"]},
      {"text": "Sunglasses", "points": 6, "synonyms": ["sunglasses", "shades"]},
      {"text": "Chapstick", "points": 4, "synonyms": ["chapstick", "lip balm", "lip gloss"]}
    ]
  },
  {
    "question": "Name a reason someone might be late for work.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Heavy traffic", "points": 36, "synonyms": ["traffic", "accident", "traffic jam", "construction", "commute"]},
      {"text": "Overslept", "points": 26, "synonyms": ["overslept", "alarm", "slept in", "snooze", "woke up late"]},
      {"text": "Car trouble", "points": 14, "synonyms": ["car trouble", "flat tire", "dead battery", "out of gas", "breakdown"]},
      {"text": "Getting kids ready", "points": 10, "synonyms": ["kids", "school", "daycare", "drop off", "children"]},
      {"text": "Bad weather", "points": 8, "synonyms": ["weather", "snow", "rain", "ice", "storm"]},
      {"text": "Stopped for coffee", "points": 6, "synonyms": ["coffee", "starbucks", "dunkin", "breakfast", "drive thru"]}
    ]
  },
  {
    "question": "Name something people do in an elevator to avoid making eye contact.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Look at their phone", "points": 44, "synonyms": ["phone", "text", "scroll", "check phone", "email"]},
      {"text": "Stare at the floor numbers", "points": 26, "synonyms": ["numbers", "buttons", "light", "ceiling", "watch numbers"]},
      {"text": "Look at the floor", "points": 12, "synonyms": ["floor", "shoes", "look down", "feet", "ground"]},
      {"text": "Face the doors silently", "points": 8, "synonyms": ["stare at door", "look straight", "doors", "wall"]},
      {"text": "Check their watch", "points": 6, "synonyms": ["watch", "check time", "wrist"]},
      {"text": "Look in the mirror", "points": 4, "synonyms": ["mirror", "fix hair", "check reflection"]}
    ]
  },
  {
    "question": "Name a classic pizza topping.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Pepperoni", "points": 40, "synonyms": ["pepperoni", "pep"]},
      {"text": "Extra cheese", "points": 18, "synonyms": ["cheese", "mozzarella", "parmesan"]},
      {"text": "Sausage", "points": 14, "synonyms": ["sausage", "italian sausage"]},
      {"text": "Mushrooms", "points": 10, "synonyms": ["mushrooms", "shrooms"]},
      {"text": "Onions", "points": 6, "synonyms": ["onions", "red onion"]},
      {"text": "Peppers", "points": 5, "synonyms": ["peppers", "green peppers", "bell peppers", "veggies"]},
      {"text": "Bacon", "points": 4, "synonyms": ["bacon"]},
      {"text": "Ham", "points": 3, "synonyms": ["ham", "canadian bacon", "pineapple"]}
    ]
  },
  {
    "question": "Name something you buy at the grocery store that almost always goes bad before you finish it.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Salad", "points": 28, "synonyms": ["salad", "lettuce", "bagged salad", "spring mix"]},
      {"text": "Bananas", "points": 20, "synonyms": ["bananas", "banana"]},
      {"text": "Bread", "points": 14, "synonyms": ["bread", "bagels", "buns", "rolls", "loaf"]},
      {"text": "Milk", "points": 12, "synonyms": ["milk", "dairy", "cream", "yogurt"]},
      {"text": "Spinach", "points": 10, "synonyms": ["spinach", "greens", "kale", "arugula"]},
      {"text": "Berries", "points": 10, "synonyms": ["strawberries", "berries", "blueberries", "raspberries", "fruit"]},
      {"text": "Fresh herbs", "points": 6, "synonyms": ["cilantro", "herbs", "parsley", "basil", "avocados"]}
    ]
  },
  {
    "question": "Name a place where you have to be completely quiet.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Library", "points": 42, "synonyms": ["library", "study room"]},
      {"text": "Movie theater", "points": 24, "synonyms": ["movie", "theater", "cinema", "movies"]},
      {"text": "Church", "points": 16, "synonyms": ["church", "mosque", "temple", "synagogue", "funeral"]},
      {"text": "Hospital", "points": 9, "synonyms": ["hospital", "clinic", "doctor", "waiting room", "icu"]},
      {"text": "Museum", "points": 5, "synonyms": ["museum", "gallery", "art gallery", "courtroom", "court"]},
      {"text": "Golf course", "points": 4, "synonyms": ["golf", "tennis", "spa", "classroom", "exam"]}
    ]
  },
  {
    "question": "Name something people do when they can't fall asleep at night.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Scroll on their phone", "points": 36, "synonyms": ["phone", "social media", "tiktok", "instagram", "read phone", "youtube"]},
      {"text": "Watch TV", "points": 22, "synonyms": ["tv", "netflix", "movie", "show", "television"]},
      {"text": "Toss and turn", "points": 14, "synonyms": ["toss and turn", "flip pillow", "overthink", "stare at ceiling", "count sheep"]},
      {"text": "Read a book", "points": 10, "synonyms": ["read", "book", "kindle", "magazine"]},
      {"text": "Get a snack", "points": 8, "synonyms": ["snack", "eat", "kitchen", "midnight snack"]},
      {"text": "Take melatonin", "points": 6, "synonyms": ["melatonin", "medicine", "nyquil", "zzzquil", "pills", "sleep aid"]},
      {"text": "Drink water", "points": 4, "synonyms": ["water", "tea", "warm milk", "drink"]}
    ]
  },
  {
    "question": "Name a type of weather that makes people want to stay inside.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Heavy rain", "points": 34, "synonyms": ["rain", "storm", "thunderstorm", "pouring", "downpour", "lightning"]},
      {"text": "Snowstorm", "points": 28, "synonyms": ["snow", "blizzard", "snowstorm", "ice", "sleet"]},
      {"text": "Extreme heat", "points": 14, "synonyms": ["hot", "heat", "heatwave", "humid", "humidity", "scorching"]},
      {"text": "Hurricane", "points": 10, "synonyms": ["hurricane", "cyclone", "typhoon", "high winds"]},
      {"text": "Freezing cold", "points": 6, "synonyms": ["cold", "freezing", "chilly", "wind chill", "frost"]},
      {"text": "Tornado", "points": 5, "synonyms": ["tornado", "twister"]},
      {"text": "Hail", "points": 3, "synonyms": ["hail", "fog", "windy"]}
    ]
  },
  {
    "question": "Name something you might find at the bottom of a purse or backpack.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Loose change", "points": 26, "synonyms": ["coins", "change", "pennies", "quarters", "loose change"]},
      {"text": "Old receipts", "points": 22, "synonyms": ["receipts", "paper", "trash", "wrappers", "tissues"]},
      {"text": "Gum", "points": 12, "synonyms": ["gum", "chewing gum", "crumbs", "snacks"]},
      {"text": "Pens", "points": 12, "synonyms": ["pen", "pens", "pencil", "marker", "chapstick", "lip gloss"]},
      {"text": "Hair ties", "points": 10, "synonyms": ["hair tie", "scrunchie", "bobby pin", "comb", "brush"]},
      {"text": "Keys", "points": 8, "synonyms": ["keys", "keychain"]},
      {"text": "Earbuds", "points": 6, "synonyms": ["airpods", "headphones", "earbuds", "charger", "sunglasses"]},
      {"text": "Mints", "points": 4, "synonyms": ["mints", "tic tacs", "candy"]}
    ]
  },
  {
    "question": "Name a reason a dog might bark at nothing.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Delivery driver", "points": 32, "synonyms": ["mailman", "amazon", "ups", "fedex", "delivery", "doorbell", "knock"]},
      {"text": "Squirrel", "points": 24, "synonyms": ["squirrel", "bird", "cat", "deer", "rabbit", "animal"]},
      {"text": "Heard a noise", "points": 18, "synonyms": ["noise", "sound", "car door", "neighbor", "wind", "thunder"]},
      {"text": "Ghosts", "points": 10, "synonyms": ["ghost", "ghosts", "spirit", "haunted", "shadow"]},
      {"text": "Wants attention", "points": 8, "synonyms": ["attention", "hungry", "treat", "play", "bored"]},
      {"text": "Saw their own reflection", "points": 5, "synonyms": ["reflection", "mirror", "window", "leaf", "bug"]},
      {"text": "Another dog", "points": 3, "synonyms": ["other dog", "neighbor dog", "dog outside"]}
    ]
  },
  {
    "question": "Name something people do right after waking up in the morning.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Check their phone", "points": 34, "synonyms": ["phone", "texts", "social media", "alarm", "scroll", "check time"]},
      {"text": "Use the bathroom", "points": 24, "synonyms": ["pee", "bathroom", "toilet", "restroom"]},
      {"text": "Drink coffee", "points": 16, "synonyms": ["coffee", "tea", "caffeine", "water"]},
      {"text": "Brush their teeth", "points": 10, "synonyms": ["brush teeth", "wash face"]},
      {"text": "Hit snooze", "points": 8, "synonyms": ["snooze", "go back to sleep", "stretch", "yawn"]},
      {"text": "Let the dog out", "points": 5, "synonyms": ["dog", "pet", "cat", "feed pets", "make bed"]},
      {"text": "Take a shower", "points": 3, "synonyms": ["shower", "get dressed"]}
    ]
  },
  {
    "question": "Name a movie snack besides popcorn.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Candy", "points": 36, "synonyms": ["candy", "mms", "skittles", "sour patch", "raisinets", "junior mints", "chocolate", "twizzlers"]},
      {"text": "Nachos", "points": 20, "synonyms": ["nachos", "chips and cheese"]},
      {"text": "Soft pretzel", "points": 14, "synonyms": ["pretzel", "pretzel bites"]},
      {"text": "Hot dog", "points": 10, "synonyms": ["hot dog", "corndog", "pizza"]},
      {"text": "Soda", "points": 8, "synonyms": ["soda", "coke", "sprite", "drink"]},
      {"text": "ICEE", "points": 6, "synonyms": ["icee", "slushie", "frozen drink"]},
      {"text": "Ice cream", "points": 6, "synonyms": ["ice cream", "dippin dots", "chicken tenders", "fries"]}
    ]
  },
  {
    "question": "Name something that always seems to break right when you need it most.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Car", "points": 30, "synonyms": ["car", "vehicle", "truck", "car battery", "tire"]},
      {"text": "Phone", "points": 20, "synonyms": ["phone", "screen", "laptop", "computer"]},
      {"text": "Printer", "points": 16, "synonyms": ["printer", "ink", "copier", "wifi", "internet"]},
      {"text": "Air conditioning", "points": 12, "synonyms": ["ac", "air conditioner", "heat", "furnace", "hvac"]},
      {"text": "Phone charger", "points": 10, "synonyms": ["charger", "cord", "cable"]},
      {"text": "Zipper", "points": 6, "synonyms": ["zipper", "shoelace", "button", "heel"]},
      {"text": "Coffee maker", "points": 6, "synonyms": ["coffee maker", "fridge", "washer", "dishwasher", "microwave"]}
    ]
  },
  {
    "question": "Name a reason you might honk your car horn.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Green light", "points": 40, "synonyms": ["green light", "texting", "not going", "stopped", "pay attention"]},
      {"text": "Someone cut you off", "points": 26, "synonyms": ["cut off", "merging", "swerving", "bad driver", "almost hit"]},
      {"text": "Saying hello", "points": 12, "synonyms": ["hi", "hello", "goodbye", "wave", "friend", "arrived", "outside"]},
      {"text": "Pedestrian in road", "points": 8, "synonyms": ["person", "pedestrian", "jaywalking", "crossing"]},
      {"text": "Going too slow", "points": 6, "synonyms": ["slow", "speed up", "left lane", "blocking"]},
      {"text": "Animal in road", "points": 4, "synonyms": ["deer", "animal", "dog", "squirrel"]},
      {"text": "Accidentally hit it", "points": 4, "synonyms": ["accident", "mistake", "leaning", "celebrating"]}
    ]
  },
  {
    "question": "Name something people collect.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Coins", "points": 24, "synonyms": ["coins", "quarters", "pennies", "bills", "currency"]},
      {"text": "Trading cards", "points": 22, "synonyms": ["cards", "baseball cards", "pokemon", "sports cards", "trading cards"]},
      {"text": "Sneakers", "points": 16, "synonyms": ["shoes", "sneakers", "jordans", "kicks"]},
      {"text": "Stamps", "points": 12, "synonyms": ["stamps", "postage"]},
      {"text": "Vinyl records", "points": 10, "synonyms": ["records", "vinyl", "albums"]},
      {"text": "Books", "points": 8, "synonyms": ["books", "comics", "comic books"]},
      {"text": "Magnets", "points": 8, "synonyms": ["magnets", "shot glasses", "souvenirs", "funko pops", "watches"]}
    ]
  },
  {
    "question": "Name a household item people borrow and never give back.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Tools", "points": 30, "synonyms": ["tools", "hammer", "drill", "screwdriver", "wrench", "ladder"]},
      {"text": "Tupperware", "points": 24, "synonyms": ["tupperware", "containers", "bowls", "dishes", "pans"]},
      {"text": "Phone charger", "points": 16, "synonyms": ["charger", "cord", "cable"]},
      {"text": "Pens", "points": 10, "synonyms": ["pen", "pens", "scissors", "tape"]},
      {"text": "Lighters", "points": 8, "synonyms": ["lighter", "lighters", "bic"]},
      {"text": "Hoodies", "points": 6, "synonyms": ["clothes", "hoodie", "jacket", "shirt", "umbrella"]},
      {"text": "Books", "points": 6, "synonyms": ["book", "dvd", "video game", "sugar", "eggs"]}
    ]
  },
  {
    "question": "Name something you might do while waiting in a long line.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Look at your phone", "points": 48, "synonyms": ["phone", "text", "scroll", "games", "social media", "tiktok"]},
      {"text": "People watch", "points": 16, "synonyms": ["people watch", "look around", "stare", "eavesdrop"]},
      {"text": "Listen to music", "points": 12, "synonyms": ["music", "podcast", "headphones", "airpods"]},
      {"text": "Complain", "points": 10, "synonyms": ["complain", "sigh", "tap foot", "check watch", "annoyed"]},
      {"text": "Chat with someone", "points": 8, "synonyms": ["talk", "chat", "small talk", "call someone"]},
      {"text": "Read", "points": 6, "synonyms": ["read", "magazines", "shop", "candy", "stretch"]}
    ]
  },
  {
    "question": "Name a food people love to dip in ranch dressing.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Chicken wings", "points": 34, "synonyms": ["wings", "chicken", "tenders", "nuggets", "buffalo wings"]},
      {"text": "Pizza", "points": 22, "synonyms": ["pizza", "crust"]},
      {"text": "Carrots", "points": 14, "synonyms": ["carrots", "baby carrots"]},
      {"text": "French fries", "points": 12, "synonyms": ["fries", "french fries", "tater tots", "onion rings"]},
      {"text": "Celery", "points": 8, "synonyms": ["celery", "veggies", "vegetables", "broccoli", "cucumbers"]},
      {"text": "Mozzarella sticks", "points": 6, "synonyms": ["mozzarella sticks", "cheese sticks", "jalapeno poppers", "fried pickles"]},
      {"text": "Chips", "points": 4, "synonyms": ["chips", "pretzels", "breadsticks", "salad"]}
    ]
  },
  {
    "question": "Name something people check before leaving the house.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Keys", "points": 24, "synonyms": ["keys", "car keys", "house keys"]},
      {"text": "Doors are locked", "points": 20, "synonyms": ["locks", "door", "locked", "garage", "windows"]},
      {"text": "Phone", "points": 16, "synonyms": ["phone", "cell phone"]},
      {"text": "Stove is off", "points": 14, "synonyms": ["stove", "oven", "appliances", "iron", "curling iron"]},
      {"text": "Wallet", "points": 10, "synonyms": ["wallet", "purse", "pockets", "id"]},
      {"text": "Lights are off", "points": 6, "synonyms": ["lights", "tv", "thermostat", "ac"]},
      {"text": "The weather", "points": 5, "synonyms": ["weather", "forecast", "rain", "temperature"]},
      {"text": "Their reflection", "points": 5, "synonyms": ["mirror", "hair", "outfit", "teeth", "zipper"]}
    ]
  },
  {
    "question": "Name a classic board game that can start a family argument.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Monopoly", "points": 50, "synonyms": ["monopoly"]},
      {"text": "Uno", "points": 18, "synonyms": ["uno", "card game"]},
      {"text": "Scrabble", "points": 10, "synonyms": ["scrabble", "words"]},
      {"text": "Sorry!", "points": 8, "synonyms": ["sorry", "trouble", "parcheesi"]},
      {"text": "Risk", "points": 6, "synonyms": ["risk", "catan", "settlers of catan"]},
      {"text": "Clue", "points": 4, "synonyms": ["clue", "pictionary", "taboo"]},
      {"text": "Life", "points": 4, "synonyms": ["life", "game of life"]}
    ]
  },
  {
    "question": "Name something you might see at a backyard barbecue.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Grill", "points": 30, "synonyms": ["grill", "bbq", "smoker", "charcoal", "propane"]},
      {"text": "Burgers", "points": 20, "synonyms": ["burgers", "hamburgers", "cheeseburgers", "ribs", "steaks"]},
      {"text": "Cooler of drinks", "points": 14, "synonyms": ["cooler", "beer", "drinks", "ice", "soda", "alcohol"]},
      {"text": "Hot dogs", "points": 12, "synonyms": ["hot dogs", "brats", "sausage", "chicken"]},
      {"text": "Lawn chairs", "points": 10, "synonyms": ["chairs", "table", "picnic table", "patio", "tent", "umbrella"]},
      {"text": "Cornhole", "points": 8, "synonyms": ["cornhole", "lawn games", "horseshoes", "pool", "speaker"]},
      {"text": "Mosquitoes", "points": 6, "synonyms": ["bugs", "flies", "mosquitoes", "citronella", "smoke"]}
    ]
  },
  {
    "question": "Name a reason someone might return an item to a store.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Wrong size", "points": 38, "synonyms": ["size", "doesnt fit", "too small", "too big", "tight", "loose"]},
      {"text": "Broken", "points": 24, "synonyms": ["broken", "damaged", "defective", "doesnt work", "ripped", "stained"]},
      {"text": "Changed their mind", "points": 14, "synonyms": ["changed mind", "didnt like it", "regret", "impulsive", "buyers remorse"]},
      {"text": "Unwanted gift", "points": 10, "synonyms": ["gift", "ugly", "didnt want it"]},
      {"text": "Found it cheaper elsewhere", "points": 6, "synonyms": ["cheaper", "price", "too expensive", "sale"]},
      {"text": "Duplicate", "points": 4, "synonyms": ["duplicate", "already have it", "got two"]},
      {"text": "Missing parts", "points": 4, "synonyms": ["missing", "wrong color", "wrong item", "expired"]}
    ]
  },
  {
    "question": "Name something you might keep in the glove compartment of your car.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Registration", "points": 28, "synonyms": ["registration", "papers", "documents", "manual", "owners manual"]},
      {"text": "Napkins", "points": 20, "synonyms": ["napkins", "tissues", "kleenex", "fast food napkins", "wipes"]},
      {"text": "Insurance card", "points": 16, "synonyms": ["insurance", "insurance card", "proof of insurance"]},
      {"text": "Flashlight", "points": 12, "synonyms": ["flashlight", "tire gauge", "tools", "knife", "first aid"]},
      {"text": "Sunglasses", "points": 10, "synonyms": ["sunglasses", "glasses", "shades"]},
      {"text": "Pen", "points": 8, "synonyms": ["pen", "pencil", "paper", "notepad", "receipts"]},
      {"text": "Phone charger", "points": 6, "synonyms": ["charger", "cord", "cable", "gum", "mints", "change"]}
    ]
  },
  {
    "question": "Name a popular ice cream flavor.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Chocolate", "points": 30, "synonyms": ["chocolate", "fudge", "brownie"]},
      {"text": "Vanilla", "points": 26, "synonyms": ["vanilla", "french vanilla"]},
      {"text": "Strawberry", "points": 14, "synonyms": ["strawberry", "berry"]},
      {"text": "Mint chocolate chip", "points": 11, "synonyms": ["mint", "mint chip", "mint chocolate"]},
      {"text": "Cookies and cream", "points": 9, "synonyms": ["oreo", "cookies and cream", "cookie dough"]},
      {"text": "Butter pecan", "points": 5, "synonyms": ["butter pecan", "pecan", "pistachio"]},
      {"text": "Rocky road", "points": 5, "synonyms": ["rocky road", "neapolitan", "coffee"]}
    ]
  },
  {
    "question": "Name something people do on a rainy Sunday afternoon.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Watch movies", "points": 38, "synonyms": ["movies", "tv", "netflix", "binge watch", "couch", "shows"]},
      {"text": "Take a nap", "points": 24, "synonyms": ["nap", "sleep", "stay in bed", "relax", "rest"]},
      {"text": "Read a book", "points": 12, "synonyms": ["read", "book", "magazine"]},
      {"text": "Play video games", "points": 10, "synonyms": ["video games", "gaming", "xbox", "playstation"]},
      {"text": "Cook", "points": 8, "synonyms": ["cook", "bake", "soup", "meal prep"]},
      {"text": "Clean", "points": 4, "synonyms": ["clean", "laundry", "chores", "organize"]},
      {"text": "Play board games", "points": 4, "synonyms": ["board games", "puzzles", "cards"]}
    ]
  },
  {
    "question": "Name a famous superhero.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Superman", "points": 28, "synonyms": ["superman", "clark kent"]},
      {"text": "Batman", "points": 26, "synonyms": ["batman", "bruce wayne"]},
      {"text": "Spider-Man", "points": 20, "synonyms": ["spiderman", "spider-man", "peter parker"]},
      {"text": "Iron Man", "points": 10, "synonyms": ["iron man", "ironman", "tony stark"]},
      {"text": "Wonder Woman", "points": 7, "synonyms": ["wonder woman", "diana"]},
      {"text": "Captain America", "points": 5, "synonyms": ["captain america", "steve rogers", "thor", "flash"]},
      {"text": "Hulk", "points": 4, "synonyms": ["hulk", "incredible hulk", "wolverine"]}
    ]
  },
  {
    "question": "Name something you might see in a dentist's waiting room.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Old magazines", "points": 36, "synonyms": ["magazines", "books", "newspapers", "reading"]},
      {"text": "TV", "points": 22, "synonyms": ["tv", "television", "screen"]},
      {"text": "Fish tank", "points": 16, "synonyms": ["fish tank", "aquarium", "fish"]},
      {"text": "Kids' toys", "points": 10, "synonyms": ["toys", "kids area", "blocks", "bead maze"]},
      {"text": "Posters of teeth", "points": 8, "synonyms": ["posters", "teeth", "diagrams", "brochures", "flyers"]},
      {"text": "Receptionist", "points": 4, "synonyms": ["receptionist", "front desk", "chairs"]},
      {"text": "Clipboards", "points": 4, "synonyms": ["clipboard", "clipboards", "forms", "paperwork"]}
    ]
  },
  {
    "question": "Name a common New Year's resolution.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Lose weight", "points": 32, "synonyms": ["lose weight", "diet", "get in shape"]},
      {"text": "Exercise more", "points": 18, "synonyms": ["gym", "work out", "exercise", "fitness", "run"]},
      {"text": "Save money", "points": 18, "synonyms": ["save money", "budget", "pay off debt", "finances"]},
      {"text": "Eat healthier", "points": 12, "synonyms": ["eat healthy", "healthy", "cook more", "cut sugar", "drink water"]},
      {"text": "Quit smoking", "points": 8, "synonyms": ["quit smoking", "vaping", "cigarettes"]},
      {"text": "Drink less alcohol", "points": 6, "synonyms": ["stop drinking", "dry january", "less alcohol"]},
      {"text": "Travel more", "points": 6, "synonyms": ["travel", "vacation", "trips", "read", "learn"]}
    ]
  },
  {
    "question": "Name something people put on a hot dog.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Mustard", "points": 34, "synonyms": ["mustard", "yellow mustard", "spicy mustard"]},
      {"text": "Ketchup", "points": 28, "synonyms": ["ketchup", "catsup"]},
      {"text": "Relish", "points": 14, "synonyms": ["relish", "pickles"]},
      {"text": "Onions", "points": 9, "synonyms": ["onions", "chopped onions"]},
      {"text": "Chili", "points": 6, "synonyms": ["chili", "chili dog"]},
      {"text": "Cheese", "points": 5, "synonyms": ["cheese", "cheddar", "nacho cheese"]},
      {"text": "Sauerkraut", "points": 4, "synonyms": ["sauerkraut", "kraut", "jalapenos", "bacon", "mayo"]}
    ]
  },
  {
    "question": "Name a sound that is guaranteed to wake you up from a deep sleep.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Alarm clock", "points": 34, "synonyms": ["alarm", "phone", "ringtone", "text", "call"]},
      {"text": "Dog barking", "points": 20, "synonyms": ["dog", "barking", "cat", "pet"]},
      {"text": "Smoke detector", "points": 14, "synonyms": ["smoke alarm", "fire alarm", "siren", "beep", "chirp"]},
      {"text": "Baby crying", "points": 12, "synonyms": ["baby", "crying", "kid", "child"]},
      {"text": "Thunder", "points": 8, "synonyms": ["thunder", "lightning", "storm", "rain"]},
      {"text": "Glass breaking", "points": 6, "synonyms": ["glass", "bang", "crash", "doorbell", "knocking", "snoring"]},
      {"text": "Pet throwing up", "points": 6, "synonyms": ["throwing up", "puking", "retching", "dog puking"]}
    ]
  },
  {
    "question": "Name something you might bring to the beach.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Towel", "points": 30, "synonyms": ["towel", "beach towel", "blanket"]},
      {"text": "Sunscreen", "points": 24, "synonyms": ["sunscreen", "sunblock", "lotion", "spf"]},
      {"text": "Umbrella", "points": 14, "synonyms": ["umbrella", "tent", "shade", "canopy"]},
      {"text": "Cooler", "points": 12, "synonyms": ["cooler", "drinks", "water", "snacks", "beer"]},
      {"text": "Beach chair", "points": 10, "synonyms": ["chair", "chairs", "lounge chair"]},
      {"text": "Sunglasses", "points": 6, "synonyms": ["sunglasses", "shades"]},
      {"text": "Hat", "points": 4, "synonyms": ["hat", "flip flops", "sandals"]}
    ]
  },
  {
    "question": "Name a reason someone might get a speeding ticket.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Running late", "points": 40, "synonyms": ["late", "late for work", "rushing", "in a hurry", "overslept"]},
      {"text": "Not paying attention", "points": 20, "synonyms": ["not paying attention", "distracted", "missed sign", "speed trap"]},
      {"text": "Bathroom emergency", "points": 16, "synonyms": ["bathroom", "pee", "poop", "stomach", "restroom"]},
      {"text": "Medical emergency", "points": 12, "synonyms": ["emergency", "hospital", "baby", "labor", "sick", "family emergency"]},
      {"text": "Showing off", "points": 6, "synonyms": ["showing off", "fast car", "racing", "sports car", "new car"]},
      {"text": "Going with the flow of traffic", "points": 6, "synonyms": ["traffic", "passing", "highway", "downhill"]}
    ]
  },
  {
    "question": "Name something people do at a wedding reception.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Dance", "points": 36, "synonyms": ["dance", "dancing", "cha cha slide", "first dance"]},
      {"text": "Hit the open bar", "points": 24, "synonyms": ["open bar", "alcohol", "champagne", "toast", "get drunk", "drink"]},
      {"text": "Eat dinner", "points": 14, "synonyms": ["dinner", "buffet", "eat", "food"]},
      {"text": "Take photos", "points": 8, "synonyms": ["photos", "pictures", "photo booth", "selfies"]},
      {"text": "Eat cake", "points": 8, "synonyms": ["cake", "wedding cake", "dessert"]},
      {"text": "Give speeches", "points": 6, "synonyms": ["speech", "toast", "best man", "cry"]},
      {"text": "Catch the bouquet", "points": 4, "synonyms": ["bouquet", "garter", "mingle", "chat"]}
    ]
  },
  {
    "question": "Name a common phobia or fear.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Spiders", "points": 30, "synonyms": ["spiders", "bugs", "insects", "arachnophobia", "roaches"]},
      {"text": "Heights", "points": 24, "synonyms": ["heights", "falling", "high places"]},
      {"text": "Snakes", "points": 16, "synonyms": ["snakes", "reptiles"]},
      {"text": "Public speaking", "points": 10, "synonyms": ["public speaking", "crowds", "stage fright", "speeches"]},
      {"text": "Tight spaces", "points": 9, "synonyms": ["claustrophobia", "tight spaces", "small spaces", "elevators"]},
      {"text": "Flying", "points": 6, "synonyms": ["flying", "airplanes", "planes"]},
      {"text": "Needles", "points": 5, "synonyms": ["needles", "shots", "injections"]}
    ]
  },
  {
    "question": "Name something you might find in a junk drawer.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Batteries", "points": 28, "synonyms": ["batteries", "aa", "aaa"]},
      {"text": "Pens", "points": 20, "synonyms": ["pens", "pencils", "markers", "sharpie"]},
      {"text": "Tape", "points": 14, "synonyms": ["tape", "scotch tape", "glue", "super glue"]},
      {"text": "Random keys", "points": 12, "synonyms": ["keys", "spare keys"]},
      {"text": "Scissors", "points": 10, "synonyms": ["scissors", "tools", "screwdriver", "allen wrench", "measuring tape"]},
      {"text": "Rubber bands", "points": 8, "synonyms": ["rubber bands", "paperclips", "twist ties"]},
      {"text": "Takeout menus", "points": 8, "synonyms": ["menus", "coupons", "receipts", "sauce packets", "cords", "matches"]}
    ]
  },
  {
    "question": "Name a classic breakfast food.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Eggs", "points": 30, "synonyms": ["eggs", "scrambled", "omelet", "fried eggs"]},
      {"text": "Bacon", "points": 20, "synonyms": ["bacon", "ham"]},
      {"text": "Pancakes", "points": 14, "synonyms": ["pancakes", "french toast", "flapjacks"]},
      {"text": "Sausage", "points": 12, "synonyms": ["sausage", "sausage links", "patties"]},
      {"text": "Waffles", "points": 8, "synonyms": ["waffles", "belgian waffle"]},
      {"text": "Toast", "points": 6, "synonyms": ["toast", "bagel", "english muffin", "bread"]},
      {"text": "Cereal", "points": 5, "synonyms": ["cereal", "oatmeal", "granola"]},
      {"text": "Hash browns", "points": 5, "synonyms": ["hash browns", "potatoes", "home fries", "grits"]}
    ]
  },
  {
    "question": "Name something people do when they get stuck in traffic.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Listen to music", "points": 32, "synonyms": ["music", "radio", "sing", "podcast", "audiobook"]},
      {"text": "Check their phone", "points": 24, "synonyms": ["phone", "text", "scroll", "gps", "maps", "waze", "call"]},
      {"text": "Road rage", "points": 18, "synonyms": ["yell", "curse", "swear", "road rage", "honk", "complain"]},
      {"text": "Eat a snack", "points": 10, "synonyms": ["eat", "snack", "coffee", "drink"]},
      {"text": "Look at other drivers", "points": 8, "synonyms": ["people watch", "stare", "look around", "change lanes"]},
      {"text": "Fix hair", "points": 4, "synonyms": ["hair", "mirror", "pick nose", "daydream"]},
      {"text": "Put on makeup", "points": 4, "synonyms": ["makeup", "lipstick", "mascara"]}
    ]
  },
  {
    "question": "Name a popular fast-food restaurant.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "McDonald's", "points": 40, "synonyms": ["mcdonalds", "mickey ds"]},
      {"text": "Chick-fil-A", "points": 20, "synonyms": ["chickfila", "chick-fil-a", "chick fil a"]},
      {"text": "Wendy's", "points": 12, "synonyms": ["wendys"]},
      {"text": "Burger King", "points": 10, "synonyms": ["burger king", "bk"]},
      {"text": "Taco Bell", "points": 9, "synonyms": ["taco bell"]},
      {"text": "Subway", "points": 5, "synonyms": ["subway", "chipotle"]},
      {"text": "KFC", "points": 4, "synonyms": ["kfc", "popeyes", "fried chicken"]}
    ]
  },
  {
    "question": "Name something you might buy at a hardware store.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Tools", "points": 30, "synonyms": ["tools", "hammer", "drill", "screwdriver", "wrench", "saw"]},
      {"text": "Paint", "points": 22, "synonyms": ["paint", "brushes", "rollers", "primer", "stain"]},
      {"text": "Nails", "points": 14, "synonyms": ["nails", "finishing nails"]},
      {"text": "Lumber", "points": 12, "synonyms": ["wood", "lumber", "plywood", "2x4"]},
      {"text": "Lightbulbs", "points": 8, "synonyms": ["lightbulbs", "bulbs", "batteries", "extension cord", "tape"]},
      {"text": "Screws", "points": 8, "synonyms": ["screws", "bolts", "nuts", "hardware"]},
      {"text": "Plants", "points": 6, "synonyms": ["plants", "soil", "mulch", "flowers", "lawnmower", "hose"]}
    ]
  },
  {
    "question": "Name a reason someone might cancel plans at the last minute.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Feeling sick", "points": 36, "synonyms": ["sick", "ill", "headache", "migraine", "stomach", "covid"]},
      {"text": "Too tired", "points": 24, "synonyms": ["tired", "exhausted", "lazy", "dont feel like it", "want to stay home", "introvert"]},
      {"text": "Stuck at work", "points": 14, "synonyms": ["work", "boss", "overtime", "meeting", "deadline"]},
      {"text": "Family emergency", "points": 10, "synonyms": ["emergency", "family", "kids", "babysitter", "pet"]},
      {"text": "Bad weather", "points": 8, "synonyms": ["weather", "rain", "snow", "storm"]},
      {"text": "Car trouble", "points": 4, "synonyms": ["car trouble", "flat tire", "traffic"]},
      {"text": "Broke", "points": 4, "synonyms": ["no money", "broke", "forgot"]}
    ]
  },
  {
    "question": "Name something you might hear at a sports stadium.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Cheering", "points": 32, "synonyms": ["cheering", "screaming", "yelling", "crowd", "roar"]},
      {"text": "Music", "points": 18, "synonyms": ["music", "organ", "chants", "defense", "national anthem", "songs"]},
      {"text": "Vendors yelling", "points": 16, "synonyms": ["vendors", "beer", "hot dogs", "peanuts", "popcorn", "cold beer"]},
      {"text": "Ref's whistle", "points": 12, "synonyms": ["whistle", "buzzer", "horn", "referee"]},
      {"text": "Announcer", "points": 8, "synonyms": ["announcer", "pa", "speaker", "play by play"]},
      {"text": "Booing", "points": 8, "synonyms": ["booing", "boos"]},
      {"text": "Cursing", "points": 6, "synonyms": ["cursing", "swearing", "trash talk", "heckling", "you suck"]}
    ]
  },
  {
    "question": "Name a fruit that is commonly put in a smoothie.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Banana", "points": 32, "synonyms": ["banana", "bananas"]},
      {"text": "Strawberry", "points": 28, "synonyms": ["strawberry", "strawberries"]},
      {"text": "Blueberry", "points": 14, "synonyms": ["blueberry", "blueberries", "berries"]},
      {"text": "Mango", "points": 10, "synonyms": ["mango", "mangoes"]},
      {"text": "Pineapple", "points": 7, "synonyms": ["pineapple"]},
      {"text": "Raspberry", "points": 5, "synonyms": ["raspberry", "raspberries", "acai"]},
      {"text": "Peach", "points": 4, "synonyms": ["peach", "peaches", "apple", "orange"]}
    ]
  },
  {
    "question": "Name something people do to cool down on a hot summer day.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Go swimming", "points": 36, "synonyms": ["swim", "swimming", "pool", "beach", "ocean", "lake", "sprinkler"]},
      {"text": "Turn on the AC", "points": 24, "synonyms": ["ac", "air conditioning", "stay inside"]},
      {"text": "Drink cold water", "points": 16, "synonyms": ["water", "cold drink", "lemonade", "iced tea", "beer", "iced coffee"]},
      {"text": "Eat ice cream", "points": 10, "synonyms": ["ice cream", "popsicle", "italian ice", "slushie", "snow cone"]},
      {"text": "Take a cold shower", "points": 6, "synonyms": ["shower", "cold shower", "bath"]},
      {"text": "Sit in the shade", "points": 4, "synonyms": ["shade", "tree", "wet towel", "wear shorts"]},
      {"text": "Turn on a fan", "points": 4, "synonyms": ["fan", "ceiling fan", "box fan"]}
    ]
  },
  {
    "question": "Name a classic cartoon character.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Mickey Mouse", "points": 30, "synonyms": ["mickey", "mickey mouse", "minnie"]},
      {"text": "Bugs Bunny", "points": 24, "synonyms": ["bugs", "bugs bunny", "looney tunes"]},
      {"text": "SpongeBob SquarePants", "points": 18, "synonyms": ["spongebob", "patrick"]},
      {"text": "Scooby-Doo", "points": 10, "synonyms": ["scooby", "scooby doo", "shaggy"]},
      {"text": "Tom and Jerry", "points": 8, "synonyms": ["tom", "jerry", "tom and jerry"]},
      {"text": "Homer Simpson", "points": 6, "synonyms": ["homer", "bart", "simpsons"]},
      {"text": "Donald Duck", "points": 4, "synonyms": ["donald duck", "daffy duck", "popeye"]}
    ]
  },
  {
    "question": "Name something you might find in a hotel room besides a bed.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "TV", "points": 30, "synonyms": ["tv", "television", "remote"]},
      {"text": "Coffee maker", "points": 18, "synonyms": ["coffee maker", "keurig", "microwave", "ice bucket"]},
      {"text": "Towels", "points": 16, "synonyms": ["towels", "shampoo", "soap", "hair dryer", "robe"]},
      {"text": "Desk", "points": 12, "synonyms": ["desk", "chair", "lamp", "phone", "alarm clock"]},
      {"text": "Mini fridge", "points": 10, "synonyms": ["fridge", "mini fridge", "mini bar"]},
      {"text": "Bible", "points": 8, "synonyms": ["bible", "book", "notepad", "pen", "menu"]},
      {"text": "Iron", "points": 6, "synonyms": ["iron", "ironing board", "safe", "hangers", "closet", "mirror"]}
    ]
  },
  {
    "question": "Name a reason someone might stay up past midnight.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Watching TV", "points": 30, "synonyms": ["tv", "netflix", "movie", "show", "binge"]},
      {"text": "Partying", "points": 24, "synonyms": ["party", "bar", "club", "friends", "drinking", "new years"]},
      {"text": "Scrolling on their phone", "points": 18, "synonyms": ["phone", "tiktok", "social media", "youtube", "scrolling"]},
      {"text": "Playing video games", "points": 12, "synonyms": ["video games", "gaming", "xbox", "playstation", "pc"]},
      {"text": "Working", "points": 10, "synonyms": ["work", "studying", "homework", "cramming", "night shift"]},
      {"text": "Insomnia", "points": 6, "synonyms": ["insomnia", "cant sleep", "overthinking", "stress", "baby crying"]}
    ]
  },
  {
    "question": "Name something people do right before taking a group photo.",
    "category": "Everyday Classics",
    "answers": [
      {"text": "Say 'Cheese!'", "points": 34, "synonyms": ["cheese", "say cheese", "smile"]},
      {"text": "Fix their hair", "points": 22, "synonyms": ["hair", "fix hair", "makeup", "glasses"]},
      {"text": "Squeeze together", "points": 18, "synonyms": ["squeeze", "move closer", "huddle", "put arms around", "tall in back"]},
      {"text": "Strike a pose", "points": 10, "synonyms": ["pose", "suck in", "peace sign", "duck face", "angle"]},
      {"text": "Put down their drinks", "points": 8, "synonyms": ["drinks", "hide drinks", "put down cups", "put away bags"]},
      {"text": "Set the timer", "points": 4, "synonyms": ["timer", "countdown", "1 2 3", "ask stranger", "flash"]},
      {"text": "Fix their clothes", "points": 4, "synonyms": ["clothes", "outfit", "shirt"]}
    ]
  },
  // === 101-125: Hypotheticals & Chaos ===
  {
    "question": "Name the first thing people would buy if they won $10 million.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "A house", "points": 38, "synonyms": ["house", "mansion", "home", "real estate", "property", "estate", "villa"]},
      {"text": "A new car", "points": 24, "synonyms": ["car", "sports car", "lambo", "ferrari", "truck", "vehicle", "luxury car", "dream car"]},
      {"text": "Pay off debt", "points": 16, "synonyms": ["debt", "bills", "student loans", "mortgage", "loans", "credit cards", "pay off debt"]},
      {"text": "A vacation", "points": 10, "synonyms": ["vacation", "trip", "travel", "flight", "island", "cruise", "yacht", "jet"]},
      {"text": "Investments", "points": 7, "synonyms": ["stocks", "invest", "investments", "savings", "crypto", "business", "gold"]},
      {"text": "Gifts for family", "points": 5, "synonyms": ["family", "mom", "parents", "gifts", "charity", "donate", "help family"]}
    ]
  },
  {
    "question": "Name something you'd grab first if a zombie apocalypse started right now.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Gun", "points": 26, "synonyms": ["gun", "weapon", "rifle", "pistol", "shotgun", "ammo"]},
      {"text": "Food", "points": 16, "synonyms": ["food", "snacks", "canned food", "groceries", "supplies"]},
      {"text": "Water", "points": 14, "synonyms": ["water", "water bottle", "drinks"]},
      {"text": "Phone", "points": 12, "synonyms": ["phone", "cell phone", "charger", "power bank", "radio"]},
      {"text": "Car keys", "points": 10, "synonyms": ["keys", "car", "truck", "gas", "vehicle"]},
      {"text": "Knife", "points": 8, "synonyms": ["knife", "bat", "baseball bat", "sword", "machete", "axe"]},
      {"text": "Pets", "points": 8, "synonyms": ["dog", "cat", "pet", "pets", "family", "kids"]},
      {"text": "First aid kit", "points": 6, "synonyms": ["first aid", "meds", "medicine", "backpack", "flashlight"]}
    ]
  },
  {
    "question": "Name a superpower people would definitely abuse.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Invisibility", "points": 35, "synonyms": ["invisible", "invisibility", "turn invisible", "unseen"]},
      {"text": "Mind reading", "points": 25, "synonyms": ["read minds", "mind reading", "telepathy", "thoughts"]},
      {"text": "Stopping time", "points": 18, "synonyms": ["stop time", "freeze time", "time travel", "control time", "pause time"]},
      {"text": "Teleportation", "points": 10, "synonyms": ["teleport", "teleportation", "blink", "instant travel"]},
      {"text": "Mind control", "points": 7, "synonyms": ["mind control", "hypnosis", "persuasion", "control people"]},
      {"text": "X-ray vision", "points": 5, "synonyms": ["x-ray", "xray", "see through walls", "see through clothes"]}
    ]
  },
  {
    "question": "Name something you'd do if you were invisible for 24 hours.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Rob a bank", "points": 34, "synonyms": ["rob a bank", "steal", "money", "cash", "bank", "free stuff", "shoplift"]},
      {"text": "Spy on people", "points": 24, "synonyms": ["spy", "eavesdrop", "listen", "follow", "stalk", "snoop", "secrets"]},
      {"text": "Sneak onto a plane", "points": 16, "synonyms": ["plane", "travel", "concert", "movie", "vip", "backstage", "area 51", "white house"]},
      {"text": "Prank people", "points": 12, "synonyms": ["prank", "scare", "haunt", "ghost", "mess with people", "trip people"]},
      {"text": "Sneak into a celebrity's house", "points": 8, "synonyms": ["celebrity", "mansion", "famous", "crush", "ex"]},
      {"text": "Walk around naked", "points": 6, "synonyms": ["naked", "nude", "no clothes", "streak"]}
    ]
  },
  {
    "question": "Name a celebrity or historical figure people would want to have dinner with.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Barack Obama", "points": 24, "synonyms": ["obama", "barack obama", "michelle obama", "president"]},
      {"text": "Jesus", "points": 20, "synonyms": ["jesus", "god", "buddha", "moses"]},
      {"text": "Taylor Swift", "points": 14, "synonyms": ["taylor swift", "swift"]},
      {"text": "Albert Einstein", "points": 12, "synonyms": ["einstein", "albert einstein", "tesla", "newton", "da vinci"]},
      {"text": "Beyoncé", "points": 10, "synonyms": ["beyonce", "rihanna", "drake", "michael jackson", "elvis"]},
      {"text": "Michael Jordan", "points": 8, "synonyms": ["michael jordan", "jordan", "lebron", "kobe", "tom brady", "muhammad ali"]},
      {"text": "Marilyn Monroe", "points": 6, "synonyms": ["marilyn monroe", "monroe", "oprah", "keanu reeves"]},
      {"text": "Martin Luther King Jr.", "points": 6, "synonyms": ["mlk", "martin luther king", "abraham lincoln"]}
    ]
  },
  {
    "question": "Name something you'd bring if you were stranded on a deserted island.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Knife", "points": 30, "synonyms": ["knife", "pocket knife", "machete", "axe", "tools", "swiss army knife"]},
      {"text": "Lighter", "points": 22, "synonyms": ["lighter", "matches", "fire", "flint", "fire starter"]},
      {"text": "Water", "points": 18, "synonyms": ["water", "filter", "lifestraw", "water bottle"]},
      {"text": "Phone", "points": 12, "synonyms": ["phone", "satellite phone", "radio", "gps", "flare gun"]},
      {"text": "Boat", "points": 8, "synonyms": ["boat", "raft", "kayak", "yacht", "helicopter"]},
      {"text": "Tent", "points": 6, "synonyms": ["tent", "tarp", "shelter", "hammock"]},
      {"text": "Blanket", "points": 4, "synonyms": ["blanket", "sleeping bag", "rope"]}
    ]
  },
  {
    "question": "Name a rule you'd make if you were President for a day.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "4-day workweek", "points": 32, "synonyms": ["4 day workweek", "four day", "holiday", "no work", "longer weekend", "day off", "fridays off"]},
      {"text": "No taxes", "points": 22, "synonyms": ["no taxes", "taxes", "lower taxes", "free money", "stimulus"]},
      {"text": "Free healthcare", "points": 12, "synonyms": ["healthcare", "free healthcare", "medical"]},
      {"text": "Lower gas prices", "points": 10, "synonyms": ["gas prices", "cheap gas", "fuel"]},
      {"text": "Free college", "points": 8, "synonyms": ["free college", "cancel student debt", "education", "student loans"]},
      {"text": "Lower grocery prices", "points": 6, "synonyms": ["groceries", "inflation", "rent", "cheaper housing", "free food"]},
      {"text": "Free naps", "points": 5, "synonyms": ["naps", "sleep", "no daylight saving", "start work later"]},
      {"text": "Harsher penalties for bad drivers", "points": 5, "synonyms": ["bad drivers", "traffic", "speed limits", "no speed limit"]}
    ]
  },
  {
    "question": "Name something people would do if they knew the world was ending tomorrow.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Spend time with family", "points": 34, "synonyms": ["family", "loved ones", "friends", "call mom", "hug", "say goodbye", "i love you"]},
      {"text": "Party and drink", "points": 18, "synonyms": ["drink", "party", "get drunk", "alcohol"]},
      {"text": "Have sex", "points": 16, "synonyms": ["sex", "hook up", "orgy", "make love", "sleep with crush"]},
      {"text": "Spend all their money", "points": 12, "synonyms": ["spend money", "max out cards", "shopping", "steal", "rob"]},
      {"text": "Eat everything", "points": 8, "synonyms": ["eat", "feast", "junk food", "buffet"]},
      {"text": "Pray", "points": 6, "synonyms": ["pray", "church", "god", "confess", "secrets", "apologize"]},
      {"text": "Travel", "points": 6, "synonyms": ["quit job", "skip work", "travel", "bucket list", "skydiving"]}
    ]
  },
  {
    "question": "Name a place you'd go if you could teleport anywhere right now.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Hawaii", "points": 30, "synonyms": ["beach", "hawaii", "caribbean", "bahamas", "maldives", "jamaica", "bora bora", "island"]},
      {"text": "Italy", "points": 18, "synonyms": ["italy", "rome", "europe", "greece", "spain"]},
      {"text": "Japan", "points": 14, "synonyms": ["japan", "tokyo", "asia", "thailand", "bali"]},
      {"text": "Home", "points": 10, "synonyms": ["home", "bed", "couch", "house", "family"]},
      {"text": "Paris", "points": 10, "synonyms": ["paris", "france", "london"]},
      {"text": "Las Vegas", "points": 8, "synonyms": ["vegas", "las vegas", "miami", "disney"]},
      {"text": "New York", "points": 5, "synonyms": ["new york", "nyc", "manhattan"]},
      {"text": "Inside a bank vault", "points": 5, "synonyms": ["bank", "vault", "bank vault", "area 51"]}
    ]
  },
  {
    "question": "Name something you'd tell your 18-year-old self if you had a time machine.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Buy Bitcoin", "points": 28, "synonyms": ["bitcoin", "crypto", "btc"]},
      {"text": "Don't date that ex", "points": 22, "synonyms": ["ex", "dump them", "dont date", "stay single", "heartbreak", "red flags"]},
      {"text": "Stop caring what people think", "points": 14, "synonyms": ["dont care", "confidence", "be yourself", "relax", "enjoy life", "have fun"]},
      {"text": "Invest early", "points": 12, "synonyms": ["invest", "apple", "amazon", "stocks", "lottery numbers", "save money"]},
      {"text": "Take care of your health", "points": 10, "synonyms": ["health", "work out", "sunscreen", "floss", "sleep", "drink less", "back"]},
      {"text": "Pick a different major", "points": 8, "synonyms": ["college", "major", "job", "career", "study", "work harder"]},
      {"text": "Spend more time with family", "points": 6, "synonyms": ["family", "parents", "grandparents", "travel", "take risks"]}
    ]
  },
  {
    "question": "Name an animal you'd least want to be locked in a room with.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Bear", "points": 28, "synonyms": ["bear", "grizzly", "polar bear"]},
      {"text": "Lion", "points": 18, "synonyms": ["lion", "big cat"]},
      {"text": "Venomous snake", "points": 16, "synonyms": ["snake", "cobra", "rattlesnake", "python", "anaconda"]},
      {"text": "Tiger", "points": 12, "synonyms": ["tiger", "panther", "leopard"]},
      {"text": "Skunk", "points": 10, "synonyms": ["skunk", "stinky"]},
      {"text": "Alligator", "points": 8, "synonyms": ["alligator", "gator", "crocodile", "croc", "hippo"]},
      {"text": "Spider", "points": 4, "synonyms": ["spider", "tarantula", "black widow"]},
      {"text": "Swarm of bees", "points": 4, "synonyms": ["bees", "wasps", "hornet"]}
    ]
  },
  {
    "question": "Name something people would do if they suddenly woke up as a billionaire.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Quit their job", "points": 38, "synonyms": ["quit", "quit job", "resign", "walk out", "retire", "call boss"]},
      {"text": "Buy a mansion", "points": 20, "synonyms": ["mansion", "house", "penthouse", "private jet", "yacht"]},
      {"text": "Travel the world", "points": 14, "synonyms": ["travel", "vacation", "first class", "fly", "trip"]},
      {"text": "Take care of family", "points": 12, "synonyms": ["family", "parents", "friends", "pay off", "give money", "charity"]},
      {"text": "Hire a chef", "points": 6, "synonyms": ["chef", "maid", "driver", "assistant", "security", "lawyer", "accountant"]},
      {"text": "Buy an island", "points": 5, "synonyms": ["island", "private island"]},
      {"text": "Go back to sleep", "points": 5, "synonyms": ["sleep", "nap", "relax", "disappear", "change number"]}
    ]
  },
  {
    "question": "Name a skill you'd instantly download into your brain Matrix-style.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Speaking every language", "points": 34, "synonyms": ["languages", "spanish", "french", "fluent", "bilingual", "multilingual"]},
      {"text": "Martial arts", "points": 22, "synonyms": ["kung fu", "karate", "martial arts", "fighting", "jiu jitsu", "boxing", "self defense"]},
      {"text": "Playing an instrument", "points": 16, "synonyms": ["piano", "guitar", "music", "instrument", "drums", "singing"]},
      {"text": "Coding", "points": 12, "synonyms": ["coding", "programming", "hacking", "computers", "tech", "math", "finance"]},
      {"text": "Cooking", "points": 8, "synonyms": ["cooking", "chef", "baking", "culinary"]},
      {"text": "Flying a plane", "points": 8, "synonyms": ["fly", "pilot", "plane", "helicopter", "aviation"]}
    ]
  },
  {
    "question": "Name something you'd do if you found a briefcase full of cash on the street.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Keep it", "points": 40, "synonyms": ["keep it", "take it", "grab it", "run", "hide it", "mine"]},
      {"text": "Look around for cameras", "points": 24, "synonyms": ["cameras", "prank", "look around", "trap", "check", "paranoia", "cartel"]},
      {"text": "Turn it in to the police", "points": 14, "synonyms": ["police", "cops", "turn it in", "return it", "lost and found"]},
      {"text": "Check for a tracker", "points": 10, "synonyms": ["tracker", "gps", "airtag", "dye pack", "fake money", "counterfeit"]},
      {"text": "Walk away", "points": 6, "synonyms": ["leave it", "walk away", "ignore it", "nothing", "dont touch"]},
      {"text": "Count it", "points": 6, "synonyms": ["count it", "spend it", "buy groceries", "split it"]}
    ]
  },
  {
    "question": "Name a movie or TV universe people would love to live in.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Harry Potter", "points": 34, "synonyms": ["harry potter", "hogwarts", "wizarding world", "magic"]},
      {"text": "Star Wars", "points": 22, "synonyms": ["star wars", "jedi", "galaxy"]},
      {"text": "Marvel", "points": 16, "synonyms": ["marvel", "mcu", "avengers", "superheroes", "dc"]},
      {"text": "Pokemon", "points": 12, "synonyms": ["pokemon", "anime", "naruto", "dragon ball"]},
      {"text": "Lord of the Rings", "points": 8, "synonyms": ["lord of the rings", "lotr", "middle earth", "shire", "hobbit"]},
      {"text": "Disney", "points": 4, "synonyms": ["disney", "pixar", "disney world"]},
      {"text": "Friends", "points": 4, "synonyms": ["friends", "sitcom", "seinfeld"]}
    ]
  },
  {
    "question": "Name something you'd ask a genie for with your first wish.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Unlimited money", "points": 40, "synonyms": ["money", "rich", "billionaire", "wealth", "cash", "unlimited money"]},
      {"text": "More wishes", "points": 24, "synonyms": ["more wishes", "infinite wishes", "unlimited wishes", "extra wishes"]},
      {"text": "Perfect health", "points": 14, "synonyms": ["health", "immortality", "cure", "healthy", "never get sick", "live forever"]},
      {"text": "World peace", "points": 8, "synonyms": ["world peace", "peace", "end hunger", "no war"]},
      {"text": "True love", "points": 8, "synonyms": ["love", "soulmate", "happiness", "happy", "family"]},
      {"text": "Superpowers", "points": 6, "synonyms": ["superpowers", "fly", "attractive", "skinny", "fit", "youth"]}
    ]
  },
  {
    "question": "Name a reason you'd immediately walk out of a haunted house.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Someone touches you", "points": 32, "synonyms": ["touched", "grabbed", "hands on me", "chased", "actor"]},
      {"text": "Clowns", "points": 18, "synonyms": ["clown", "clowns", "mask"]},
      {"text": "Pitch black", "points": 16, "synonyms": ["dark", "pitch black", "cant see", "strobe lights", "fog", "tight space"]},
      {"text": "Real ghost", "points": 12, "synonyms": ["real ghost", "ghost", "spirit", "door slams", "whisper", "haunted"]},
      {"text": "Chainsaw", "points": 10, "synonyms": ["chainsaw", "killer", "weapon"]},
      {"text": "Jump scares", "points": 6, "synonyms": ["jump scare", "loud", "screaming", "heart attack", "scared"]},
      {"text": "Peed my pants", "points": 6, "synonyms": ["peed", "pissed", "crying", "panic attack"]}
    ]
  },
  {
    "question": "Name something people would do if the internet permanently shut down tomorrow.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Panic", "points": 30, "synonyms": ["panic", "freak out", "cry", "lose their minds", "riot", "chaos"]},
      {"text": "Go outside", "points": 22, "synonyms": ["go outside", "walk", "nature", "park", "touch grass", "exercise"]},
      {"text": "Actually talk to people", "points": 14, "synonyms": ["talk", "socialize", "hang out", "visit friends", "call", "conversation"]},
      {"text": "Read books", "points": 12, "synonyms": ["read", "books", "library"]},
      {"text": "Withdraw cash from the bank", "points": 8, "synonyms": ["bank", "cash", "atm", "money", "stock up", "groceries"]},
      {"text": "Play board games", "points": 8, "synonyms": ["board games", "cards", "puzzles"]},
      {"text": "Restart the router anyway", "points": 6, "synonyms": ["restart router", "unplug router", "check wifi", "reset modem"]}
    ]
  },
  {
    "question": "Name a job you'd never do, even for $1 million a year.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Sewer cleaner", "points": 28, "synonyms": ["sewer", "porta potty", "poop", "plumber", "janitor", "trash", "garbage"]},
      {"text": "Skyscraper window washer", "points": 22, "synonyms": ["window washer", "heights", "tower climber", "construction", "roofer"]},
      {"text": "Deep-sea diver", "points": 14, "synonyms": ["diver", "underwater", "submarine", "oil rig"]},
      {"text": "Politician", "points": 10, "synonyms": ["politician", "president", "cop", "police", "prison guard", "soldier"]},
      {"text": "Surgeon", "points": 8, "synonyms": ["surgeon", "doctor"]},
      {"text": "Mortician", "points": 6, "synonyms": ["mortician", "coroner", "embalmer", "crime scene"]},
      {"text": "Miner", "points": 6, "synonyms": ["miner", "coal miner", "underground"]},
      {"text": "Exterminator", "points": 6, "synonyms": ["exterminator", "bugs", "spiders", "snake", "alligator", "pest control"]}
    ]
  },
  {
    "question": "Name something you'd do if you accidentally broke an expensive item in a store.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Walk away", "points": 38, "synonyms": ["walk away", "run", "leave", "flee", "bolt", "act natural", "pretend it wasnt me"]},
      {"text": "Put it back on the shelf", "points": 24, "synonyms": ["put it back", "hide it", "shelf", "fix it", "cover it up"]},
      {"text": "Tell an employee", "points": 18, "synonyms": ["tell someone", "employee", "manager", "apologize", "own up", "honest"]},
      {"text": "Offer to pay for it", "points": 10, "synonyms": ["pay", "buy it", "pay for it"]},
      {"text": "Blame someone else", "points": 6, "synonyms": ["blame", "kid", "friend", "was already broken"]},
      {"text": "Freeze in panic", "points": 4, "synonyms": ["freeze", "panic", "cry", "stare", "look around"]}
    ]
  },
  {
    "question": "Name a person you'd call first if you got arrested.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Mom", "points": 36, "synonyms": ["mom", "dad", "parents", "mother", "father"]},
      {"text": "Spouse", "points": 24, "synonyms": ["wife", "husband", "fiance", "fiancee", "girlfriend", "boyfriend", "partner"]},
      {"text": "Best friend", "points": 18, "synonyms": ["best friend", "friend", "bro", "homie", "buddy"]},
      {"text": "A lawyer", "points": 10, "synonyms": ["lawyer", "attorney", "saul"]},
      {"text": "Sibling", "points": 6, "synonyms": ["brother", "sister", "sibling"]},
      {"text": "Bail bondsman", "points": 6, "synonyms": ["bail", "bondsman", "boss", "rich uncle", "nobody"]}
    ]
  },
  {
    "question": "Name something you'd do if you swapped bodies with your partner for a day.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Check out their body", "points": 36, "synonyms": ["naked", "mirror", "boobs", "penis", "body", "touch", "pee standing up", "sex"]},
      {"text": "Read their texts", "points": 22, "synonyms": ["phone", "texts", "messages", "dms", "search history", "snoop"]},
      {"text": "Go to their job", "points": 16, "synonyms": ["work", "job", "office", "coworkers", "boss"]},
      {"text": "Go shopping", "points": 10, "synonyms": ["shop", "spend money", "buy stuff", "clothes", "try on clothes"]},
      {"text": "Work out", "points": 6, "synonyms": ["gym", "work out", "lift weights"]},
      {"text": "Eat whatever they want", "points": 5, "synonyms": ["eat", "food", "sleep"]},
      {"text": "Talk to their friends", "points": 5, "synonyms": ["friends", "family", "mom", "gossip", "prank"]}
    ]
  },
  {
    "question": "Name a place you'd hide if you were playing hide-and-seek for $100,000.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "In the woods", "points": 30, "synonyms": ["woods", "forest", "trees", "bushes", "mountains", "outside"]},
      {"text": "Attic", "points": 22, "synonyms": ["attic", "crawlspace", "basement", "ceiling", "vents", "roof"]},
      {"text": "Closet", "points": 14, "synonyms": ["closet", "laundry pile", "cabinet", "pantry"]},
      {"text": "Trunk of a car", "points": 12, "synonyms": ["car", "trunk", "garage", "shed", "dumpster"]},
      {"text": "A hotel", "points": 10, "synonyms": ["hotel", "airport", "another city", "another state", "friends house", "walmart"]},
      {"text": "Under a bed", "points": 6, "synonyms": ["under bed", "bed"]},
      {"text": "In plain sight", "points": 6, "synonyms": ["disguise", "plain sight", "crowd", "mall", "library"]}
    ]
  },
  {
    "question": "Name something you'd immediately quit doing if you never had to work again.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Setting an alarm clock", "points": 36, "synonyms": ["alarm", "waking up early", "alarm clock", "mornings", "6am"]},
      {"text": "Checking work emails", "points": 22, "synonyms": ["email", "emails", "slack", "teams", "zoom", "meetings", "linkedin"]},
      {"text": "Sitting in traffic", "points": 16, "synonyms": ["traffic", "commute", "driving", "rush hour", "train"]},
      {"text": "Cleaning", "points": 12, "synonyms": ["cleaning", "laundry", "dishes", "chores", "cooking", "grocery shopping"]},
      {"text": "Wearing business clothes", "points": 8, "synonyms": ["suits", "ties", "heels", "dress clothes", "uniform", "ironing", "pants"]},
      {"text": "Being nice to annoying people", "points": 6, "synonyms": ["fake nice", "small talk", "customers", "boss", "budgeting"]}
    ]
  },
  {
    "question": "Name a wild animal people wish they could keep as a pet.",
    "category": "Hypotheticals & Chaos",
    "answers": [
      {"text": "Lion", "points": 22, "synonyms": ["lion", "cub", "big cat"]},
      {"text": "Monkey", "points": 20, "synonyms": ["monkey", "chimp", "ape", "gorilla", "lemur"]},
      {"text": "Tiger", "points": 14, "synonyms": ["tiger", "cheetah", "panther"]},
      {"text": "Bear", "points": 12, "synonyms": ["bear", "grizzly", "koala"]},
      {"text": "Panda", "points": 10, "synonyms": ["panda", "red panda"]},
      {"text": "Wolf", "points": 8, "synonyms": ["wolf", "fox", "coyote"]},
      {"text": "Raccoon", "points": 8, "synonyms": ["raccoon", "otter", "squirrel", "capybara", "sloth", "penguin"]},
      {"text": "Elephant", "points": 6, "synonyms": ["elephant", "dolphin", "giraffe", "kangaroo", "deer", "owl"]}
    ]
  },
  // === 126-150: Modern Life & Pet Peeves ===
  {
    "question": "Name something people do on social media that makes you instantly unfollow them.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Constant political rants", "points": 32, "synonyms": ["politics", "political", "rants", "arguing", "opinions", "preaching"]},
      {"text": "Selling MLM products", "points": 20, "synonyms": ["mlm", "pyramid scheme", "selling", "spam", "promo", "crypto", "ads"]},
      {"text": "Posting way too much", "points": 16, "synonyms": ["posting too much", "selfies", "spamming", "stories", "attention seeking", "bragging"]},
      {"text": "Fishing for sympathy", "points": 12, "synonyms": ["vaguebooking", "vague", "drama", "complaining", "crying", "attention", "dm me", "negativity"]},
      {"text": "Oversharing their kids", "points": 8, "synonyms": ["kids", "baby", "children", "baby photos"]},
      {"text": "Oversharing their relationship", "points": 6, "synonyms": ["relationship", "pda", "couple", "tmi", "breakup"]},
      {"text": "Fake staged content", "points": 6, "synonyms": ["fake", "filters", "cringe", "pranks", "influencer", "gym selfies"]}
    ]
  },
  {
    "question": "Name a reason someone leaves a text message on 'Read.'",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Forgot to reply", "points": 34, "synonyms": ["forgot", "distracted", "replied in my head", "adhd", "later"]},
      {"text": "Busy at work", "points": 24, "synonyms": ["busy", "work", "driving", "meeting", "no time"]},
      {"text": "Ignoring you", "points": 18, "synonyms": ["ignoring", "mad", "annoyed", "dont like you", "ghosting", "avoiding"]},
      {"text": "Didn't know how to respond", "points": 10, "synonyms": ["nothing to say", "awkward", "end of conversation", "dry text", "thumbs up"]},
      {"text": "Opened it by accident", "points": 8, "synonyms": ["accident", "pocket", "clicked it", "curious"]},
      {"text": "Too tired", "points": 6, "synonyms": ["tired", "lazy", "social battery", "asleep", "drained"]}
    ]
  },
  {
    "question": "Name something people do on a plane that drives everyone crazy.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Take off their shoes", "points": 28, "synonyms": ["barefoot", "shoes off", "socks", "stinky feet", "feet"]},
      {"text": "Recline their seat all the way", "points": 22, "synonyms": ["recline", "lean back", "seat back"]},
      {"text": "Kick the back of your seat", "points": 16, "synonyms": ["kick", "kicking seat", "bumping seat", "kids kicking"]},
      {"text": "Play videos without headphones", "points": 12, "synonyms": ["no headphones", "loud", "speaker", "talking loud", "videos"]},
      {"text": "Hog the armrest", "points": 10, "synonyms": ["armrest", "manspreading", "elbow", "space", "overhead bin"]},
      {"text": "Stand up immediately on landing", "points": 6, "synonyms": ["stand up", "rush off", "crowding aisle"]},
      {"text": "Clap when the plane lands", "points": 6, "synonyms": ["clap", "clapping", "applause"]}
    ]
  },
  {
    "question": "Name a password people use way too often.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "123456", "points": 32, "synonyms": ["1234", "12345", "123456", "12345678", "numbers"]},
      {"text": "Password", "points": 26, "synonyms": ["password", "password1", "password123"]},
      {"text": "Their pet's name", "points": 14, "synonyms": ["pet", "dog", "cat", "dogs name"]},
      {"text": "Their birthday", "points": 10, "synonyms": ["birthday", "dob", "anniversary", "year"]},
      {"text": "Their kids' names", "points": 8, "synonyms": ["kids", "kids names", "childs name", "family name"]},
      {"text": "Qwerty", "points": 6, "synonyms": ["qwerty", "asdf", "abc123", "keyboard"]},
      {"text": "Iloveyou", "points": 4, "synonyms": ["iloveyou", "love", "sports", "team", "welcome", "letmein", "admin"]}
    ]
  },
  {
    "question": "Name something people lie about in their group chat.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "'On my way!' (Still at home)", "points": 40, "synonyms": ["omw", "on my way", "leaving now", "almost there", "5 minutes", "running late"]},
      {"text": "Why they're canceling plans", "points": 24, "synonyms": ["canceling", "flaking", "sick", "busy", "excuse", "tired"]},
      {"text": "Not seeing the message", "points": 14, "synonyms": ["didnt see", "missed it", "just saw this", "phone died", "muted"]},
      {"text": "Laughing ('LOL' with a straight face)", "points": 10, "synonyms": ["lol", "lmao", "funny", "laughing", "dying"]},
      {"text": "Being 'totally fine' after a breakup", "points": 7, "synonyms": ["fine", "over my ex", "not texting ex", "im fine"]},
      {"text": "Being down for a trip", "points": 5, "synonyms": ["trip", "vacation", "definitely going", "count me in"]}
    ]
  },
  {
    "question": "Name a habit of a terrible roommate.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Never washing dishes", "points": 32, "synonyms": ["dishes", "sink", "messy", "dirty", "never cleans", "trash", "slob"]},
      {"text": "Eating your food", "points": 22, "synonyms": ["food", "stealing food", "fridge", "groceries", "eating my stuff"]},
      {"text": "Being loud late at night", "points": 16, "synonyms": ["loud", "noise", "music", "tv", "gaming", "parties", "yelling"]},
      {"text": "Paying rent late", "points": 12, "synonyms": ["rent", "bills", "money", "late", "broke", "utilities"]},
      {"text": "Always having guests over", "points": 10, "synonyms": ["guests", "boyfriend", "girlfriend", "partner", "people over", "sex"]},
      {"text": "Hogging the bathroom", "points": 8, "synonyms": ["bathroom", "toilet paper", "hair", "thermostat", "borrowing clothes"]}
    ]
  },
  {
    "question": "Name something that immediately gives you the 'ick' in public.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Being rude to servers", "points": 30, "synonyms": ["rude", "waiter", "server", "cashier", "karen", "yelling", "bad tipper"]},
      {"text": "Chewing loudly", "points": 20, "synonyms": ["chewing", "eating loud", "mouth open", "smacking", "slurping", "spitting"]},
      {"text": "Speakerphone in public", "points": 18, "synonyms": ["speakerphone", "facetime", "loud phone", "tiktok loud", "music"]},
      {"text": "Bad hygiene", "points": 12, "synonyms": ["smell", "bo", "stinky", "dirty", "greasy", "bad breath", "picking nose"]},
      {"text": "Too much PDA", "points": 10, "synonyms": ["pda", "making out", "kissing", "groping"]},
      {"text": "Littering", "points": 5, "synonyms": ["littering", "trash", "throwing trash"]},
      {"text": "Not returning a shopping cart", "points": 5, "synonyms": ["shopping cart", "leaving cart", "cart"]}
    ]
  },
  {
    "question": "Name a reason you might give a restaurant a 1-star review.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Terrible service", "points": 32, "synonyms": ["rude", "bad service", "waiter", "server", "slow", "ignored", "attitude"]},
      {"text": "Hair in the food", "points": 18, "synonyms": ["hair", "hair in food"]},
      {"text": "Cold or raw food", "points": 16, "synonyms": ["cold food", "raw", "undercooked", "burnt", "bad food", "food poisoning"]},
      {"text": "Bug in the food", "points": 10, "synonyms": ["bug", "roach", "fly", "unsanitary"]},
      {"text": "Way too long of a wait", "points": 10, "synonyms": ["wait", "slow", "hour", "reservation", "wrong order"]},
      {"text": "Overpriced", "points": 8, "synonyms": ["expensive", "overpriced", "fees", "rip off", "small portions", "bill"]},
      {"text": "Dirty bathroom", "points": 6, "synonyms": ["dirty bathroom", "sticky tables", "smell", "filthy"]}
    ]
  },
  {
    "question": "Name something people do at the gym that is super annoying.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Not wiping down equipment", "points": 28, "synonyms": ["sweat", "not wiping", "dirty", "hygiene", "clean"]},
      {"text": "Scrolling on a machine", "points": 24, "synonyms": ["phone", "texting", "hogging", "camping", "sitting", "scrolling"]},
      {"text": "Not re-racking weights", "points": 18, "synonyms": ["weights", "re-rack", "putting away", "dumbbells", "plates", "leaving weights"]},
      {"text": "Filming themselves", "points": 12, "synonyms": ["filming", "camera", "tripod", "tiktok", "influencer", "selfies"]},
      {"text": "Dropping weights loudly", "points": 8, "synonyms": ["grunting", "yelling", "dropping weights", "slamming", "loud"]},
      {"text": "Staring", "points": 6, "synonyms": ["staring", "creepy", "hitting on", "flirting"]},
      {"text": "Giving unsolicited advice", "points": 4, "synonyms": ["advice", "unsolicited advice", "correcting form"]}
    ]
  },
  {
    "question": "Name a subscription people forget they are still paying for.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Streaming service", "points": 36, "synonyms": ["netflix", "hulu", "disney", "hbo", "max", "paramount", "peacock", "streaming", "apple tv"]},
      {"text": "Gym membership", "points": 24, "synonyms": ["gym", "planet fitness", "fitness", "peloton"]},
      {"text": "Amazon Prime", "points": 14, "synonyms": ["amazon", "prime"]},
      {"text": "Music app", "points": 10, "synonyms": ["spotify", "apple music", "pandora", "siriusxm", "audible"]},
      {"text": "Free trial they forgot to cancel", "points": 10, "synonyms": ["free trial", "trial", "app", "icloud", "storage", "software"]},
      {"text": "Meal kit", "points": 6, "synonyms": ["hellofresh", "subscription box", "magazine", "newspaper"]}
    ]
  },
  {
    "question": "Name something drivers do on the highway that causes instant road rage.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Not using a turn signal", "points": 32, "synonyms": ["turn signal", "blinker", "cutting off", "merging", "swerving"]},
      {"text": "Driving slow in the left lane", "points": 26, "synonyms": ["left lane", "slow", "fast lane", "passing lane", "hogging"]},
      {"text": "Tailgating", "points": 18, "synonyms": ["tailgating", "riding bumper", "too close", "high beams"]},
      {"text": "Texting while driving", "points": 12, "synonyms": ["texting", "phone", "distracted", "swerving"]},
      {"text": "Speeding up when you try to pass", "points": 7, "synonyms": ["speeding up", "wont let you merge", "brake checking", "weaving"]},
      {"text": "Cutting in at the last second", "points": 5, "synonyms": ["exit", "last second", "cutting", "shoulder"]}
    ]
  },
  {
    "question": "Name an excuse people use on a Zoom or work video call.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "'Sorry, I was on mute'", "points": 34, "synonyms": ["mute", "muted", "mic", "audio", "cant hear"]},
      {"text": "'My Wi-Fi is acting up'", "points": 26, "synonyms": ["wifi", "internet", "lagging", "frozen", "connection", "glitching"]},
      {"text": "'My camera isn't working'", "points": 16, "synonyms": ["camera", "video", "off camera", "bandwidth"]},
      {"text": "'I have to jump to another call'", "points": 12, "synonyms": ["another call", "hard stop", "meeting", "gotta go", "drop off"]},
      {"text": "'Sorry, my dog is barking'", "points": 7, "synonyms": ["dog", "barking", "kid", "baby", "delivery", "doorbell", "background"]},
      {"text": "'Can you repeat that?'", "points": 5, "synonyms": ["repeat", "missed that", "cut out", "zoned out", "multitasking"]}
    ]
  },
  {
    "question": "Name something people do at a concert that ruins it for everyone else.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Hold their phone up recording", "points": 32, "synonyms": ["phone", "recording", "filming", "blocking view", "flash", "screen"]},
      {"text": "Talk loudly through the songs", "points": 22, "synonyms": ["talking", "chatting", "yelling", "screaming", "singing off key"]},
      {"text": "Get way too drunk", "points": 18, "synonyms": ["drunk", "spilling", "beer", "throwing up", "sloppy", "bumping"]},
      {"text": "Push to the front", "points": 12, "synonyms": ["pushing", "shoving", "cutting", "crowding", "moshing"]},
      {"text": "Sit on someone's shoulders", "points": 8, "synonyms": ["shoulders", "tall", "standing", "signs", "posters", "hats"]},
      {"text": "Vaping in your face", "points": 8, "synonyms": ["vaping", "smoking", "weed", "smoke"]}
    ]
  },
  {
    "question": "Name a reason someone might leave a bad tip—or no tip at all.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Rude server", "points": 38, "synonyms": ["rude", "bad service", "attitude", "mean", "ignored", "slow"]},
      {"text": "They're just cheap", "points": 24, "synonyms": ["cheap", "broke", "stingy", "no money", "bad tipper"]},
      {"text": "Counter self-service tip screen", "points": 16, "synonyms": ["ipad", "tablet", "counter", "takeout", "self service", "pickup", "tip fatigue"]},
      {"text": "Food was wrong", "points": 10, "synonyms": ["wrong order", "cold food", "bad food", "hair", "mess up"]},
      {"text": "Auto-gratuity already included", "points": 7, "synonyms": ["gratuity", "included", "service charge", "fee"]},
      {"text": "They're from another country", "points": 5, "synonyms": ["tourist", "foreign", "europe", "culture", "forgot"]}
    ]
  },
  {
    "question": "Name something people complain about every time they go to the airport.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Long TSA lines", "points": 32, "synonyms": ["tsa", "security", "lines", "taking off shoes", "wait"]},
      {"text": "Flight delays", "points": 26, "synonyms": ["delays", "delayed", "canceled", "cancelled", "waiting", "late"]},
      {"text": "Overpriced food", "points": 16, "synonyms": ["expensive", "food", "water", "drinks", "prices", "overpriced"]},
      {"text": "Lost luggage", "points": 10, "synonyms": ["luggage", "bags", "baggage", "lost bag", "bag fees"]},
      {"text": "No legroom", "points": 8, "synonyms": ["seats", "legroom", "small", "uncomfortable", "crowded"]},
      {"text": "Rude passengers", "points": 4, "synonyms": ["rude passengers", "people", "gate change"]},
      {"text": "Parking", "points": 4, "synonyms": ["parking", "traffic", "shuttle"]}
    ]
  },
  {
    "question": "Name a notification on your phone that instantly stresses you out.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Bank fraud alert", "points": 30, "synonyms": ["bank", "money", "overdraft", "fraud", "declined", "bill", "charge", "low balance"]},
      {"text": "'We need to talk' text", "points": 22, "synonyms": ["we need to talk", "partner", "ex", "long text", "call me"]},
      {"text": "Missed call from Mom", "points": 16, "synonyms": ["mom", "dad", "parents", "missed call", "family", "multiple calls"]},
      {"text": "Work email after hours", "points": 14, "synonyms": ["boss", "work", "email", "slack", "teams", "meeting"]},
      {"text": "Low battery", "points": 8, "synonyms": ["battery", "low battery", "dying", "storage full"]},
      {"text": "Flight delayed", "points": 6, "synonyms": ["flight delayed", "flight canceled", "airline"]},
      {"text": "Package missing", "points": 4, "synonyms": ["delivery", "package", "ring camera", "amber alert"]}
    ]
  },
  {
    "question": "Name something people do at a self-checkout that slows down the whole line.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Bring a full shopping cart", "points": 34, "synonyms": ["full cart", "too many items", "big cart", "groceries"]},
      {"text": "Can't find the produce code", "points": 24, "synonyms": ["produce", "barcode", "cant scan", "fruit", "veggies", "looking up"]},
      {"text": "Wait for an employee", "points": 16, "synonyms": ["employee", "help", "alcohol", "id", "unexpected item", "bagging area", "error"]},
      {"text": "Take forever to pay", "points": 12, "synonyms": ["coupons", "cash", "coins", "digging", "wallet", "card declined"]},
      {"text": "Bag everything super slowly", "points": 8, "synonyms": ["bagging", "slow", "reusable bags", "rearranging"]},
      {"text": "Talk on their phone", "points": 6, "synonyms": ["phone", "texting", "distracted", "kids scanning", "chatting"]}
    ]
  },
  {
    "question": "Name a phrase in a work email that actually means 'I'm annoyed with you.'",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "'Per my last email'", "points": 42, "synonyms": ["per my last email", "as stated", "previous email", "already sent"]},
      {"text": "'Just circling back'", "points": 20, "synonyms": ["circling back", "following up", "gentle reminder", "friendly reminder", "bumping"]},
      {"text": "'Hope this helps!'", "points": 14, "synonyms": ["hope this helps", "let me know if you have questions", "clarify"]},
      {"text": "'Moving forward...'", "points": 10, "synonyms": ["moving forward", "going forward", "in the future", "please note"]},
      {"text": "'Regards'", "points": 8, "synonyms": ["regards", "thanks", "best", "no exclamation", "sincerely"]},
      {"text": "'Just to confirm...'", "points": 6, "synonyms": ["confirm", "ccing", "boss", "looping in", "attached again", "not sure if you saw"]}
    ]
  },
  {
    "question": "Name something people do in a movie theater that should be illegal.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Talk during the movie", "points": 32, "synonyms": ["talk", "talking", "whispering", "commentary", "yelling"]},
      {"text": "Use their phone at full brightness", "points": 26, "synonyms": ["phone", "texting", "bright screen", "ringing", "scrolling", "calls"]},
      {"text": "Kick the back of your chair", "points": 16, "synonyms": ["kick", "kicking", "feet", "seat"]},
      {"text": "Bring a crying baby", "points": 10, "synonyms": ["baby", "kids", "crying", "children"]},
      {"text": "Chew loudly", "points": 8, "synonyms": ["chewing", "popcorn", "wrappers", "eating loud", "slurping"]},
      {"text": "Take off their shoes", "points": 4, "synonyms": ["shoes off", "bare feet", "stinky feet"]},
      {"text": "Sit in your assigned seat", "points": 4, "synonyms": ["wrong seat", "stolen seat", "my seat"]}
    ]
  },
  {
    "question": "Name a reason someone might mute a group chat.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Nonstop notifications", "points": 38, "synonyms": ["too many texts", "blowing up", "nonstop", "notifications", "buzzing", "spam"]},
      {"text": "At work", "points": 22, "synonyms": ["work", "meeting", "busy", "class", "studying"]},
      {"text": "Drama", "points": 16, "synonyms": ["annoying", "drama", "arguing", "fighting", "toxic", "politics"]},
      {"text": "Trying to sleep", "points": 12, "synonyms": ["sleep", "bed", "night", "nap", "late"]},
      {"text": "Topic doesn't involve them", "points": 7, "synonyms": ["dont care", "irrelevant", "not going", "boring", "family"]},
      {"text": "Too many memes", "points": 5, "synonyms": ["memes", "gifs", "reactions", "loved an image", "green bubble"]}
    ]
  },
  {
    "question": "Name something people do at a grocery store that is a major pet peeve.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Block the entire aisle", "points": 36, "synonyms": ["block aisle", "cart", "standing in the way", "middle of aisle", "chatting"]},
      {"text": "Not return their shopping cart", "points": 22, "synonyms": ["shopping cart", "parking lot", "leave cart", "cart return"]},
      {"text": "Walk super slowly", "points": 14, "synonyms": ["slow", "walking slow", "stopping", "cutting off"]},
      {"text": "Leave cold items on random shelves", "points": 12, "synonyms": ["cold items", "meat", "milk", "putting back", "melting", "abandon"]},
      {"text": "Bring 50 items to the express lane", "points": 8, "synonyms": ["express lane", "10 items", "15 items", "too many items", "cutting"]},
      {"text": "Eat food before paying", "points": 4, "synonyms": ["eating", "grapes", "samples", "grazing"]},
      {"text": "Touch all the produce", "points": 4, "synonyms": ["squeezing", "touching", "coughing", "produce"]}
    ]
  },
  {
    "question": "Name an app people open without even thinking about it.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Instagram", "points": 28, "synonyms": ["instagram", "ig", "insta"]},
      {"text": "TikTok", "points": 24, "synonyms": ["tiktok", "tik tok"]},
      {"text": "YouTube", "points": 14, "synonyms": ["youtube", "yt"]},
      {"text": "Messages", "points": 12, "synonyms": ["messages", "texts", "imessage", "whatsapp", "snapchat"]},
      {"text": "Facebook", "points": 8, "synonyms": ["facebook", "fb"]},
      {"text": "X (Twitter)", "points": 6, "synonyms": ["twitter", "x", "reddit"]},
      {"text": "Email", "points": 4, "synonyms": ["email", "gmail", "outlook"]},
      {"text": "Weather", "points": 4, "synonyms": ["weather", "maps", "spotify"]}
    ]
  },
  {
    "question": "Name something people get way too competitive about.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Board games", "points": 26, "synonyms": ["monopoly", "board games", "game night", "family feud"]},
      {"text": "Sports", "points": 22, "synonyms": ["sports", "fantasy football", "football", "golf", "bowling", "pickleball", "cornhole"]},
      {"text": "Video games", "points": 16, "synonyms": ["video games", "mario kart", "call of duty", "fifa", "madden", "gaming"]},
      {"text": "Driving in traffic", "points": 12, "synonyms": ["driving", "traffic", "merging", "racing", "parking"]},
      {"text": "Card games", "points": 10, "synonyms": ["uno", "spades", "cards", "poker"]},
      {"text": "Who is more tired", "points": 8, "synonyms": ["tired", "sleep", "busy", "work", "stress", "suffering"]},
      {"text": "Trivia", "points": 6, "synonyms": ["trivia", "wordle", "bar trivia", "drinking games", "beer pong"]}
    ]
  },
  {
    "question": "Name a reason someone might unfriend a family member on Facebook.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Political posts", "points": 44, "synonyms": ["politics", "political", "trump", "biden", "arguing", "rants"]},
      {"text": "Conspiracy theories", "points": 18, "synonyms": ["conspiracy", "fake news", "misinformation", "crazy", "memes"]},
      {"text": "Family drama", "points": 16, "synonyms": ["drama", "fight", "feud", "gossip", "toxic", "rude"]},
      {"text": "Embarrassing comments", "points": 10, "synonyms": ["comments", "embarrassing", "judging", "nosy", "tmi"]},
      {"text": "Selling MLM products", "points": 7, "synonyms": ["mlm", "selling", "spam", "game invites", "candy crush"]},
      {"text": "Don't actually talk to them", "points": 5, "synonyms": ["dont talk", "distant", "stranger"]}
    ]
  },
  {
    "question": "Name something people say 'I'll do it tomorrow' about every single day.",
    "category": "Modern Life & Pet Peeves",
    "answers": [
      {"text": "Going to the gym", "points": 32, "synonyms": ["gym", "work out", "exercise", "diet", "run", "lose weight"]},
      {"text": "Laundry", "points": 22, "synonyms": ["laundry", "folding", "clothes", "ironing"]},
      {"text": "Cleaning", "points": 14, "synonyms": ["cleaning", "vacuuming", "organizing", "chores", "car wash"]},
      {"text": "Washing dishes", "points": 10, "synonyms": ["dishes", "washing dishes", "sink"]},
      {"text": "Going to bed early", "points": 8, "synonyms": ["sleep", "bed early", "nap"]},
      {"text": "Calling someone back", "points": 6, "synonyms": ["call back", "text back", "email", "doctor", "dentist", "appointment"]},
      {"text": "Taxes", "points": 4, "synonyms": ["taxes", "bills", "errands", "oil change", "returns"]},
      {"text": "Studying", "points": 4, "synonyms": ["homework", "studying", "reading"]}
    ]
  },
// === 151-175: Christmas & Holidays ===
  {
    "question": "Name a classic Christmas movie everyone watches every year.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Home Alone", "points": 32, "synonyms": ["home alone", "kevin mccallister"]},
      {"text": "Elf", "points": 26, "synonyms": ["elf", "buddy the elf", "will ferrell"]},
      {"text": "How the Grinch Stole Christmas", "points": 16, "synonyms": ["grinch", "the grinch", "dr seuss"]},
      {"text": "A Christmas Story", "points": 12, "synonyms": ["christmas story", "ralphie", "bb gun", "leg lamp"]},
      {"text": "National Lampoon's Christmas Vacation", "points": 8, "synonyms": ["christmas vacation", "national lampoons", "griswold", "clark griswold"]},
      {"text": "It's a Wonderful Life", "points": 6, "synonyms": ["wonderful life", "george bailey", "die hard", "polar express", "rudolph"]}
    ]
  },
  {
    "question": "Name a gift people secretly hate receiving—and might regift.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Socks", "points": 24, "synonyms": ["socks", "fuzzy socks"]},
      {"text": "Scented candle", "points": 22, "synonyms": ["scented candle", "candle", "candles", "wax"]},
      {"text": "Fruitcake", "points": 16, "synonyms": ["fruitcake", "fruit cake", "holiday snack"]},
      {"text": "Cheap lotion", "points": 12, "synonyms": ["cheap lotion", "lotion", "soap", "bath set", "body wash", "toiletries"]},
      {"text": "Coffee mug", "points": 10, "synonyms": ["coffee mug", "mug", "cup", "tumbler", "picture frame"]},
      {"text": "Underwear", "points": 6, "synonyms": ["underwear", "boxers", "briefs"]},
      {"text": "Ugly sweater", "points": 6, "synonyms": ["ugly sweater", "sweater", "tie", "regift"]},
      {"text": "Scarf", "points": 4, "synonyms": ["scarf", "gloves", "hat"]}
    ]
  },
  {
    "question": "Name something people stress out about the most during the holidays.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Spending money", "points": 34, "synonyms": ["money", "budget", "bills", "credit card", "debt", "expensive", "afford"]},
      {"text": "Buying gifts", "points": 24, "synonyms": ["shopping", "gifts", "presents", "crowds", "shipping", "wrapping"]},
      {"text": "Family drama", "points": 18, "synonyms": ["family", "relatives", "in laws", "drama", "fighting", "arguing", "politics"]},
      {"text": "Cooking", "points": 10, "synonyms": ["cooking", "hosting", "cleaning", "food", "baking", "guests"]},
      {"text": "Holiday travel", "points": 8, "synonyms": ["travel", "traffic", "airports", "flights", "driving", "weather"]},
      {"text": "Gaining weight", "points": 6, "synonyms": ["weight", "eating too much", "diet", "calories", "time", "schedule"]}
    ]
  },
  {
    "question": "Name a Christmas song that gets stuck in your head all December.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "All I Want for Christmas Is You", "points": 36, "synonyms": ["mariah carey", "all i want for christmas", "all i want"]},
      {"text": "Jingle Bells", "points": 22, "synonyms": ["jingle bells", "jingle bell rock"]},
      {"text": "Last Christmas", "points": 16, "synonyms": ["last christmas", "wham", "george michael"]},
      {"text": "Rudolph the Red-Nosed Reindeer", "points": 12, "synonyms": ["rudolph", "red nosed reindeer"]},
      {"text": "Frosty the Snowman", "points": 8, "synonyms": ["frosty", "snowman"]},
      {"text": "Rockin' Around the Christmas Tree", "points": 6, "synonyms": ["rockin around", "silent night", "feliz navidad", "santa baby", "deck the halls", "12 days"]}
    ]
  },
  {
    "question": "Name something you're almost guaranteed to find in a Christmas stocking.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Candy", "points": 30, "synonyms": ["candy", "chocolate", "candy cane", "hershey", "reeses", "sweets"]},
      {"text": "Socks", "points": 20, "synonyms": ["socks", "fuzzy socks", "underwear"]},
      {"text": "Gift cards", "points": 14, "synonyms": ["gift card", "gift cards", "amazon card"]},
      {"text": "Scratch-off lottery tickets", "points": 12, "synonyms": ["lottery", "scratch offs", "lotto", "tickets"]},
      {"text": "Chapstick", "points": 8, "synonyms": ["chapstick", "lip balm", "lotion", "toothbrush", "deodorant", "makeup", "toiletries"]},
      {"text": "Cash", "points": 6, "synonyms": ["money", "cash", "bills"]},
      {"text": "An orange", "points": 6, "synonyms": ["orange", "tangerine", "fruit"]},
      {"text": "Small toys", "points": 4, "synonyms": ["toys", "coal", "mini liquor", "nip", "keychain"]}
    ]
  },
  {
    "question": "Name something people do at an office holiday party that they regret the next day.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Drink way too much", "points": 38, "synonyms": ["drunk", "drink", "drinking", "open bar", "wasted", "throwing up", "puking", "hangover"]},
      {"text": "Hook up with a coworker", "points": 20, "synonyms": ["flirt", "hook up", "kiss", "make out", "coworker", "sex", "hit on"]},
      {"text": "Say something stupid to the boss", "points": 16, "synonyms": ["boss", "overshare", "talk trash", "gossip", "curse", "insult", "complain", "quit"]},
      {"text": "Embarrassing dancing", "points": 10, "synonyms": ["dancing", "dance", "falling", "dancing on table"]},
      {"text": "Start drama", "points": 6, "synonyms": ["fight", "argue", "drama", "cry", "crying", "scene"]},
      {"text": "Karaoke", "points": 5, "synonyms": ["karaoke", "singing", "bad singing"]},
      {"text": "Call out sick the next morning", "points": 5, "synonyms": ["call out", "skip work", "late", "photos", "videos", "steal"]}
    ]
  },
  {
    "question": "Name a classic holiday drink.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Eggnog", "points": 34, "synonyms": ["eggnog", "egg nog", "nog"]},
      {"text": "Hot chocolate", "points": 24, "synonyms": ["hot chocolate", "hot cocoa", "cocoa"]},
      {"text": "Apple cider", "points": 14, "synonyms": ["cider", "apple cider", "hot cider"]},
      {"text": "Mulled wine", "points": 10, "synonyms": ["wine", "mulled wine", "spiced wine", "red wine", "sangria"]},
      {"text": "Peppermint mocha", "points": 8, "synonyms": ["peppermint mocha", "coffee", "latte", "pumpkin spice", "starbucks"]},
      {"text": "Champagne", "points": 6, "synonyms": ["champagne", "prosecco", "sparkling wine"]},
      {"text": "Coquito", "points": 4, "synonyms": ["coquito", "hot toddy", "rum", "whiskey", "punch", "wassail"]}
    ]
  },
  {
    "question": "Name something that can go wrong when putting up Christmas decorations.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Tangled lights", "points": 36, "synonyms": ["lights", "tangled", "burned out", "broken lights", "bulbs", "wont turn on"]},
      {"text": "Tree falls over", "points": 22, "synonyms": ["tree falls", "tree tips", "christmas tree", "stand", "pine needles"]},
      {"text": "Falling off a ladder", "points": 16, "synonyms": ["fall", "ladder", "roof", "hurt", "injury", "electrocuted", "shock"]},
      {"text": "Breaking a favorite ornament", "points": 12, "synonyms": ["ornament", "broken", "glass", "shatter", "drop"]},
      {"text": "Pet destroys them", "points": 8, "synonyms": ["cat", "dog", "pet", "climbs tree", "chews", "knock over"]},
      {"text": "Blowing a fuse", "points": 6, "synonyms": ["fuse", "breaker", "power out", "fire", "short circuit", "argument", "fight"]}
    ]
  },
  {
    "question": "Name a food or treat people only seem to eat around the holidays.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Gingerbread", "points": 28, "synonyms": ["gingerbread", "gingerbread cookies", "gingerbread house"]},
      {"text": "Candy canes", "points": 22, "synonyms": ["candy cane", "candy canes", "peppermint", "peppermint bark"]},
      {"text": "Fruitcake", "points": 16, "synonyms": ["fruitcake", "fruit cake", "panettone"]},
      {"text": "Honey-baked ham", "points": 12, "synonyms": ["ham", "prime rib", "roast", "turkey", "stuffing", "cranberry sauce"]},
      {"text": "Sugar cookies", "points": 10, "synonyms": ["cookies", "christmas cookies", "sugar cookies", "yule log", "fudge"]},
      {"text": "Pumpkin pie", "points": 7, "synonyms": ["pumpkin pie", "pie"]},
      {"text": "Pecan pie", "points": 5, "synonyms": ["pecan pie", "chestnuts", "tamales", "latkes"]}
    ]
  },
  {
    "question": "Name a lie parents tell their kids about Santa Claus.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "He's always watching (Naughty list)", "points": 34, "synonyms": ["watching", "naughty list", "nice list", "elf on the shelf", "sees you", "be good"]},
      {"text": "You'll get coal if you're bad", "points": 24, "synonyms": ["coal", "lump of coal", "no presents", "bad"]},
      {"text": "He comes down the chimney", "points": 16, "synonyms": ["chimney", "fireplace", "magic key"]},
      {"text": "He eats the cookies", "points": 12, "synonyms": ["cookies", "milk", "carrots", "reindeer", "eats"]},
      {"text": "He visits every house in one night", "points": 8, "synonyms": ["one night", "flying reindeer", "sleigh", "north pole", "elves", "fast"]},
      {"text": "Mall Santa is his 'helper'", "points": 6, "synonyms": ["mall santa", "helper", "real santa", "he made the toys", "go to sleep"]}
    ]
  },
  {
    "question": "Name something you see in almost every Hallmark Christmas movie.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Big-city girl moves to a small town", "points": 32, "synonyms": ["small town", "big city", "moves home", "hometown", "city girl"]},
      {"text": "Snowfall at the exact right moment", "points": 24, "synonyms": ["snow", "snowing", "fake snow", "blizzard", "white christmas"]},
      {"text": "Saving a local bakery", "points": 18, "synonyms": ["bakery", "tree farm", "inn", "small business", "saving the town", "festival"]},
      {"text": "A handsome single dad", "points": 12, "synonyms": ["single dad", "widower", "lumberjack", "flannel", "prince", "childhood crush"]},
      {"text": "Tree decorating montage", "points": 8, "synonyms": ["hot cocoa", "hot chocolate", "decorating", "baking cookies", "ice skating"]},
      {"text": "A misunderstanding right before the kiss", "points": 6, "synonyms": ["kiss", "misunderstanding", "breakup", "mistletoe", "happy ending", "workaholic boyfriend"]}
    ]
  },
  {
    "question": "Name something people leave out for Santa on Christmas Eve.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Cookies", "points": 44, "synonyms": ["cookies", "chocolate chip", "sugar cookies"]},
      {"text": "Milk", "points": 32, "synonyms": ["milk", "glass of milk", "almond milk"]},
      {"text": "Carrots (for the reindeer)", "points": 12, "synonyms": ["carrots", "reindeer food", "apples", "celery", "oats"]},
      {"text": "Alcohol", "points": 6, "synonyms": ["beer", "whiskey", "bourbon", "brandy", "wine", "eggnog", "shot"]},
      {"text": "A thank-you note", "points": 4, "synonyms": ["note", "letter", "card", "list", "drawing"]},
      {"text": "Mince pies", "points": 2, "synonyms": ["pie", "candy", "brownies", "cake", "water"]}
    ]
  },
  {
    "question": "Name a reason someone might stay up past midnight on Christmas Eve.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Wrapping last-minute presents", "points": 36, "synonyms": ["wrapping", "wrap gifts", "presents", "gifts", "tape"]},
      {"text": "Putting out Santa's gifts", "points": 24, "synonyms": ["santa", "playing santa", "stuffing stockings", "eating cookies", "elf on the shelf"]},
      {"text": "Assembling kids' toys", "points": 16, "synonyms": ["assembling", "building toys", "bike", "dollhouse", "instructions", "batteries"]},
      {"text": "Midnight Mass", "points": 10, "synonyms": ["church", "midnight mass", "mass", "service", "candlelight"]},
      {"text": "Too excited to sleep", "points": 8, "synonyms": ["excited", "cant sleep", "kids", "waiting for santa"]},
      {"text": "Hanging out with family", "points": 6, "synonyms": ["drinking", "family", "movies", "games", "talking", "party"]}
    ]
  },
  {
    "question": "Name something people always say on New Year's Day.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "'Happy New Year!'", "points": 38, "synonyms": ["happy new year", "new year"]},
      {"text": "'I'm never drinking again'", "points": 24, "synonyms": ["never drinking again", "hungover", "hangover", "headache", "too much to drink"]},
      {"text": "'New year, new me'", "points": 16, "synonyms": ["new year new me", "new me", "fresh start", "resolutions", "gym"]},
      {"text": "'I haven't seen you since last year'", "points": 10, "synonyms": ["since last year", "dad joke", "last year"]},
      {"text": "'I can't believe it's already [New Year]'", "points": 7, "synonyms": ["went by fast", "already", "time flies", "2027"]},
      {"text": "'What day is it?'", "points": 5, "synonyms": ["what day is it", "date", "confused", "sleepy", "tired"]}
    ]
  },
  {
    "question": "Name a classic White Elephant or Secret Santa gift everyone fights over.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Alcohol", "points": 30, "synonyms": ["alcohol", "wine", "liquor", "tequila", "whiskey", "booze", "beer"]},
      {"text": "Gift cards", "points": 18, "synonyms": ["gift card", "gift cards", "amazon", "starbucks"]},
      {"text": "Cozy blanket", "points": 14, "synonyms": ["blanket", "throw", "heated blanket", "snuggie", "robe"]},
      {"text": "Bluetooth speaker", "points": 12, "synonyms": ["speaker", "bluetooth", "airtag", "charger", "headphones", "tech", "gadget"]},
      {"text": "Cash", "points": 10, "synonyms": ["cash", "money", "bills"]},
      {"text": "Coffee maker", "points": 6, "synonyms": ["coffee", "air fryer", "mug warmer", "yeti", "stanley", "tumbler"]},
      {"text": "Lottery scratch-offs", "points": 6, "synonyms": ["lottery", "scratch offs", "lotto"]},
      {"text": "Board game", "points": 4, "synonyms": ["board game", "card game", "candles", "funny gag gift"]}
    ]
  },
  {
    "question": "Name something people do on Black Friday.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Shop online from the couch", "points": 36, "synonyms": ["online shopping", "amazon", "cyber monday", "laptop", "phone", "couch"]},
      {"text": "Wait in long lines", "points": 24, "synonyms": ["wake up early", "lines", "camp out", "crowds", "mall", "walmart", "target", "best buy"]},
      {"text": "Fight over deals", "points": 16, "synonyms": ["fight", "argue", "tv", "deals", "trample", "chaos", "brawl"]},
      {"text": "Eat Thanksgiving leftovers", "points": 12, "synonyms": ["leftovers", "eat", "turkey", "sandwich"]},
      {"text": "Sleep in", "points": 7, "synonyms": ["sleep", "stay home", "avoid crowds", "relax"]},
      {"text": "Put up Christmas decorations", "points": 5, "synonyms": ["decorate", "christmas tree", "lights", "music"]}
    ]
  },
  {
    "question": "Name a popular New Year's Eve tradition.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Watching the ball drop", "points": 36, "synonyms": ["ball drop", "times square", "countdown", "tv", "ryan seacrest"]},
      {"text": "Kissing someone at midnight", "points": 24, "synonyms": ["kiss", "kissing", "midnight kiss", "smooch"]},
      {"text": "Drinking champagne", "points": 18, "synonyms": ["champagne", "toast", "drinking", "popping bottles", "prosecco"]},
      {"text": "Setting off fireworks", "points": 10, "synonyms": ["fireworks", "sparklers", "noisemakers", "confetti", "pots and pans"]},
      {"text": "Going to a party", "points": 7, "synonyms": ["party", "club", "bar", "dressing up", "sparkly outfit"]},
      {"text": "Eating lucky foods", "points": 5, "synonyms": ["grapes", "black eyed peas", "cabbage", "pork", "12 grapes", "auld lang syne"]}
    ]
  },
  {
    "question": "Name a reason someone might still have their Christmas tree up in February.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Pure laziness", "points": 44, "synonyms": ["laziness", "lazy", "procrastinating", "too much work", "dont feel like it"]},
      {"text": "They love the cozy lights", "points": 24, "synonyms": ["cozy lights", "lights", "cozy", "vibe", "mood lighting", "pretty"]},
      {"text": "Too busy", "points": 12, "synonyms": ["too busy", "busy", "no time", "traveling", "work", "forgot"]},
      {"text": "Nowhere to store it", "points": 10, "synonyms": ["nowhere to store", "storage", "no box", "basement", "attic", "heavy"]},
      {"text": "Waiting for someone else to do it", "points": 10, "synonyms": ["someone else", "spouse", "husband", "wife", "roommate", "partner"]}
    ]
  },
  {
    "question": "Name something that gets kids super hyped up during Christmas.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Opening presents", "points": 42, "synonyms": ["presents", "gifts", "toys", "opening gifts", "santa"]},
      {"text": "Candy and cookies", "points": 24, "synonyms": ["sugar", "candy", "cookies", "chocolate", "hot cocoa", "gingerbread"]},
      {"text": "Snow", "points": 14, "synonyms": ["snow", "sledding", "snowman", "snowball fight", "snow day"]},
      {"text": "No school", "points": 10, "synonyms": ["no school", "winter break", "vacation", "staying up late"]},
      {"text": "Elf on the Shelf", "points": 6, "synonyms": ["elf", "elf on the shelf", "advent calendar"]},
      {"text": "Seeing Santa", "points": 4, "synonyms": ["lights", "mall santa", "cousins", "family", "music"]}
    ]
  },
  {
    "question": "Name a classic Thanksgiving side dish.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Mashed potatoes (and gravy)", "points": 34, "synonyms": ["mashed potatoes", "potatoes", "gravy"]},
      {"text": "Stuffing", "points": 24, "synonyms": ["stuffing", "dressing"]},
      {"text": "Mac and cheese", "points": 14, "synonyms": ["mac and cheese", "macaroni", "baked mac"]},
      {"text": "Green bean casserole", "points": 10, "synonyms": ["green beans", "green bean casserole", "veggies"]},
      {"text": "Sweet potatoes", "points": 8, "synonyms": ["sweet potatoes", "yams", "marshmallows", "sweet potato casserole"]},
      {"text": "Cranberry sauce", "points": 5, "synonyms": ["cranberry", "cranberry sauce"]},
      {"text": "Dinner rolls", "points": 5, "synonyms": ["rolls", "biscuits", "corn", "cornbread"]}
    ]
  },
  {
    "question": "Name something you see in every neighborhood during December.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Christmas lights on houses", "points": 42, "synonyms": ["lights", "christmas lights", "icicle lights", "lit up houses"]},
      {"text": "Inflatable yard decorations", "points": 22, "synonyms": ["inflatables", "blow ups", "giant santa", "snowman", "reindeer"]},
      {"text": "Wreaths on front doors", "points": 14, "synonyms": ["wreath", "wreaths", "garland", "bows"]},
      {"text": "Delivery trucks nonstop", "points": 10, "synonyms": ["amazon", "ups", "fedex", "delivery", "boxes", "packages"]},
      {"text": "Christmas trees in front windows", "points": 7, "synonyms": ["trees", "christmas tree", "window", "nativity"]},
      {"text": "Cars with reindeer antlers", "points": 5, "synonyms": ["antlers", "car", "red nose", "snowmen", "carolers"]}
    ]
  },
  {
    "question": "Name a reason someone might cry during the holidays.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Missing a loved one who passed away", "points": 34, "synonyms": ["missing someone", "grief", "passed away", "deceased", "empty chair", "memories"]},
      {"text": "Family fight", "points": 24, "synonyms": ["fight", "family", "drama", "arguing", "in laws", "yelling"]},
      {"text": "Stressed out", "points": 18, "synonyms": ["stress", "overwhelmed", "tired", "cooking", "hosting", "burnout"]},
      {"text": "Touched by a thoughtful gift", "points": 10, "synonyms": ["happy tears", "thoughtful gift", "sweet gift", "surprise", "proposal"]},
      {"text": "Being lonely", "points": 8, "synonyms": ["lonely", "alone", "homesick", "breakup", "single"]},
      {"text": "Looking at their bank account", "points": 6, "synonyms": ["broke", "money", "bank account", "credit card", "bills", "sad movie"]}
    ]
  },
  {
    "question": "Name something people wear on Christmas morning.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Matching family pajamas", "points": 40, "synonyms": ["pajamas", "pjs", "matching pajamas", "onesie", "flannel"]},
      {"text": "Slippers", "points": 18, "synonyms": ["slippers", "house shoes"]},
      {"text": "Bathrobe", "points": 14, "synonyms": ["robe", "bathrobe"]},
      {"text": "Ugly Christmas sweater", "points": 10, "synonyms": ["ugly sweater", "sweater", "christmas shirt"]},
      {"text": "Fuzzy socks", "points": 8, "synonyms": ["socks", "fuzzy socks"]},
      {"text": "Santa hat", "points": 6, "synonyms": ["santa hat", "antlers", "headband", "hat"]},
      {"text": "Sweatpants", "points": 4, "synonyms": ["sweatpants", "sweats", "hoodie", "loungewear", "bedhead"]}
    ]
  },
  {
    "question": "Name an item people always run out of while wrapping Christmas gifts.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Scotch tape", "points": 40, "synonyms": ["tape", "scotch tape", "clear tape"]},
      {"text": "Wrapping paper", "points": 24, "synonyms": ["wrapping paper", "paper", "gift wrap"]},
      {"text": "Gift tags", "points": 12, "synonyms": ["tags", "labels", "to and from", "stickers", "cards"]},
      {"text": "Gift bags", "points": 7, "synonyms": ["gift bags", "bags", "boxes"]},
      {"text": "Tissue paper", "points": 6, "synonyms": ["tissue paper", "tissue"]},
      {"text": "Bows", "points": 4, "synonyms": ["bows", "bow"]},
      {"text": "Ribbon", "points": 4, "synonyms": ["ribbon", "string"]},
      {"text": "Patience", "points": 3, "synonyms": ["patience", "scissors", "time", "pens"]}
    ]
  },
  {
    "question": "Name something adults secretly hope to get for Christmas.",
    "category": "Christmas & Holidays",
    "answers": [
      {"text": "Cash", "points": 28, "synonyms": ["cash", "money", "check"]},
      {"text": "Gift cards", "points": 18, "synonyms": ["gift card", "gift cards", "visa card"]},
      {"text": "Paid bills", "points": 16, "synonyms": ["bills paid", "rent", "mortgage", "debt", "student loans", "car payment"]},
      {"text": "A vacation", "points": 14, "synonyms": ["vacation", "trip", "flight", "hotel", "cruise", "spa day"]},
      {"text": "Peace and quiet", "points": 10, "synonyms": ["sleep", "nap", "peace and quiet", "time off", "alone time", "babysitter"]},
      {"text": "Electronics", "points": 8, "synonyms": ["tech", "tv", "headphones", "airpods", "ipad", "ps5", "switch"]},
      {"text": "Good alcohol", "points": 6, "synonyms": ["alcohol", "wine", "whiskey", "espresso", "coffee", "socks", "kitchen gadget"]}
    ]
  },
// === 176-217: Real Family Feud (Batch 1 of 2) ===
  {
    "question": "Name an occupation that would never drive a small car.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Bus driver", "points": 37, "synonyms": ["bus driver", "school bus", "city bus"]},
      {"text": "Trucker", "points": 36, "synonyms": ["trucker", "truck driver", "semi driver", "big rig"]},
      {"text": "Limo driver", "points": 14, "synonyms": ["limo driver", "chauffeur", "limousine"]},
      {"text": "Firefighter", "points": 5, "synonyms": ["fireman", "firefighter", "fire truck"]},
      {"text": "Postal worker", "points": 4, "synonyms": ["postal delivery", "mailman", "mail carrier", "usps", "ups"]},
      {"text": "Construction worker", "points": 4, "synonyms": ["construction", "contractor", "builder", "pickup truck"]}
    ]
  },
  {
    "question": "Name a skill that a person's resume might claim they're better at than they really are.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Typing", "points": 32, "synonyms": ["typing", "wpm", "computer skills", "excel"]},
      {"text": "Working hard", "points": 26, "synonyms": ["working hard", "hard worker", "work ethic", "multitasking"]},
      {"text": "Communication", "points": 23, "synonyms": ["communication", "public speaking", "people skills", "writing"]},
      {"text": "Sales", "points": 7, "synonyms": ["sales", "selling", "marketing"]},
      {"text": "Customer service", "points": 6, "synonyms": ["customer service", "helping customers", "support"]},
      {"text": "Foreign language", "points": 6, "synonyms": ["foreign language", "spanish", "french", "bilingual", "languages"]}
    ]
  },
  {
    "question": "Name a Christmas show that is on TV every year.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Rudolph the Red-Nosed Reindeer", "points": 33, "synonyms": ["rudolph", "red nosed reindeer"]},
      {"text": "A Christmas Story", "points": 20, "synonyms": ["christmas story", "ralphie", "bb gun"]},
      {"text": "Frosty the Snowman", "points": 16, "synonyms": ["frosty", "snowman"]},
      {"text": "How the Grinch Stole Christmas", "points": 14, "synonyms": ["grinch", "the grinch"]},
      {"text": "It's a Wonderful Life", "points": 13, "synonyms": ["wonderful life", "a wonderful life", "george bailey"]},
      {"text": "Home Alone", "points": 4, "synonyms": ["home alone", "kevin"]}
    ]
  },
  {
    "question": "Name something specific a student might do in order to become the teacher's pet.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Bring an apple", "points": 46, "synonyms": ["apple", "bring an apple", "give gifts", "snacks"]},
      {"text": "Get good grades", "points": 23, "synonyms": ["good grades", "study", "straight as", "homework"]},
      {"text": "Brown-nose", "points": 11, "synonyms": ["brown nose", "suck up", "compliment", "flatter"]},
      {"text": "Do extra credit work", "points": 10, "synonyms": ["extra credit", "stay after class", "volunteer"]},
      {"text": "Raise their hand often", "points": 5, "synonyms": ["raise hand", "answer questions", "participate"]},
      {"text": "Sit in front", "points": 5, "synonyms": ["sit in front", "front row", "pay attention"]}
    ]
  },
  {
    "question": "What time is the earliest you're willing to get up on a Saturday?",
    "category": "Real Family Feud",
    "answers": [
      {"text": "10:00 AM", "points": 36, "synonyms": ["10", "10am", "ten", "10 oclock"]},
      {"text": "8:00 AM", "points": 34, "synonyms": ["8", "8am", "eight", "8 oclock"]},
      {"text": "9:00 AM", "points": 14, "synonyms": ["9", "9am", "nine", "9 oclock"]},
      {"text": "11:00 AM", "points": 7, "synonyms": ["11", "11am", "eleven", "11 oclock"]},
      {"text": "Noon", "points": 5, "synonyms": ["noon", "12", "12pm", "twelve"]},
      {"text": "7:00 AM", "points": 4, "synonyms": ["7", "7am", "seven", "7 oclock"]}
    ]
  },
  {
    "question": "At what place would you not want to be seated next to someone with an annoying laugh?",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Movie theater", "points": 40, "synonyms": ["movies", "movie theater", "cinema"]},
      {"text": "Airplane", "points": 28, "synonyms": ["airplane", "plane", "flight"]},
      {"text": "Church", "points": 14, "synonyms": ["church", "funeral", "service"]},
      {"text": "Comedy club", "points": 8, "synonyms": ["comedy club", "comedy show", "standup"]},
      {"text": "Restaurant", "points": 5, "synonyms": ["restaurant", "dinner", "cafe"]},
      {"text": "Bus", "points": 5, "synonyms": ["bus", "train", "subway"]}
    ]
  },
  {
    "question": "Name something a child might carry along everywhere.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Blanket", "points": 28, "synonyms": ["blanket", "blankie", "security blanket"]},
      {"text": "Toy", "points": 27, "synonyms": ["toy", "action figure", "truck", "stuffed animal"]},
      {"text": "Teddy bear", "points": 22, "synonyms": ["teddy bear", "bear", "teddy"]},
      {"text": "Doll", "points": 15, "synonyms": ["doll", "barbie", "baby doll"]},
      {"text": "Bottle", "points": 5, "synonyms": ["bottle", "sippy cup", "milk"]},
      {"text": "Pacifier", "points": 3, "synonyms": ["pacifier", "binky", "paci"]}
    ]
  },
  {
    "question": "Which former President would look funny wearing a dress?",
    "category": "Real Family Feud",
    "answers": [
      {"text": "George W. Bush", "points": 36, "synonyms": ["george bush", "bush", "george w bush"]},
      {"text": "Bill Clinton", "points": 24, "synonyms": ["bill clinton", "william clinton", "clinton"]},
      {"text": "Abraham Lincoln", "points": 20, "synonyms": ["abe lincoln", "lincoln", "abraham lincoln"]},
      {"text": "Richard Nixon", "points": 12, "synonyms": ["nixon", "richard nixon"]},
      {"text": "George Washington", "points": 5, "synonyms": ["washington", "george washington"]},
      {"text": "Ronald Reagan", "points": 3, "synonyms": ["reagan", "ronald reagan"]}
    ]
  },
  {
    "question": "What kind of gift would you get somebody who spends a lot of time at the beach?",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Beach towel", "points": 46, "synonyms": ["towel", "beach towel"]},
      {"text": "Bathing suit", "points": 18, "synonyms": ["bathing suit", "swimsuit", "bikini", "swim trunks"]},
      {"text": "Sunscreen", "points": 10, "synonyms": ["sunscreen", "sunblock", "tanning lotion", "spf"]},
      {"text": "Umbrella", "points": 10, "synonyms": ["umbrella", "beach umbrella", "shade"]},
      {"text": "Sunglasses", "points": 9, "synonyms": ["sunglasses", "shades"]},
      {"text": "Beach chair", "points": 7, "synonyms": ["beach chair", "chair", "lounge chair"]}
    ]
  },
  {
    "question": "Name something millionaires might shop for just for fun.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Cars", "points": 72, "synonyms": ["cars", "sports car", "luxury car", "ferrari", "lambo"]},
      {"text": "Clothes", "points": 10, "synonyms": ["clothes", "designer clothes", "shoes", "handbags"]},
      {"text": "Houses", "points": 9, "synonyms": ["houses", "mansions", "real estate", "vacation home"]},
      {"text": "Jewelry", "points": 3, "synonyms": ["jewelry", "diamonds", "watches", "rolex"]},
      {"text": "Plane", "points": 3, "synonyms": ["plane", "private jet", "jet"]},
      {"text": "Boat", "points": 3, "synonyms": ["boat", "yacht"]}
    ]
  },
  {
    "question": "Name an item stores probably have a hard time selling after Christmas.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Christmas trees", "points": 43, "synonyms": ["trees", "christmas tree", "fake tree"]},
      {"text": "Ornaments", "points": 22, "synonyms": ["ornaments", "decorations", "tinsel"]},
      {"text": "Toys", "points": 13, "synonyms": ["toys", "games", "gifts"]},
      {"text": "Christmas lights", "points": 9, "synonyms": ["lights", "christmas lights", "string lights"]},
      {"text": "Wrapping paper", "points": 8, "synonyms": ["wrapping paper", "gift wrap", "bows", "gift bags"]},
      {"text": "Christmas cards", "points": 5, "synonyms": ["christmas cards", "cards", "holiday cards"]}
    ]
  },
  {
    "question": "Name something you do in front of a mirror you wouldn't want anyone to see.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Pop a zit", "points": 29, "synonyms": ["pop a zit", "pop pimples", "pimple", "zit", "pick face"]},
      {"text": "Look at your body", "points": 19, "synonyms": ["look at body", "flex", "check out body", "admire self"]},
      {"text": "Dance", "points": 16, "synonyms": ["dance", "dancing", "sing", "lip sync"]},
      {"text": "Undress", "points": 12, "synonyms": ["undress", "naked", "strip", "change clothes"]},
      {"text": "Pluck eyebrows", "points": 12, "synonyms": ["pluck eyebrows", "eyebrows", "tweezing"]},
      {"text": "Clip nose hairs", "points": 12, "synonyms": ["nose hairs", "trim nose hair", "pick nose"]}
    ]
  },
  {
    "question": "Name something that you can tell is fake in a cheesy movie.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Blood", "points": 52, "synonyms": ["blood", "fake blood", "gore", "ketchup"]},
      {"text": "Love scenes", "points": 14, "synonyms": ["love scenes", "kissing", "romance", "sex scenes"]},
      {"text": "Scenery", "points": 13, "synonyms": ["scenery", "background", "green screen", "sets", "props"]},
      {"text": "Acting", "points": 10, "synonyms": ["acting", "crying", "accents", "dialogue"]},
      {"text": "Monsters", "points": 6, "synonyms": ["monsters", "aliens", "costumes", "cgi", "special effects"]},
      {"text": "Fight scenes", "points": 5, "synonyms": ["fight scenes", "fighting", "punches", "stunts"]}
    ]
  },
  {
    "question": "Name something you're likely to find at a fall harvest fair.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Pumpkins", "points": 40, "synonyms": ["pumpkins", "jack o lantern", "gourds"]},
      {"text": "Corn", "points": 21, "synonyms": ["corn", "corn maze", "kettle corn", "corn stalks"]},
      {"text": "Leaves", "points": 19, "synonyms": ["leaves", "fall leaves", "autumn leaves"]},
      {"text": "Apples", "points": 12, "synonyms": ["apples", "apple cider", "caramel apples"]},
      {"text": "People", "points": 5, "synonyms": ["people", "crowds", "families", "farmers"]},
      {"text": "Hay rides", "points": 3, "synonyms": ["hay rides", "hayride", "tractor", "hay"]}
    ]
  },
  {
    "question": "Name a fear parents have for their child when she moves out of the house.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Money", "points": 36, "synonyms": ["money", "broke", "bills", "rent", "finances"]},
      {"text": "Drugs", "points": 23, "synonyms": ["drugs", "alcohol", "partying", "bad crowd"]},
      {"text": "Death", "points": 14, "synonyms": ["death", "dying", "accident", "murder"]},
      {"text": "Safety", "points": 12, "synonyms": ["safety", "getting hurt", "crime", "danger", "robbery"]},
      {"text": "Coming back", "points": 10, "synonyms": ["coming back", "moving back", "failing"]},
      {"text": "Being lonely", "points": 5, "synonyms": ["lonely", "homesick", "alone", "sad"]}
    ]
  },
  {
    "question": "When sitting close to a date, what clue might they give that they like you?",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Holds your hand", "points": 29, "synonyms": ["holds hand", "holding hands", "touch hand"]},
      {"text": "Kisses you", "points": 25, "synonyms": ["kiss", "kisses you", "kissing", "peck"]},
      {"text": "Smiling", "points": 21, "synonyms": ["smiling", "smile", "laughing", "giggling"]},
      {"text": "Puts arm around you", "points": 13, "synonyms": ["arm around you", "hug", "cuddle"]},
      {"text": "Moves closer", "points": 7, "synonyms": ["move closer", "lean in", "scoot closer"]},
      {"text": "Looking at you", "points": 5, "synonyms": ["looking at you", "eye contact", "staring"]}
    ]
  },
  {
    "question": "Name an instance when you fake a smile.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Having a photo taken", "points": 37, "synonyms": ["photo", "picture", "camera", "cheese"]},
      {"text": "Hearing a bad joke", "points": 19, "synonyms": ["bad joke", "unfunny joke", "joke"]},
      {"text": "Job interview", "points": 14, "synonyms": ["job interview", "interview", "boss", "work"]},
      {"text": "When you're upset", "points": 13, "synonyms": ["upset", "sad", "mad", "angry", "bad mood"]},
      {"text": "Meeting new people", "points": 13, "synonyms": ["meeting people", "strangers", "in laws", "greeting"]},
      {"text": "When you're nervous", "points": 4, "synonyms": ["nervous", "awkward", "uncomfortable"]}
    ]
  },
  {
    "question": "Name a sign you're at a really cheap birthday party.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "No cake", "points": 37, "synonyms": ["no cake", "cupcakes", "cheap cake"]},
      {"text": "No food", "points": 28, "synonyms": ["no food", "bad food", "no snacks", "water only"]},
      {"text": "No decorations", "points": 12, "synonyms": ["no decorations", "no balloons", "no streamers"]},
      {"text": "No party favors", "points": 10, "synonyms": ["no favors", "no goodie bags", "no gifts"]},
      {"text": "No presents", "points": 8, "synonyms": ["no presents", "cheap gifts"]},
      {"text": "No cards", "points": 5, "synonyms": ["no cards", "no invitations"]}
    ]
  },
  {
    "question": "Name something that young children memorize.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "The alphabet", "points": 66, "synonyms": ["alphabet", "abcs", "abc"]},
      {"text": "How to spell their name", "points": 14, "synonyms": ["spell name", "their name", "name"]},
      {"text": "Phone number", "points": 9, "synonyms": ["phone number", "911", "parents number"]},
      {"text": "Home address", "points": 4, "synonyms": ["address", "where they live"]},
      {"text": "Nursery rhymes", "points": 4, "synonyms": ["nursery rhymes", "songs", "poems", "lullabies"]},
      {"text": "Pledge of Allegiance", "points": 3, "synonyms": ["pledge of allegiance", "pledge", "prayers"]}
    ]
  },
  {
    "question": "Name something a hobo does to pass his time while ridin' the rails.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Sleep", "points": 36, "synonyms": ["sleep", "nap", "rest"]},
      {"text": "Sing", "points": 26, "synonyms": ["sing", "singing", "play harmonica", "play guitar", "whistle"]},
      {"text": "Drink alcohol", "points": 21, "synonyms": ["drink", "alcohol", "booze", "whiskey", "beer"]},
      {"text": "Eat", "points": 8, "synonyms": ["eat", "beans", "food", "cook"]},
      {"text": "Talk", "points": 6, "synonyms": ["talk", "tell stories", "chat"]},
      {"text": "Read", "points": 3, "synonyms": ["read", "newspaper", "book"]}
    ]
  },
  {
    "question": "Other than acting, name a profession that celebrity actors might take up.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Singing", "points": 63, "synonyms": ["singing", "singer", "musician", "music"]},
      {"text": "Directing", "points": 11, "synonyms": ["directing", "director", "producing", "producer"]},
      {"text": "Modeling", "points": 10, "synonyms": ["modeling", "model"]},
      {"text": "Fashion design", "points": 10, "synonyms": ["fashion", "fashion design", "clothing line", "designer"]},
      {"text": "Politics", "points": 3, "synonyms": ["politics", "politician", "governor", "mayor"]},
      {"text": "Spokesperson", "points": 3, "synonyms": ["spokesperson", "commercials", "endorsements", "advertising"]}
    ]
  },
  {
    "question": "What might a rock star do at a concert hall that prevents him from getting hired again?",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Trash the place", "points": 33, "synonyms": ["trash the place", "destroy", "break things", "smash guitar", "vandalize"]},
      {"text": "Drink too much", "points": 31, "synonyms": ["drink too much", "get drunk", "wasted", "pass out", "drugs"]},
      {"text": "Swear", "points": 20, "synonyms": ["swear", "curse", "cuss", "profanity"]},
      {"text": "Strip", "points": 7, "synonyms": ["strip", "get naked", "flash", "nudity"]},
      {"text": "Not show up", "points": 5, "synonyms": ["not show up", "no show", "cancel", "late"]},
      {"text": "Start a fire", "points": 4, "synonyms": ["start a fire", "fire", "pyrotechnics", "burn"]}
    ]
  },
  {
    "question": "Name something you should never wear as the guest at someone's wedding.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "White dress", "points": 32, "synonyms": ["white dress", "white", "wedding dress"]},
      {"text": "All black", "points": 28, "synonyms": ["all black", "black", "funeral clothes"]},
      {"text": "Shorts", "points": 17, "synonyms": ["shorts", "cutoffs"]},
      {"text": "Jeans", "points": 14, "synonyms": ["jeans", "denim"]},
      {"text": "Cap", "points": 6, "synonyms": ["cap", "hat", "baseball cap"]},
      {"text": "T-shirt", "points": 3, "synonyms": ["t-shirt", "tshirt", "tee", "tank top"]}
    ]
  },
  {
    "question": "Name something men in fairy tales fight against that real men don't.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Dragon", "points": 47, "synonyms": ["dragon", "dragons"]},
      {"text": "Ogre", "points": 24, "synonyms": ["ogre", "ogres", "shrek", "giant"]},
      {"text": "Witch", "points": 13, "synonyms": ["witch", "witches", "wizard"]},
      {"text": "Monster", "points": 8, "synonyms": ["monster", "monsters"]},
      {"text": "Beast", "points": 5, "synonyms": ["beast", "beasts"]},
      {"text": "Troll", "points": 3, "synonyms": ["troll", "trolls", "goblin"]}
    ]
  },
  {
    "question": "Name a movie or TV show that has the word 'Diary' or 'Diaries' in the title.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Diary of a Mad Black Woman", "points": 30, "synonyms": ["mad black woman", "diary of a mad black woman", "madea"]},
      {"text": "The Diary of Anne Frank", "points": 27, "synonyms": ["anne frank", "diary of anne frank"]},
      {"text": "The Princess Diaries", "points": 20, "synonyms": ["princess diaries", "the princess diaries"]},
      {"text": "Bridget Jones's Diary", "points": 9, "synonyms": ["bridget jones", "bridget joness diary"]},
      {"text": "Diary of a Wimpy Kid", "points": 8, "synonyms": ["wimpy kid", "diary of a wimpy kid"]},
      {"text": "The Vampire Diaries", "points": 6, "synonyms": ["vampire diaries", "the vampire diaries"]}
    ]
  },
  {
    "question": "We asked 100 married people: After how many dates did you know your partner was the one?",
    "category": "Real Family Feud",
    "answers": [
      {"text": "3", "points": 24, "synonyms": ["3", "three", "third"]},
      {"text": "5", "points": 21, "synonyms": ["5", "five", "fifth"]},
      {"text": "1", "points": 18, "synonyms": ["1", "one", "first"]},
      {"text": "2", "points": 17, "synonyms": ["2", "two", "second"]},
      {"text": "10", "points": 15, "synonyms": ["10", "ten", "tenth"]},
      {"text": "4", "points": 5, "synonyms": ["4", "four", "fourth"]}
    ]
  },
  {
    "question": "Name a job where it would be okay to yell at work.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Construction worker", "points": 44, "synonyms": ["construction", "contractor", "foreman"]},
      {"text": "Sports coach", "points": 32, "synonyms": ["sports", "coach", "referee", "umpire", "trainer"]},
      {"text": "Teacher", "points": 8, "synonyms": ["teacher", "principal", "gym teacher"]},
      {"text": "Police officer", "points": 6, "synonyms": ["police", "cop", "drill sergeant", "military"]},
      {"text": "Stockbroker", "points": 6, "synonyms": ["stock broker", "stockbroker", "wall street", "trader"]},
      {"text": "Auctioneer", "points": 4, "synonyms": ["auctioneer", "vendor"]}
    ]
  },
  {
    "question": "Name a sport in which participants use a specific kind of headwear.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Football", "points": 39, "synonyms": ["football", "football helmet"]},
      {"text": "Hockey", "points": 20, "synonyms": ["hockey", "ice hockey"]},
      {"text": "Baseball", "points": 20, "synonyms": ["baseball", "softball", "batting helmet"]},
      {"text": "Swimming", "points": 11, "synonyms": ["swimming", "swim cap", "water polo"]},
      {"text": "Wrestling", "points": 5, "synonyms": ["wrestling", "headgear"]},
      {"text": "Boxing", "points": 5, "synonyms": ["boxing", "boxer"]}
    ]
  },
  {
    "question": "What do people do that could get them kicked out of a museum?",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Touch the art", "points": 37, "synonyms": ["touch the art", "touch", "touching"]},
      {"text": "Run", "points": 17, "synonyms": ["run", "running", "horseplay"]},
      {"text": "Steal", "points": 16, "synonyms": ["steal", "stealing", "theft"]},
      {"text": "Yell", "points": 13, "synonyms": ["yell", "loud", "screaming", "talking loud"]},
      {"text": "Bring food in", "points": 11, "synonyms": ["food", "eat", "drink", "snacks"]},
      {"text": "Break something", "points": 6, "synonyms": ["break something", "vandalize", "damage", "flash photography"]}
    ]
  },
  {
    "question": "Name something that often has magical powers in fairy tales.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Wand", "points": 35, "synonyms": ["wand", "magic wand"]},
      {"text": "Witch", "points": 25, "synonyms": ["witch", "evil queen"]},
      {"text": "Fairy godmother", "points": 19, "synonyms": ["fairy godmother", "fairy"]},
      {"text": "Wizard", "points": 13, "synonyms": ["wizard", "sorcerer", "merlin"]},
      {"text": "Fairy dust", "points": 4, "synonyms": ["fairy dust", "pixie dust", "magic dust"]},
      {"text": "Broom", "points": 4, "synonyms": ["broom", "broomstick", "mirror", "lamp"]}
    ]
  },
  {
    "question": "Name something that it's hard to do while listening to music.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Read", "points": 31, "synonyms": ["read", "reading", "book"]},
      {"text": "Have a conversation", "points": 28, "synonyms": ["conversation", "talk", "talking", "listen to someone"]},
      {"text": "Watch TV", "points": 19, "synonyms": ["watch tv", "tv", "watch a movie"]},
      {"text": "Study", "points": 12, "synonyms": ["study", "studying", "homework"]},
      {"text": "Fall asleep", "points": 7, "synonyms": ["sleep", "fall asleep", "nap"]},
      {"text": "Concentrate", "points": 3, "synonyms": ["concentrate", "focus", "think"]}
    ]
  },
  {
    "question": "Name an expression that ends with the word 'House.'",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Full house", "points": 27, "synonyms": ["full house", "fullhouse"]},
      {"text": "White House", "points": 27, "synonyms": ["white house", "whitehouse"]},
      {"text": "Brick house", "points": 16, "synonyms": ["brick house", "brickhouse"]},
      {"text": "Outhouse", "points": 14, "synonyms": ["outhouse", "out house"]},
      {"text": "Open house", "points": 9, "synonyms": ["open house", "openhouse"]},
      {"text": "Crack house", "points": 7, "synonyms": ["crack house", "crackhouse", "dog house"]}
    ]
  },
  {
    "question": "Aside from animals, name something people hunt for.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Bargains", "points": 40, "synonyms": ["bargains", "deals", "sales", "coupons"]},
      {"text": "Treasure", "points": 17, "synonyms": ["treasure", "gold", "buried treasure"]},
      {"text": "Easter eggs", "points": 15, "synonyms": ["easter eggs", "eggs"]},
      {"text": "Lost keys", "points": 12, "synonyms": ["keys", "lost keys", "missing items"]},
      {"text": "A job", "points": 9, "synonyms": ["job", "work", "house", "apartment"]},
      {"text": "Dates", "points": 7, "synonyms": ["dates", "love", "boyfriend", "girlfriend", "partner"]}
    ]
  },
  {
    "question": "Name something a celebrity hopes won't happen while on stage to accept an award.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Fall", "points": 48, "synonyms": ["fall", "trip", "stumble"]},
      {"text": "Forget their speech", "points": 25, "synonyms": ["forget speech", "forget names", "blank out"]},
      {"text": "Lose their voice", "points": 12, "synonyms": ["lose voice", "voice cracks", "choke up"]},
      {"text": "Faint", "points": 7, "synonyms": ["faint", "pass out"]},
      {"text": "Cry", "points": 5, "synonyms": ["cry", "crying", "sob"]},
      {"text": "Drop the award", "points": 3, "synonyms": ["drop award", "break award", "wardrobe malfunction"]}
    ]
  },
  {
    "question": "Name something you do in a booth.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Kiss", "points": 21, "synonyms": ["kiss", "kissing", "make out"]},
      {"text": "Talk on the phone", "points": 20, "synonyms": ["phone", "talk on phone", "phone booth", "call"]},
      {"text": "Have a picture taken", "points": 19, "synonyms": ["picture", "photo", "photo booth"]},
      {"text": "Vote", "points": 18, "synonyms": ["vote", "voting", "voting booth"]},
      {"text": "Sell tickets", "points": 15, "synonyms": ["sell tickets", "tickets", "pay toll", "toll booth"]},
      {"text": "Eat", "points": 7, "synonyms": ["eat", "dinner", "restaurant"]}
    ]
  },
  {
    "question": "Name something you often feel sleepy while doing.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Reading", "points": 49, "synonyms": ["reading", "read", "book"]},
      {"text": "Driving", "points": 28, "synonyms": ["driving", "drive", "road trip"]},
      {"text": "Watching TV", "points": 10, "synonyms": ["watching tv", "tv", "movie"]},
      {"text": "Working", "points": 6, "synonyms": ["working", "work", "meetings", "desk"]},
      {"text": "Homework", "points": 4, "synonyms": ["homework", "studying", "class"]},
      {"text": "Eating", "points": 3, "synonyms": ["eating", "after eating", "big meal"]}
    ]
  },
  {
    "question": "Name a reason your bathroom is better than an outhouse.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Running water", "points": 26, "synonyms": ["running water", "water", "sink", "shower"]},
      {"text": "Cleaner", "points": 22, "synonyms": ["cleaner", "clean", "no bugs", "sanitary"]},
      {"text": "It's inside", "points": 17, "synonyms": ["inside", "indoors", "closer"]},
      {"text": "No smell", "points": 13, "synonyms": ["no smell", "smells better", "less stink"]},
      {"text": "Heated", "points": 13, "synonyms": ["heated", "warm", "ac", "air conditioning"]},
      {"text": "Flush toilet", "points": 9, "synonyms": ["flush toilet", "flushes", "plumbing"]}
    ]
  },
  {
    "question": "Name a job where employees must get tired arms.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Construction worker", "points": 32, "synonyms": ["construction", "carpenter", "builder"]},
      {"text": "Movers", "points": 26, "synonyms": ["movers", "moving", "lifting"]},
      {"text": "Parcel delivery", "points": 20, "synonyms": ["parcel delivery", "ups", "fedex", "delivery driver", "mailman"]},
      {"text": "Hairdresser", "points": 13, "synonyms": ["hairdresser", "barber", "hair stylist"]},
      {"text": "Traffic cop", "points": 5, "synonyms": ["traffic cop", "crossing guard", "police"]},
      {"text": "Food server", "points": 4, "synonyms": ["food server", "waiter", "waitress", "server"]}
    ]
  },
  {
    "question": "Name a specific food that someone with high cholesterol might give up.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Eggs", "points": 37, "synonyms": ["eggs", "egg yolks"]},
      {"text": "Butter", "points": 15, "synonyms": ["butter", "margarine", "dairy"]},
      {"text": "Bacon", "points": 15, "synonyms": ["bacon", "pork", "sausage"]},
      {"text": "Fried chicken", "points": 12, "synonyms": ["fried chicken", "fried food", "fast food"]},
      {"text": "Pizza", "points": 11, "synonyms": ["pizza", "cheese"]},
      {"text": "French fries", "points": 10, "synonyms": ["french fries", "fries", "red meat", "steak"]}
    ]
  },
  {
    "question": "Name a way you might be able to tell your baby is really an alien.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Strange appearance", "points": 32, "synonyms": ["strange appearance", "green skin", "looks weird", "big head"]},
      {"text": "Weird eyes", "points": 30, "synonyms": ["weird eyes", "big eyes", "black eyes", "three eyes"]},
      {"text": "Large ears", "points": 12, "synonyms": ["large ears", "pointy ears", "big ears"]},
      {"text": "Antennas", "points": 10, "synonyms": ["antennas", "antennae"]},
      {"text": "Strange speech", "points": 10, "synonyms": ["speech", "talking early", "weird noises", "alien language"]},
      {"text": "He can fly", "points": 6, "synonyms": ["fly", "flying", "floats", "levitates"]}
    ]
  },
  {
    "question": "What might somebody do that would annoy fellow theater-goers at a play?",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Talk loudly", "points": 82, "synonyms": ["talk loudly", "talking", "whispering", "chatting"]},
      {"text": "Use their phone", "points": 6, "synonyms": ["phone", "use phone", "ringing", "texting"]},
      {"text": "Cough", "points": 3, "synonyms": ["cough", "coughing", "sneeze"]},
      {"text": "Laugh loudly", "points": 3, "synonyms": ["laugh", "laughing", "annoying laugh"]},
      {"text": "Snore", "points": 3, "synonyms": ["snore", "snoring", "sleeping"]},
      {"text": "Heckle", "points": 3, "synonyms": ["heckle", "yell", "boo", "eating"]}
    ]
  },
  {
    "question": "Name a popular pickup line.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Do I know you?", "points": 36, "synonyms": ["do i know you", "havent we met"]},
      {"text": "Hey baby", "points": 30, "synonyms": ["hey baby", "hey gorgeous", "hey sexy"]},
      {"text": "What's your sign?", "points": 13, "synonyms": ["whats your sign", "your sign", "astrology"]},
      {"text": "Did it hurt when you fell from heaven?", "points": 10, "synonyms": ["fell from heaven", "angel", "heaven"]},
      {"text": "Do you come here often?", "points": 7, "synonyms": ["come here often", "here often"]},
      {"text": "How you doin'?", "points": 4, "synonyms": ["how you doing", "how you doin", "buy you a drink"]}
    ]
  },
// === 218-262: Real Family Feud (Batch 2 of 2) ===
  {
    "question": "Name a food that's baked in the oven, but can't be cooked in the microwave.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Cake", "points": 47, "synonyms": ["cake", "cupcakes", "brownies"]},
      {"text": "Chicken", "points": 15, "synonyms": ["chicken", "turkey", "poultry"]},
      {"text": "Bread", "points": 14, "synonyms": ["bread", "biscuits", "rolls", "loaf"]},
      {"text": "Cookies", "points": 12, "synonyms": ["cookies", "chocolate chip cookies"]},
      {"text": "Pie", "points": 8, "synonyms": ["pie", "apple pie", "pumpkin pie"]},
      {"text": "Roast", "points": 4, "synonyms": ["roast", "pot roast", "beef", "ham"]}
    ]
  },
  {
    "question": "Name something about a teddy bear that's different from a real bear.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Huggable", "points": 31, "synonyms": ["huggable", "cuddly", "cute", "friendly"]},
      {"text": "Stuffed", "points": 20, "synonyms": ["stuffed", "cotton", "fake", "not alive", "toy"]},
      {"text": "Smaller", "points": 17, "synonyms": ["smaller", "small", "tiny", "size"]},
      {"text": "Softer", "points": 13, "synonyms": ["softer", "soft", "plush", "fluffy"]},
      {"text": "No teeth", "points": 11, "synonyms": ["no teeth", "no claws", "doesnt bite"]},
      {"text": "Safe", "points": 8, "synonyms": ["safe", "harmless", "wont eat you", "gentle"]}
    ]
  },
  {
    "question": "In the store, name a product that you might choose because it's soft.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Toilet paper", "points": 36, "synonyms": ["toilet paper", "tp", "charmin", "tissue"]},
      {"text": "Bread", "points": 24, "synonyms": ["bread", "rolls", "buns", "loaf"]},
      {"text": "Pillow", "points": 18, "synonyms": ["pillow", "pillows", "cushion"]},
      {"text": "Blanket", "points": 15, "synonyms": ["blanket", "throw", "comforter", "sheets"]},
      {"text": "Towel", "points": 4, "synonyms": ["towel", "bath towel", "washcloth"]},
      {"text": "Shirt", "points": 3, "synonyms": ["shirt", "sweater", "clothes", "socks"]}
    ]
  },
  {
    "question": "Besides swimming, name something people do to stay cool in the summer.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Cold drinks", "points": 27, "synonyms": ["cold drinks", "water", "lemonade", "iced tea", "soda", "beer"]},
      {"text": "Eat ice cream", "points": 19, "synonyms": ["ice cream", "popsicle", "snow cone", "slushie"]},
      {"text": "Use a fan", "points": 18, "synonyms": ["fan", "use a fan", "ceiling fan"]},
      {"text": "Cold shower", "points": 15, "synonyms": ["cold shower", "shower", "bath", "sprinkler"]},
      {"text": "Air conditioning", "points": 15, "synonyms": ["ac", "air conditioning", "stay inside"]},
      {"text": "Sit in the shade", "points": 6, "synonyms": ["shade", "sit in shade", "tree", "umbrella"]}
    ]
  },
  {
    "question": "Name something that you would wear to a wedding in the desert.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Sandals", "points": 38, "synonyms": ["sandals", "flip flops", "open toe shoes"]},
      {"text": "Bathing suit", "points": 24, "synonyms": ["bathing suit", "swimsuit", "bikini"]},
      {"text": "Sundress", "points": 16, "synonyms": ["sundress", "sun dress", "light dress", "dress"]},
      {"text": "Sun hat", "points": 11, "synonyms": ["sun hat", "hat", "sunglasses"]},
      {"text": "Shorts", "points": 8, "synonyms": ["shorts", "khakis", "linen"]},
      {"text": "Sunscreen", "points": 3, "synonyms": ["sunscreen", "sunblock", "spf"]}
    ]
  },
  {
    "question": "Name something romantic you hope to still do with your partner when you're 80.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Kiss", "points": 31, "synonyms": ["kiss", "kissing", "make out", "smooch"]},
      {"text": "Hold hands", "points": 27, "synonyms": ["hold hands", "holding hands", "cuddle"]},
      {"text": "Intimacy", "points": 22, "synonyms": ["intimacy", "sex", "make love", "sleep together"]},
      {"text": "Dance", "points": 9, "synonyms": ["dance", "dancing", "slow dance"]},
      {"text": "Go on dates", "points": 6, "synonyms": ["dates", "go on dates", "dinner", "travel"]},
      {"text": "Take walks", "points": 5, "synonyms": ["walks", "take walks", "walk on the beach"]}
    ]
  },
  {
    "question": "Tell me a situation that makes just about everyone nervous.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Wedding", "points": 28, "synonyms": ["wedding", "getting married", "proposing"]},
      {"text": "Dating", "points": 22, "synonyms": ["dating", "first date", "blind date"]},
      {"text": "Job interview", "points": 17, "synonyms": ["job interview", "interview", "new job"]},
      {"text": "Doctor appointment", "points": 14, "synonyms": ["doctor", "doctor appt", "dentist", "surgery"]},
      {"text": "Public speaking", "points": 13, "synonyms": ["public speaking", "speech", "presentation", "stage fright"]},
      {"text": "Taking a test", "points": 6, "synonyms": ["test", "taking a test", "exam", "driving test"]}
    ]
  },
  {
    "question": "Name something that's fake on WWF wrestling.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Blood", "points": 42, "synonyms": ["blood", "fake blood", "bleeding"]},
      {"text": "Wrestling", "points": 35, "synonyms": ["wrestling", "fighting", "punches", "kicks", "matches"]},
      {"text": "Bodies", "points": 10, "synonyms": ["bodies", "muscles", "steroids", "implants"]},
      {"text": "Names", "points": 7, "synonyms": ["names", "stage names", "personas", "storylines"]},
      {"text": "Injuries", "points": 3, "synonyms": ["injuries", "pain", "getting hurt"]},
      {"text": "Tan", "points": 3, "synonyms": ["tan", "spray tan", "hair"]}
    ]
  },
  {
    "question": "Name something that tastes better with salt on it.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "French fries", "points": 32, "synonyms": ["french fries", "fries", "potatoes"]},
      {"text": "Eggs", "points": 23, "synonyms": ["eggs", "hard boiled eggs", "scrambled eggs"]},
      {"text": "Potato chips", "points": 13, "synonyms": ["potato chips", "chips", "popcorn", "pretzels"]},
      {"text": "Corn on the cob", "points": 11, "synonyms": ["corn", "corn on the cob"]},
      {"text": "Meat", "points": 11, "synonyms": ["meat", "steak", "chicken", "burgers"]},
      {"text": "Tomatoes", "points": 10, "synonyms": ["tomatoes", "watermelon", "vegetables"]}
    ]
  },
  {
    "question": "Name a reason you may not be able to get home for the holidays.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Sick", "points": 33, "synonyms": ["sick", "ill", "flu", "hospital"]},
      {"text": "Work", "points": 27, "synonyms": ["work", "job", "cant get off work", "military"]},
      {"text": "Broke", "points": 23, "synonyms": ["broke", "no money", "expensive", "cant afford"]},
      {"text": "Far away", "points": 8, "synonyms": ["far away", "distance", "live far", "bad weather", "flight canceled"]},
      {"text": "Car problems", "points": 5, "synonyms": ["car problems", "car broke down", "no car"]},
      {"text": "Too much homework", "points": 4, "synonyms": ["homework", "school", "exams", "finals"]}
    ]
  },
  {
    "question": "Name something a kid might use to slide down the stairs.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Pillow", "points": 30, "synonyms": ["pillow", "cushion"]},
      {"text": "Cardboard box", "points": 23, "synonyms": ["cardboard box", "box", "cardboard"]},
      {"text": "Blanket", "points": 22, "synonyms": ["blanket", "sleeping bag", "sheet"]},
      {"text": "Their behind", "points": 9, "synonyms": ["behind", "butt", "bottom", "rear end"]},
      {"text": "Mattress", "points": 8, "synonyms": ["mattress", "air mattress", "sled"]},
      {"text": "Towel", "points": 8, "synonyms": ["towel", "laundry basket", "tray"]}
    ]
  },
  {
    "question": "Name something many people buy with a credit card instead of cash.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Clothes", "points": 31, "synonyms": ["clothes", "shoes", "shopping"]},
      {"text": "Car", "points": 23, "synonyms": ["car", "vehicle", "truck"]},
      {"text": "Gas", "points": 19, "synonyms": ["gas", "fuel", "gasoline"]},
      {"text": "Food", "points": 16, "synonyms": ["food", "groceries", "dinner", "restaurant"]},
      {"text": "Furniture", "points": 7, "synonyms": ["furniture", "couch", "mattress", "appliances"]},
      {"text": "TV", "points": 4, "synonyms": ["tv", "electronics", "computer", "plane tickets"]}
    ]
  },
  {
    "question": "Name a food that some people prefer to eat burnt.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Toast", "points": 40, "synonyms": ["toast", "bread", "bagel"]},
      {"text": "Marshmallow", "points": 19, "synonyms": ["marshmallow", "marshmallows", "smores"]},
      {"text": "Popcorn", "points": 13, "synonyms": ["popcorn"]},
      {"text": "Steak", "points": 12, "synonyms": ["steak", "meat", "burger", "well done"]},
      {"text": "Bacon", "points": 10, "synonyms": ["bacon", "crispy bacon"]},
      {"text": "Hot dogs", "points": 6, "synonyms": ["hot dogs", "hot dog", "sausage", "pizza"]}
    ]
  },
  {
    "question": "Name an activity people commonly take up after retirement.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Golf", "points": 49, "synonyms": ["golf", "golfing"]},
      {"text": "Gardening", "points": 18, "synonyms": ["gardening", "garden", "yard work"]},
      {"text": "Traveling", "points": 17, "synonyms": ["traveling", "travel", "cruises", "rv"]},
      {"text": "Fishing", "points": 10, "synonyms": ["fishing", "boating", "hunting"]},
      {"text": "Playing an instrument", "points": 3, "synonyms": ["instrument", "piano", "guitar", "music"]},
      {"text": "Knitting", "points": 3, "synonyms": ["knitting", "crochet", "sewing", "crafts"]}
    ]
  },
  {
    "question": "At a party where you don't know anyone, how might you pass the time?",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Drink", "points": 43, "synonyms": ["drink", "drinking", "bar", "alcohol"]},
      {"text": "Dance", "points": 23, "synonyms": ["dance", "dancing"]},
      {"text": "Eat", "points": 21, "synonyms": ["eat", "eating", "food", "snacks", "buffet"]},
      {"text": "Watch TV", "points": 7, "synonyms": ["watch tv", "tv", "phone", "people watch"]},
      {"text": "Introduce yourself", "points": 3, "synonyms": ["introduce yourself", "mingle", "talk", "meet people"]},
      {"text": "Listen to music", "points": 3, "synonyms": ["listen to music", "music"]}
    ]
  },
  {
    "question": "Name something that both a dental office and a spa might have.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Chair", "points": 30, "synonyms": ["chair", "chairs", "recliner"]},
      {"text": "Water", "points": 30, "synonyms": ["water", "fountain", "sink"]},
      {"text": "Magazines", "points": 14, "synonyms": ["magazines", "books", "reading material"]},
      {"text": "Towels", "points": 9, "synonyms": ["towels", "hot towels", "bibs"]},
      {"text": "Waiting room", "points": 9, "synonyms": ["waiting room", "lobby", "receptionist"]},
      {"text": "Music", "points": 8, "synonyms": ["music", "relaxing music", "radio"]}
    ]
  },
  {
    "question": "Name a football bowl game.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Super Bowl", "points": 51, "synonyms": ["super bowl", "superbowl"]},
      {"text": "Rose Bowl", "points": 26, "synonyms": ["rose bowl"]},
      {"text": "Sugar Bowl", "points": 12, "synonyms": ["sugar bowl"]},
      {"text": "Cotton Bowl", "points": 5, "synonyms": ["cotton bowl"]},
      {"text": "Orange Bowl", "points": 4, "synonyms": ["orange bowl"]},
      {"text": "Peach Bowl", "points": 2, "synonyms": ["peach bowl", "fiesta bowl", "pro bowl"]}
    ]
  },
  {
    "question": "Name something a hotel guest calls the front desk to ask about.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Room service", "points": 33, "synonyms": ["room service", "food", "restaurant"]},
      {"text": "Getting more towels", "points": 27, "synonyms": ["towels", "more towels", "pillows", "blankets", "toiletries"]},
      {"text": "Wake-up call", "points": 24, "synonyms": ["wake up call", "wakeup call", "alarm"]},
      {"text": "Check-out time", "points": 9, "synonyms": ["check out time", "checkout", "late checkout"]},
      {"text": "Noise", "points": 4, "synonyms": ["noise", "loud neighbors", "complaint"]},
      {"text": "Phone message", "points": 3, "synonyms": ["phone message", "messages", "wifi", "pool hours"]}
    ]
  },
  {
    "question": "Name something that may be found washed up on the beach.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Seashells", "points": 24, "synonyms": ["seashells", "sea shells", "shells", "starfish"]},
      {"text": "Seaweed", "points": 24, "synonyms": ["seaweed", "kelp", "algae"]},
      {"text": "Bottle", "points": 19, "synonyms": ["bottle", "message in a bottle", "glass"]},
      {"text": "Whale", "points": 16, "synonyms": ["whale", "fish", "dead fish", "jellyfish", "shark"]},
      {"text": "Garbage", "points": 11, "synonyms": ["garbage", "trash", "plastic", "driftwood"]},
      {"text": "Shoes", "points": 6, "synonyms": ["shoes", "flip flops", "sandals", "clothes"]}
    ]
  },
  {
    "question": "Name a U.S. state whose residents say 'Y'all.'",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Texas", "points": 52, "synonyms": ["texas", "tx"]},
      {"text": "Georgia", "points": 15, "synonyms": ["georgia", "ga"]},
      {"text": "Alabama", "points": 12, "synonyms": ["alabama", "al"]},
      {"text": "Kentucky", "points": 9, "synonyms": ["kentucky", "ky"]},
      {"text": "Tennessee", "points": 6, "synonyms": ["tennessee", "tn"]},
      {"text": "South Carolina", "points": 6, "synonyms": ["south carolina", "sc", "north carolina", "mississippi"]}
    ]
  },
  {
    "question": "Name something you'll find on the breakfast menu no matter what kind of restaurant you're at.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Eggs", "points": 37, "synonyms": ["eggs", "omelet", "scrambled eggs"]},
      {"text": "Coffee", "points": 32, "synonyms": ["coffee", "tea"]},
      {"text": "Pancakes", "points": 17, "synonyms": ["pancakes", "waffles", "french toast"]},
      {"text": "Bacon", "points": 6, "synonyms": ["bacon", "sausage", "ham"]},
      {"text": "Juice", "points": 4, "synonyms": ["juice", "orange juice", "oj"]},
      {"text": "Toast", "points": 4, "synonyms": ["toast", "bread", "bagel"]}
    ]
  },
  {
    "question": "Name a gift that's great to give to children if you don't live with them.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Drum", "points": 31, "synonyms": ["drum", "drums", "drum set"]},
      {"text": "Candy", "points": 23, "synonyms": ["candy", "sugar", "sweets", "chocolate"]},
      {"text": "Dog", "points": 16, "synonyms": ["dog", "puppy", "pet", "cat"]},
      {"text": "Horn", "points": 12, "synonyms": ["horn", "whistle", "trumpet", "kazoo", "noisemaker"]},
      {"text": "Guitar", "points": 11, "synonyms": ["guitar", "piano", "instrument", "loud toy"]},
      {"text": "Toy gun", "points": 7, "synonyms": ["toy gun", "nerf gun", "water gun", "slime"]}
    ]
  },
  {
    "question": "Name an organization that's only for females.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "MADD", "points": 21, "synonyms": ["madd", "mothers against drunk driving"]},
      {"text": "Sorority", "points": 21, "synonyms": ["sorority", "sororities"]},
      {"text": "WNBA", "points": 19, "synonyms": ["wnba", "lpga"]},
      {"text": "NOW", "points": 17, "synonyms": ["now", "national organization for women"]},
      {"text": "Girl Scouts", "points": 16, "synonyms": ["girl scouts", "brownies"]},
      {"text": "WIC Program", "points": 6, "synonyms": ["wic", "wic program", "ywca", "curves"]}
    ]
  },
  {
    "question": "Name a profession where you might be fired if you lost your voice.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Singer", "points": 56, "synonyms": ["singer", "musician", "vocalist"]},
      {"text": "Radio host", "points": 16, "synonyms": ["radio host", "dj", "announcer", "news anchor"]},
      {"text": "Teacher", "points": 11, "synonyms": ["teacher", "professor", "coach"]},
      {"text": "Receptionist", "points": 9, "synonyms": ["receptionist", "operator", "customer service"]},
      {"text": "Telemarketer", "points": 5, "synonyms": ["telemarketer", "salesperson", "call center"]},
      {"text": "Actor", "points": 3, "synonyms": ["actor", "actress", "auctioneer", "voice actor"]}
    ]
  },
  {
    "question": "Name something you shouldn't squeeze too tightly.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Baby", "points": 24, "synonyms": ["baby", "child", "puppy", "pet"]},
      {"text": "Vegetables", "points": 22, "synonyms": ["vegetables", "tomatoes", "fruit", "produce"]},
      {"text": "Eggs", "points": 16, "synonyms": ["eggs", "egg"]},
      {"text": "Balloon", "points": 14, "synonyms": ["balloon", "water balloon"]},
      {"text": "Charmin tissue", "points": 12, "synonyms": ["charmin", "toilet paper", "tissue"]},
      {"text": "Bread", "points": 12, "synonyms": ["bread", "toothpaste", "juice box"]}
    ]
  },
  {
    "question": "Name the part of the wedding that the bride and groom might do more out of tradition than choice.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Vows", "points": 37, "synonyms": ["vows", "wedding vows", "obey"]},
      {"text": "Kiss on command", "points": 24, "synonyms": ["kiss", "kiss on command", "clinking glasses"]},
      {"text": "Dance", "points": 18, "synonyms": ["dance", "first dance", "father daughter dance"]},
      {"text": "Cut the cake", "points": 10, "synonyms": ["cut the cake", "cake", "smash cake"]},
      {"text": "Throw the bouquet", "points": 6, "synonyms": ["bouquet", "throw bouquet", "garter"]},
      {"text": "Bridal song", "points": 5, "synonyms": ["bridal song", "wedding march", "walk down aisle"]}
    ]
  },
  {
    "question": "Name something you see or hear that reminds you of an ex.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Song", "points": 63, "synonyms": ["song", "music", "radio"]},
      {"text": "Voice", "points": 13, "synonyms": ["voice", "laugh", "cologne", "perfume"]},
      {"text": "Photo", "points": 9, "synonyms": ["photo", "picture", "pictures"]},
      {"text": "Movie", "points": 6, "synonyms": ["movie", "tv show", "restaurant"]},
      {"text": "Name", "points": 6, "synonyms": ["name", "their name"]},
      {"text": "Car", "points": 3, "synonyms": ["car", "truck", "vehicle"]}
    ]
  },
  {
    "question": "Name something made with ginger.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Cookies", "points": 61, "synonyms": ["cookies", "gingerbread", "gingersnaps"]},
      {"text": "Ginger ale", "points": 13, "synonyms": ["ginger ale", "soda", "ginger beer"]},
      {"text": "Pumpkin pie", "points": 11, "synonyms": ["pumpkin pie", "pie"]},
      {"text": "Tea", "points": 7, "synonyms": ["tea", "ginger tea"]},
      {"text": "Ginger chicken", "points": 6, "synonyms": ["ginger chicken", "stir fry", "sushi", "asian food"]},
      {"text": "Carrot cake", "points": 2, "synonyms": ["carrot cake", "cake", "spice cake"]}
    ]
  },
  {
    "question": "Name something a person with extra long arms would be good at.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Sports", "points": 53, "synonyms": ["sports", "basketball", "boxing", "swimming"]},
      {"text": "Reaching", "points": 27, "synonyms": ["reaching", "grabbing things", "high shelves"]},
      {"text": "Hugging", "points": 6, "synonyms": ["hugging", "hugs", "group hug"]},
      {"text": "Rock climbing", "points": 6, "synonyms": ["rock climbing", "climbing", "climbing trees"]},
      {"text": "Painting ceilings", "points": 5, "synonyms": ["painting", "paint ceilings", "washing windows"]},
      {"text": "Changing lightbulbs", "points": 3, "synonyms": ["lightbulbs", "change lightbulbs", "dusting"]}
    ]
  },
  {
    "question": "Name something a kid would do after school to make an extra buck.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Mow lawns", "points": 51, "synonyms": ["mow lawns", "cut grass", "yard work", "rake leaves"]},
      {"text": "Babysit", "points": 18, "synonyms": ["babysit", "babysitting", "walk dogs"]},
      {"text": "Paper route", "points": 10, "synonyms": ["paper route", "deliver newspapers"]},
      {"text": "Sell lemonade", "points": 8, "synonyms": ["lemonade", "lemonade stand", "sell candy"]},
      {"text": "Wash cars", "points": 8, "synonyms": ["wash cars", "car wash"]},
      {"text": "Chores", "points": 5, "synonyms": ["chores", "clean", "dishes", "shovel snow"]}
    ]
  },
  {
    "question": "Complete this sentence: I'd never date someone who had bad ___.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Breath", "points": 43, "synonyms": ["breath", "bad breath", "teeth"]},
      {"text": "Hair", "points": 28, "synonyms": ["hair", "haircut"]},
      {"text": "Manners", "points": 12, "synonyms": ["manners", "etiquette", "rude"]},
      {"text": "Attitude", "points": 8, "synonyms": ["attitude", "temper", "personality"]},
      {"text": "Hygiene", "points": 5, "synonyms": ["hygiene", "body odor", "bo", "smell"]},
      {"text": "Credit", "points": 4, "synonyms": ["credit", "finances", "habits", "reputation"]}
    ]
  },
  {
    "question": "Name someone the groom might not want at his bachelor party.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Bride", "points": 36, "synonyms": ["bride", "fiancee", "wife"]},
      {"text": "Ex", "points": 21, "synonyms": ["ex", "ex girlfriend", "old flame"]},
      {"text": "Dancer", "points": 16, "synonyms": ["dancer", "stripper"]},
      {"text": "Mom", "points": 14, "synonyms": ["mom", "mother", "mother in law"]},
      {"text": "Dad", "points": 7, "synonyms": ["dad", "father", "priest", "pastor"]},
      {"text": "Father-in-law", "points": 6, "synonyms": ["father in law", "in laws", "her dad", "boss"]}
    ]
  },
  {
    "question": "Name something you'd like to have in your backyard.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Pool", "points": 64, "synonyms": ["pool", "swimming pool", "hot tub"]},
      {"text": "Garden", "points": 13, "synonyms": ["garden", "flowers", "trees"]},
      {"text": "Swingset", "points": 10, "synonyms": ["swingset", "swing", "playground", "trampoline"]},
      {"text": "Grill", "points": 6, "synonyms": ["grill", "bbq", "fire pit", "patio", "deck"]},
      {"text": "Fence", "points": 4, "synonyms": ["fence", "privacy fence", "shed"]},
      {"text": "Fountain", "points": 3, "synonyms": ["fountain", "pond", "gazebo"]}
    ]
  },
  {
    "question": "Tell me something you only do when you're sick.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Nap", "points": 38, "synonyms": ["nap", "sleep", "stay in bed", "rest"]},
      {"text": "Vomit", "points": 34, "synonyms": ["vomit", "throw up", "puke", "cough", "blow nose"]},
      {"text": "Take medicine", "points": 14, "synonyms": ["medicine", "take medicine", "cough syrup", "nyquil", "pills"]},
      {"text": "Eat soup", "points": 8, "synonyms": ["soup", "chicken soup", "eat soup", "tea"]},
      {"text": "Stay home from work", "points": 3, "synonyms": ["stay home", "call in sick", "skip work", "miss school"]},
      {"text": "Go to the doctor", "points": 3, "synonyms": ["doctor", "go to doctor", "hospital", "take temperature"]}
    ]
  },
  {
    "question": "Name a form of technology that some people refuse to use.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Computer", "points": 34, "synonyms": ["computer", "laptop", "internet", "email"]},
      {"text": "Cell phone", "points": 28, "synonyms": ["cell phone", "smartphone", "phone", "texting"]},
      {"text": "TV", "points": 18, "synonyms": ["tv", "television", "cable"]},
      {"text": "Microwave", "points": 9, "synonyms": ["microwave", "dishwasher"]},
      {"text": "Car", "points": 7, "synonyms": ["car", "self checkout", "atm"]},
      {"text": "GPS", "points": 4, "synonyms": ["gps", "navigation", "maps", "smartwatch"]}
    ]
  },
  {
    "question": "Name something that probably drops in sales in the winter.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Swimsuit", "points": 38, "synonyms": ["swimsuit", "bathing suit", "bikini"]},
      {"text": "Summer clothing", "points": 19, "synonyms": ["summer clothes", "shorts", "sandals", "flip flops", "sunglasses"]},
      {"text": "Pool equipment", "points": 17, "synonyms": ["pool", "pool supplies", "pool toys", "sunscreen"]},
      {"text": "Lawn care", "points": 14, "synonyms": ["lawn care", "lawnmower", "gardening", "grill"]},
      {"text": "Ice cream", "points": 7, "synonyms": ["ice cream", "popsicles", "lemonade"]},
      {"text": "Air conditioner", "points": 5, "synonyms": ["air conditioner", "ac", "fan"]}
    ]
  },
  {
    "question": "Name something a telemarketer probably hates about their job.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "People hanging up", "points": 55, "synonyms": ["hanging up", "hang ups", "click"]},
      {"text": "Rude people", "points": 24, "synonyms": ["rude people", "yelling", "cursing", "mean customers"]},
      {"text": "Getting rejected", "points": 13, "synonyms": ["rejection", "hearing no", "no sales"]},
      {"text": "Making phone calls", "points": 4, "synonyms": ["phone calls", "talking all day", "calling"]},
      {"text": "Asking questions", "points": 2, "synonyms": ["asking questions", "reading script", "script"]},
      {"text": "Boring", "points": 2, "synonyms": ["boring", "low pay", "hours"]}
    ]
  },
  {
    "question": "Name something a husband might forget to take to the hospital when his wife is having a baby.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Suitcase", "points": 46, "synonyms": ["suitcase", "overnight bag", "hospital bag", "luggage"]},
      {"text": "His wife", "points": 20, "synonyms": ["wife", "her", "his wife"]},
      {"text": "Extra clothes", "points": 19, "synonyms": ["clothes", "extra clothes", "pajamas", "shoes"]},
      {"text": "Baby bag", "points": 6, "synonyms": ["baby bag", "diaper bag", "diapers", "camera"]},
      {"text": "Flowers", "points": 5, "synonyms": ["flowers", "wallet", "phone", "charger"]},
      {"text": "Car seat", "points": 4, "synonyms": ["car seat", "stroller", "blanket"]}
    ]
  },
  {
    "question": "Name an occupation in which one spends his day cutting.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Barber", "points": 42, "synonyms": ["barber", "hairdresser", "hair stylist"]},
      {"text": "Butcher", "points": 27, "synonyms": ["butcher", "chef", "cook"]},
      {"text": "Gardener", "points": 13, "synonyms": ["gardener", "landscaper", "lawn care", "florist"]},
      {"text": "Tailor", "points": 10, "synonyms": ["tailor", "seamstress", "fashion designer"]},
      {"text": "Lumberjack", "points": 5, "synonyms": ["lumberjack", "logger", "tree trimmer"]},
      {"text": "Carpenter", "points": 3, "synonyms": ["carpenter", "construction", "surgeon"]}
    ]
  },
  {
    "question": "When you're stressed out, name the part of your body where you feel it most.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Head", "points": 42, "synonyms": ["head", "headache", "temples", "mind"]},
      {"text": "Neck", "points": 24, "synonyms": ["neck", "stiff neck"]},
      {"text": "Back", "points": 19, "synonyms": ["back", "lower back", "spine"]},
      {"text": "Shoulders", "points": 11, "synonyms": ["shoulders", "upper back"]},
      {"text": "Feet", "points": 2, "synonyms": ["feet", "legs", "stomach"]},
      {"text": "Chest", "points": 2, "synonyms": ["chest", "heart"]}
    ]
  },
  {
    "question": "Name something you'd be surprised to hear a six-month-old baby has already learned how to do.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Walk", "points": 60, "synonyms": ["walk", "walking", "stand", "run"]},
      {"text": "Talk", "points": 21, "synonyms": ["talk", "talking", "speak", "full sentences"]},
      {"text": "Read", "points": 6, "synonyms": ["read", "reading", "write"]},
      {"text": "Eat on their own", "points": 6, "synonyms": ["eat", "feed themselves", "use a spoon", "potty train"]},
      {"text": "Hold a bottle", "points": 4, "synonyms": ["hold bottle", "drink from cup"]},
      {"text": "Crawl", "points": 3, "synonyms": ["crawl", "crawling", "swim"]}
    ]
  },
  {
    "question": "Name something babies and puppies have in common.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Cute", "points": 38, "synonyms": ["cute", "adorable", "small", "soft"]},
      {"text": "Drooling", "points": 19, "synonyms": ["drooling", "drool", "slobber", "spit up"]},
      {"text": "Need attention", "points": 15, "synonyms": ["need attention", "needy", "high maintenance"]},
      {"text": "Playful", "points": 10, "synonyms": ["playful", "chew things", "curious"]},
      {"text": "Sleep a lot", "points": 9, "synonyms": ["sleep", "sleep a lot", "nap"]},
      {"text": "Cry", "points": 9, "synonyms": ["cry", "crying", "whine", "poop", "messy"]}
    ]
  },
  {
    "question": "Name an animal that travels in groups.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Birds", "points": 38, "synonyms": ["birds", "geese", "ducks", "flock"]},
      {"text": "Wolves", "points": 19, "synonyms": ["wolves", "wolf", "dogs", "pack"]},
      {"text": "Fish", "points": 17, "synonyms": ["fish", "dolphins", "whales", "school"]},
      {"text": "Lions", "points": 13, "synonyms": ["lions", "pride"]},
      {"text": "Elephants", "points": 9, "synonyms": ["elephants", "elephant", "cattle", "cows", "buffalo"]},
      {"text": "Deer", "points": 4, "synonyms": ["deer", "antelopes", "zebras", "monkeys"]}
    ]
  },
  {
    "question": "Name something people might do with a rental car that they wouldn't do with their own car.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Speed", "points": 44, "synonyms": ["speed", "speeding", "drive fast", "race"]},
      {"text": "Not clean it", "points": 16, "synonyms": ["not clean it", "leave trash", "make a mess", "eat in it"]},
      {"text": "Travel far", "points": 14, "synonyms": ["travel far", "road trip", "put miles on it", "off road"]},
      {"text": "Smoke in it", "points": 10, "synonyms": ["smoke", "smoke in it", "vape"]},
      {"text": "Crash it", "points": 8, "synonyms": ["crash", "crash it", "hit curbs", "scratch it"]},
      {"text": "Drive recklessly", "points": 8, "synonyms": ["drive recklessly", "burn rubber", "donuts", "rough driving"]}
    ]
  },
  {
    "question": "Name the job you wouldn't want to have if you worked at the circus.",
    "category": "Real Family Feud",
    "answers": [
      {"text": "Janitor", "points": 59, "synonyms": ["janitor", "poop scooper", "cleaner", "clean cages"]},
      {"text": "Clown", "points": 14, "synonyms": ["clown", "jester"]},
      {"text": "Lion tamer", "points": 13, "synonyms": ["lion tamer", "tiger tamer", "animal trainer"]},
      {"text": "Human cannonball", "points": 7, "synonyms": ["human cannonball", "cannonball", "cannon"]},
      {"text": "Tightrope walker", "points": 4, "synonyms": ["tightrope", "tightrope walker", "trapeze", "acrobat"]},
      {"text": "Elephant trainer", "points": 3, "synonyms": ["elephant trainer", "ringmaster", "sword swallower"]}
    ]
  }
];
