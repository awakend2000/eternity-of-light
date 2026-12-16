// Eternity Of Light product catalogue.
// To add a product: copy a line, change the ASIN (the 10-character code in the Amazon URL),
// name, blurb, category and who it's for. The affiliate tag is added automatically.
window.EOL_TAG = "thecryptore02-20";

window.EOL_CATEGORIES = [
  { id: "jewelry",     name: "Jewelry",              icon: "cross",    blurb: "Crosses, bracelets & faith you can wear" },
  { id: "gifts",       name: "Gifts",                icon: "gift",     blurb: "Meaningful gifts for every believer" },
  { id: "home",        name: "Home & Wall Art",      icon: "home",     blurb: "Fill your home with the Word" },
  { id: "books",       name: "Books & Bibles",       icon: "book",     blurb: "Bibles and best-selling Christian reads" },
  { id: "devotionals", name: "Devotionals",          icon: "sun",      blurb: "Daily time with Jesus, made simple" },
  { id: "crafts",      name: "Crafts & Journaling",  icon: "pen",      blurb: "Bible journaling, coloring & DIY" },
  { id: "kids",        name: "Kids",                 icon: "star",     blurb: "Raise little hearts in the faith" },
  { id: "apparel",     name: "Apparel",              icon: "shirt",    blurb: "Wear your faith out loud" }
];

// for: "her" | "him" | "kids" | "all"   featured: shows in "Most-loved right now"
window.EOL_PRODUCTS = [
  // Jewelry
  { asin: "B0DDHC3M9J", cat: "jewelry", for: "her", featured: true, name: "Dainty Gold Cross Necklace", blurb: "A delicate 14K gold-plated cross she'll wear every single day." },
  { asin: "B07QTJ1WWL", cat: "jewelry", for: "her", name: "Sparkling CZ Cross Necklace", blurb: "A classic cubic zirconia cross loved by thousands of women." },
  { asin: "B07CX3TM8Y", cat: "jewelry", for: "her", name: "Opal Cross Necklace", blurb: "A shimmering created-opal cross. A beautiful birthday or baptism gift." },
  { asin: "B0DSMSS5PQ", cat: "jewelry", for: "her", name: "Pearl & Cross Bracelet Stack", blurb: "Stackable gold beaded bracelets with a little cross charm." },
  { asin: "B0FDVKJ2N5", cat: "jewelry", for: "her", name: "Christian Cross Bracelet for Women", blurb: "A simple reminder of faith, ready to gift with a message card." },
  { asin: "B0CXDS93C4", cat: "jewelry", for: "him", featured: true, name: "Cross Bracelet for Men & Boys", blurb: "Rugged everyday style with a message card. A top seller for him." },
  { asin: "B07YWJWDSY", cat: "jewelry", for: "him", name: "Stainless Steel Cross Necklace for Men", blurb: "A strong, simple cross chain in lengths for teens and men." },
  { asin: "B0B2VTYGB5", cat: "jewelry", for: "all", name: "Sterling Silver Cross Pendant", blurb: "Solid 925 sterling silver cross with an adjustable chain." },
  { asin: "B09P1W6M28", cat: "jewelry", for: "kids", name: "Jesus Cross Silicone Bracelets", blurb: "Colorful wristbands for youth groups, VBS and stocking stuffers." },

  // Gifts
  { asin: "B0D3LM83KH", cat: "gifts", for: "her", featured: true, name: "\"Read This When\" Bible Verse Jar", blurb: "Scripture for anxious days, weary nights and grateful mornings." },
  { asin: "B0F96F3TJR", cat: "gifts", for: "him", name: "Bible Verse Jar for Men", blurb: "God's Word for every season, made for the men in your life." },
  { asin: "B0D7C6NPQ3", cat: "gifts", for: "her", featured: true, name: "Christian Gift Set for Women", blurb: "A faith-filled gift box to remind her she's seen and loved." },
  { asin: "B0FWJM7ND6", cat: "gifts", for: "him", name: "Christian Gift Basket for Men", blurb: "A thoughtful faith-based gift set for dads, husbands and pastors." },
  { asin: "B0CNW9XLK5", cat: "gifts", for: "all", name: "Wooden Pocket Prayer Cross", blurb: "A small cross to hold in prayer. Perfect for cards and care packages." },
  { asin: "B098CWW7ZF", cat: "gifts", for: "her", name: "Prayer Tea Gift Set", blurb: "90 tea bags, each with a prayer or verse for a quiet moment with God." },
  { asin: "B0D8KGYBGB", cat: "gifts", for: "her", name: "Bible Verse Flower Blanket", blurb: "A cozy blanket printed with scripture. Wrap her in God's promises." },
  { asin: "B085FQVCGS", cat: "gifts", for: "all", name: "\"So You Think You Know the Bible\" Game", blurb: "A fun Bible trivia game for family night and small groups." },
  { asin: "B06XC8S9DZ", cat: "gifts", for: "all", name: "\"The Lord Is With Me\" Coffee Mug", blurb: "Start every morning with a reminder of His presence." },

  // Home & Wall Art
  { asin: "B0GTJ4W822", cat: "home", for: "her", featured: true, name: "\"God Says I Am\" Decorative Sign", blurb: "Identity in Christ, displayed where she'll see it every day." },
  { asin: "B0D45BVCW7", cat: "home", for: "her", name: "\"Pray Over It\" Wall Art", blurb: "A soft pink print that's perfect for a bedroom or office." },
  { asin: "B07YB9G7HW", cat: "home", for: "all", name: "Handmade Wooden Wall Cross", blurb: "A simple, beautiful cross carved by hand for home or church." },
  { asin: "B0F8VFDG74", cat: "home", for: "all", name: "Rustic Metal Prayer Cross", blurb: "Farmhouse-style metal cross with the words of a prayer." },
  { asin: "B094NNLTFK", cat: "home", for: "all", name: "\"As for Me and My House\" Sign", blurb: "Joshua 24:15 for your entryway: we will serve the Lord." },
  { asin: "B09LXDFSV2", cat: "home", for: "all", name: "7-Tier Bible Verse Wall Art", blurb: "A rustic stack of scripture plaques that fills a wall with faith." },
  { asin: "B0CJXWXZ8X", cat: "home", for: "all", name: "Psalm 91 Scripture Print", blurb: "\"He who dwells in the shelter of the Most High.\" A powerful reminder." },
  { asin: "B0GZLX86WF", cat: "home", for: "all", featured: true, name: "2027 Bible Verse-a-Day Calendar", blurb: "365 days of scripture on your desk or kitchen counter." },

  // Books & Bibles
  { asin: "1400356822", cat: "books", for: "all", featured: true, name: "Contend", blurb: "Philip Anthony Mitchell on standing boldly for biblical truth." },
  { asin: "1668236567", cat: "books", for: "all", name: "Theo of Golden", blurb: "Allen Levi's beloved novel about kindness, grace and seeing people." },
  { asin: "083077744X", cat: "books", for: "kids", featured: true, name: "The Action Bible", blurb: "God's story in vivid, comic-style art. Loved by kids and teens." },
  { asin: "1639529896", cat: "books", for: "all", name: "KJV Giant Print Bible", blurb: "Easy-to-read giant print, red letter, with thumb index." },
  { asin: "0060652926", cat: "books", for: "all", name: "Mere Christianity", blurb: "C.S. Lewis's timeless case for the Christian faith." },
  { asin: "0060652934", cat: "books", for: "all", name: "The Screwtape Letters", blurb: "C.S. Lewis's brilliant look at temptation and spiritual warfare." },
  { asin: "1400357942", cat: "books", for: "all", name: "The Origin of Hymns", blurb: "The stories behind the hymns the church has sung for centuries." },
  { asin: "0764243667", cat: "books", for: "all", name: "The Jesus Discoveries", blurb: "10 historic finds that bring us face-to-face with Jesus." },

  // Devotionals
  { asin: "164272842X", cat: "devotionals", for: "him", featured: true, name: "One Minute With God for Men", blurb: "365 one-minute devotions for busy men of faith." },
  { asin: "1642723991", cat: "devotionals", for: "all", name: "Walking With God (Large Print)", blurb: "David Jeremiah's 365 daily devotions in easy-to-read print." },
  { asin: "1963317297", cat: "devotionals", for: "her", name: "A Beautiful Year with Jesus", blurb: "A gorgeous 365-day devotional journey through the Bible." },
  { asin: "143213096X", cat: "devotionals", for: "her", name: "My Quiet Time Devotional", blurb: "365 devotions to bring her into the peace of God's presence." },
  { asin: "1424566460", cat: "devotionals", for: "him", name: "Jesus First for Men", blurb: "365 devotions to start every day with Christ." },
  { asin: "1683222504", cat: "devotionals", for: "him", name: "3-Minute Devotions for Men", blurb: "180 short, encouraging readings that fit any schedule." },
  { asin: "1400244412", cat: "devotionals", for: "her", name: "The Way of the Wildflower", blurb: "Ruth Chou Simons's gospel meditations for an anxious heart." },
  { asin: "1424566142", cat: "devotionals", for: "her", name: "Trusting God With Every Breath", blurb: "365 daily devotions for women to find hope and peace." },

  // Crafts & Journaling
  { asin: "B0BC7Q35HK", cat: "crafts", for: "her", featured: true, name: "Mr. Pen Bible Journaling Kit", blurb: "Highlighters, pens and tabs that won't bleed through your Bible." },
  { asin: "B0FY41FMZ4", cat: "crafts", for: "her", name: "Esther Bible Journaling Kit", blurb: "A fully loaded kit with vellum tabs, stickers and highlighters." },
  { asin: "B0832NJ82T", cat: "crafts", for: "all", name: "BLIEVE Bible Highlighter Kit", blurb: "No-bleed gel highlighters and pens. Thousands of happy reviewers." },
  { asin: "B0G4MFN12X", cat: "crafts", for: "her", name: "Bible Cover & Study Kit", blurb: "A pretty Bible bag with all the study supplies tucked inside." },
  { asin: "B0FYGZW796", cat: "crafts", for: "all", name: "Bible in a Year: 52-Week Study Guide", blurb: "A spiral guide that walks you through the whole Bible in a year." },
  { asin: "B0GWSFH8QT", cat: "crafts", for: "all", name: "Bible Verse Coloring Books (2-Pack)", blurb: "Relaxing scripture coloring pages for quiet time." },
  { asin: "B0C5CJ2KWQ", cat: "crafts", for: "all", name: "Cross Diamond Art Bookmarks", blurb: "6 DIY diamond-painting bookmarks. A sweet craft night project." },
  { asin: "B0DFM9FN9R", cat: "crafts", for: "kids", name: "Wooden Nativity Ornament Craft Kit", blurb: "24 DIY nativity ornaments to paint together as a family." },

  // Kids
  { asin: "1640309969", cat: "kids", for: "kids", featured: true, name: "My Little Library: Bible Stories", blurb: "12 sturdy board books of favorite Bible stories for little hands." },
  { asin: "1432130773", cat: "kids", for: "kids", name: "77 Memory Verses Every Kid Should Know", blurb: "Hide God's Word in their hearts, ages 5 to 8." },
  { asin: "B0F3XF1SH8", cat: "kids", for: "kids", name: "Wooden Noah's Ark Toy", blurb: "A beautiful baptism or first-birthday gift with animals two by two." },
  { asin: "B0GD54XM3Q", cat: "kids", for: "kids", name: "\"Now I Lay Me Down to Sleep\" Prayer Lamb", blurb: "A soft plush lamb that says a bedtime prayer." },
  { asin: "B0G65QB1PC", cat: "kids", for: "kids", name: "My First Bible Busy Book", blurb: "A quiet-time activity book for toddlers ages 3 to 5." },
  { asin: "B0F95XL4LR", cat: "kids", for: "kids", name: "Bible Verse Jar for Kids", blurb: "Kid-friendly verses for brave days, sad days and happy days." },
  { asin: "0593196929", cat: "kids", for: "kids", name: "Preteen Devotional for Girls", blurb: "52 weeks of encouraging devotions and scripture for tween girls." },
  { asin: "1728240492", cat: "kids", for: "kids", name: "The Christmas Blessing", blurb: "A tender nativity story about the love that brings us together." },
  { asin: "B0F7Y6HZK9", cat: "kids", for: "kids", name: "Bible Story Book Projector", blurb: "Projects Bible stories on the wall for bedtime, ages 3 and up." },

  // Apparel
  { asin: "B0CCTXR517", cat: "apparel", for: "her", featured: true, name: "\"Faith Over Fear\" Oversized Tee", blurb: "A comfy oversized tee for workouts, errands and everything between." },
  { asin: "B0FXFPZ2HC", cat: "apparel", for: "her", name: "\"Daughter of the King\" Tee", blurb: "A bible verse graphic tee that says who she is in Christ." },
  { asin: "B0FCC5FSCD", cat: "apparel", for: "her", name: "Faith Graphic Tee for Women", blurb: "Soft, cute and full of faith. A best-loved graphic tee." },
  { asin: "B0CZRMYFKM", cat: "apparel", for: "her", name: "Vintage Wildflower Bible Verse Shirt", blurb: "Boho wildflowers and scripture on a relaxed vintage tee." },
  { asin: "B0F3NCD9K8", cat: "apparel", for: "her", name: "Christian Jesus Faith T-Shirt", blurb: "A simple faith tee in lots of colors and sizes." },
  { asin: "B0HFKYKF2W", cat: "apparel", for: "him", name: "\"Faith Over Fear\" Beanie", blurb: "A warm winter beanie for the man of faith." }
];
