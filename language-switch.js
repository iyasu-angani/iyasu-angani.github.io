
/*
 * Iyasu Angani Dereja website language switcher
 * English remains the source text. Amharic is applied as a display layer.
 * Form names/values, URLs, media embeds and source text are preserved.
 */
(() => {
  "use strict";

  const textTranslations = {
    "Buy a Book": "መጽሐፍ ይግዙ",
    "Listen to Songs": "ዝማሬዎችን ያድምጡ",
    "Biography": "ሕይወት ታሪክ",
    "Public Engagement": "ማኅበረሰባዊ ሱታፌ",
    "Contact": "ያግኙኝ",
    "Home": "መነሻ ገጽ",
    "Books": "መጻሕፍት",
    "Audiovisuals": "ድምፅ ወምስል",
    "Professional": "ሙያዊ",
    "Education": "ትምህርት",
    "Career": "የሥራ ልምድ",
    "Publications": "የታተሙ ሥራዎች",
    "Connect": "ያግኙኝ",
    "Request an Appointment": "ቀጠሮ ይጠይቁ",
    "Support & Contributions": "ድጋፍና አስተዋጽኦ",
    "Contact & Social Media": "መገናኛና ማኅበራዊ ሚዲያ",
    "ENGAGE": "ይሳተፉ",
    "IYASU ANGANI DEREJA": "ኢያሱ አንጋኒ ደረጃ",
    "Books. Songs. Ideas.": "መጻሕፍት · መዝሙሮች · ሐሳብ",
    "A multidisciplinary professional working across the social and biomedical sciences, and cultural heritage.": "በማኅበራዊና በባዮሜዲካል ሳይንሶች እንዲሁም በባሕላዊ ቅርስ ዘርፎች ላይ ሁለገብ ባለሙያ።",
    "ENTREPRENEUR · RESEARCHER · AUTHOR · FOUNDER": "ሥራ ፈጣሪ · ተመራማሪ · ደራሲ · መሥራች",

    "Iyasu Angani Dereja is an Ethiopian multidisciplinary professional, academic, entrepreneur, researcher, author, creative personality, public communicator, and religious servant originally from Gurague, Ethiopia. His interests and experience span veterinary and agricultural regulation, business management, project management, media development, creative industries, cultural documentation, and service to society.": "ኢያሱ አንጋኒ ደረጃ፣ በተለያዩ የእውቀት ዘርፎች የሚታወቁ ምሁር፣ ተመራማሪ፣ ደራሲ፣ የሥራ ፈጠራ ባለሙያ፣ የሕዝብ ግንኙነት እና የሃይማኖት አገልጋይ ናቸው። የሙያና የተሞክሮ ዘርፎቻቸው የግብርናና ገጠር ልማት፣ የጥራት ሥራ አመራር፣ የሥራ አመራር፣ የፕሮጀክት አስተዳደር፣ ሚዲያ፣ የባሕል ጥናትና የማኅበረሰብ አገልግሎትን ያካትታሉ።",

    "His academic background includes veterinary medicine, management, and project management. Alongside his professional career, he has pursued entrepreneurial initiatives and research relating to veterinary science and Gurage traditional knowledge. His cultural interests include documenting Gurague naming traditions and contributing to the preservation of Ethiopian heritage.": "የትምህርት ዝግጅታቸው የእንስሳት ሕክምናን፣ የሥራ አመራርንና የፕሮጀክት አመራርን ያካትታል። ከሙያዊ ሥራቸው በተጨማሪ፣ በሥራ ፈጠራ እንቅስቃሴዎች እንዲሁም ከጉራጌ ባሕላዊ እውቀት ጋር የተያያዙ ጥናቶችን አከናውነዋል። አንድ መጽሐፍና በርካታ የጥናት ሕትመቶችን አበርክተዋል።",

    "Iyasu Angani Dereja Bookstore": "የኢያሱ አንጋኒ ደረጃ መጻሕፍት መደብር",
    "Featured Publication": "ይምረጡ",
    "Discover the names, heritage, and cultural identity of the Gurague people through ሽመንዳ.": "በሽመንዳ መጽሐፍ የጉራጌን ስሞች፣ አመጣጥና ባሕላዊ ማንነት ይወቁ።",
    "Printed Edition": "የወረቀት ቅጂ",
    "Order Your Copy": "መጽሐፍዎን ይዘዙ",
    "Complete the order form below. After receiving your request, we will provide the appropriate payment instructions and confirm delivery arrangements.": "መጽሐፉን ለማዘዝ ቅጹን ይሙሉ። ክፍያዎ መድረሱን ካረጋገጥን በኋላ በጥያቄዎ መሠረት በሰጡን አድራሻ እናደርስዎታለን።",

    "Full Name *": "ሙሉ ስም *",
    "Email Address *": "የኢሜይል አድራሻ *",
    "Telephone / WhatsApp *": "ስልክ / ዋትስአፕ *",
    "Telephone / WhatsApp": "ስልክ / ዋትስአፕ",
    "ETB 1,200 | USD 16": "1,200 ብር | 16 የአሜሪካ ዶላር",
    "Number of Copies *": "የመጽሐፍ ብዛት *",
    "Payment Currency *": "የገንዘብ ዓይነት",
    "Select currency": "ዓይነት ይምረጡ",
    "ETB": "ብር (ETB)",
    "USD": "የአሜሪካ ዶላር (USD)",
    "Choose Payment Method *": "የክፍያ ዘዴ ይምረጡ *",
    "Telebirr": "ቴሌብር",
    "Commercial Bank of Ethiopia": "የኢትዮጵያ ንግድ ባንክ",
    "Bank of Abyssinia": "አቢሲኒያ ባንክ",
    "Bank of Abyssinia (USD)": "አቢሲኒያ ባንክ (የአሜሪካ ዶላር)",
    "Zemen Bank": "ዘመን ባንክ",

    "Order Summary": "የትዕዛዝ ማጠቃለያ",
    "Book subtotal:": "የመጽሐፍ ዋጋ ድምር፡",
    "Select a currency": "የገንዘብ ዓይነት ይምረጡ",
    "Shipping:": "የማጓጓዣ ወጪ፡",
    "Calculated separately": "በተለየ ይሰላል",
    "Shipping costs will be communicated and confirmed with you before payment. The amount above does not include shipping.": "የማጓጓዣ ወጪው ከክፍያ በፊት ይገለጽልዎታል፤ በእርስዎም ይረጋገጣል። ከላይ የተጠቀሰው ድምር የማጓጓዣ ወጪን አያካትትም።",
    "Payment Account Details": "የክፍያ ሂሳብ ዝርዝሮች",
    "Account number:": "የሂሳብ ቁጥር፡",
    "Account holder:": "የሂሳቡ ባለቤት፡",
    "Transaction Reference *": "የክፍያ ቁጥር/መለያ ቁጥር",
    "Payment Date (optional)": "የክፍያ ቀን (እንደሁኔታው)",
    "Payer's Name (optional)": "የከፋዩ ስም (እንደሁኔታው)",
    "Your order will be confirmed after payment is received and manually verified.": "ክፍያው ከደረሰና በእጅ ከተረጋገጠ በኋላ ትዕዛዝዎ ይረጋገጣል።",
    "Delivery Information": "የመቀበያ አድራሻ",
    "Country *": "ሀገር *",
    "City / Town *": "ከተማ *",
    "Region / State": "ክልል/ግዛት",
    "Full Delivery Address *": "ዠርዝር የመቀበያ አድራሻ *",
    "Additional Instructions": "ተጨማሪ ማብራሪያ (ካለ)",
    "Submit Book Order →": "ይዘዙ →",
    "Please confirm the shipping cost and final amount with us before making payment. After paying, enter your transaction reference above and submit your order.": "ክፍያ ከመፈጸምዎ በፊት ጠቅላላ የክፍያ መጠኑን ያረጋግጡ። ክፍያውን ከፈጸሙ በኋላ የክፍያ ቁጥር/መለያ ቁጥሩን ያስገቡና ትዕዛዝዎን ያስገቡ።",
    "Send payment receipt via Telegram ↗": "ደረሰኙን በቴሌግራም ይላኩ ↗",

    "Explore a collection of spiritual songs, Orthodox sermons, public speeches, interviews, and other audiovisual presentations featuring Deacon Iyasu Angani Dereja. More collections will be added over time.": "የዲያቆን ኢያሱ አንጋኒ ደረጃን ዝማሬዎች፣ ስብከቶች፣ ሕዝባዊ ንግግሮች፣ ቃለ ምልልሶችና ሌሎች የድምፅና ምስል ዝግጅቶችን ይመልከቱ። ተጨማሪ ስብስቦች በሂደት ይጨመራሉ።",
    "Guraguina Songs": "ጒራጊና ዝማሬዎች",
    "Amharic Songs": "የአማርኛ ዝማሬዎች",
    "Sermons": "ስብከቶች",
    "Public Speech": "ሕዝባዊ ንግግሮች",
    "Miscellaneous": "ልዩ ልዩ",
    "Discussion with Dr. Iyasu Angani": "ከዶ/ር ኢያሱ አንጋኒ ጋር ውይይት",
    "Debate on Agriculture & Rural Development Policy": "በግብርናና ገጠር ልማት ፖሊሲ ላይ የተደረገ ክርክር",

    "Education": "የትምህርት ዝግጅት",
    "Doctor of Veterinary Medicine (DVM)": "ዶክትሬት ዲግሪ በእንስሳት ሕክምና",
    "Wollo University.": "ወሎ ዩኒቨርሲቲ።",
    "Bachelor of Arts in Management": "በስራ አመራር የመጀመሪያ ዲግሪ",
    "Principals College of Health & Business. Graduated with the distinction described as “Very Great Distinction.”": "ፕሪንሲፓልስ የጤናና ቢዝነስ ኮሌጅ። “Very Great Distinction” በተባለው ከፍተኛ መዓርግ ተመርቀዋል።",
    "MBA in Project Management": "በፕሮጀክት አመራር የማስተርስ ዲግሪ (MBA)",
    "Alpha University College.": "አልፋ ዩኒቨርሲቲ ኮሌጅ።",
    "Bachelor of Theology": "በነገረ መለኮት የመጀመሪያ ዲግሪ (BTh)",
    "Saint Trinity University, Addis Ababa.": "ቅድስት ሥላሴ ዩኒቨርሲቲ፣ አዲስ አበባ።",

    "Professional Experience & Entrepreneurship": "የሥራ ልምድና ሥራ ፈጠራ",
    "Drug Inspector": "የመድኃኒት ተቆጣጣሪ",
    "Ethiopian Agricultural Authority.": "የኢትዮጵያ ግብርና ባለሥልጣን።",
    "Founder & Managing Director": "መሥራችና ዋና ሥራ አስኪያጅ",
    "HaMedia Ethiopia — a media initiative active across digital platforms.": "ሀ ሚዲያ — በተለያዩ ዲጂታል ዘዴዎች አሻራውን የጣለ መገናኛ።",
    "Founder": "መሥራች",
    "Zore Designers — creative services including graphic design, video production, and consultation.": "ዞሬ ዲዛይነርስ — የግራፊክ ዲዛይን፣ የቪዲዮ ሥራ እና የምክር አገልግሎቶች።",
    "Previous Roles": "ቀደም ሲል የነበሩ ኃላፊነቶች",
    "Biological Analyst at the Ethiopian Agricultural Authority; General Manager at Halos Childcare S.C.": "በኢትዮጵያ ግብርና ባለሥልጣን የባዮሎጂካል ጥራት መርማሪ፤ በሐሎስ የሕፃናት እንክብካቤ አ.ማ. ዋና ሥራ አስኪያጅ።",

    "Publications & Research": "የታተሙ ሥራዎችና ጥናቶች",
    "A collection of research articles and scholarly contributions covering veterinary science, public health, and cultural knowledge.": "በሕክምና ሳይንስ፣ በማኅበረሰብ ጤና እና በባሕል ዘርፎች የተሠሩ የጥናት ጽሑፎችና ስብስቦች።",
    "Published Research & Articles": "የታተሙ ጥናቶችና ጽሑፎች",
    "Author:": "ደራሲ፡",
    "Journal:": "የጥናት መጽሔት፡",
    "Year:": "ዓመት፡",
    "Volume:": "ቅጽ፡",
    "8, Article 412": " 8፣ ዓምድ 412",
    "6(2), Article 555684": " 6(2)፣ ዓምድ 555684",
    "4, Pages 042–047": " 4፣ ገጾች 042–047",
    "View Journal Article ↗": "የጥናት ጽሑፉን ይመልከቱ ↗",
    "Download PDF ↓": "PDF ያውርዱ ↓",
    "Books in Progress": "በሂደት ላይ ያሉ መጻሕፍት",
    "Gurague Names (ሽመንዳ)": "የጒራጔ ስሞች (ሽመንዳ)",
    "A three-part book project documenting Gurague names and their cultural, linguistic, and historical significance. The first part is live already!": "በጒራጔ ስሞችና አመጣጥ ላይ የተዘጋጀው ባለሦስት ክፍል መጽሐፍ (ሽመንዳ)። ክፍል ፪ እና ፫ በቅርቡ ለንባብ ይበቃሉ።",
    "Orthodox Homiletics (ሥነ ስብከት)": "ሥነ-ስብከት",
    "A book project focused on Orthodox Christian preaching, homiletical principles, and sermon practice.": "በሥነ-ስብከት ላይ የተዘጋጀ መጽሐፍ።",
    "The published articles are available under their respective Creative Commons attribution licences. Please cite the original author and journal when reusing or distributing them.": "የታተሙት ጽሑፎች በየራሳቸው የCreative Commons የምንጭ መጥቀስ ፈቃዶች ሥር ይገኛሉ። እነዚህን ጽሑፎች እንደገና ሲጠቀሙ ወይም ሲያሰራጩ ዋናውን ደራሲና የጥናት መጽሔቱን በመጥቀስ ያቅርቡ።",

    "Selected contributions and appearances in print and broadcast media, reflecting engagement in public discourse, professional knowledge sharing, and cultural preservation.": "በማኅበረሰባዊ ጒዳዮች፣ በእውቀት ሽግግርና በዕሴት ጥበቃ ያለውን ሚና የሚያንጸባርቁ፣ በሕትመትና በኤሌክትሮኒክ ሚዲያዎች የቀረቡ ስራዎች።",
    "Article contribution to": "በ",
    ", sharing written perspectives through print media.": " ላይ የቀረበ።",
    "Print Media": "የሕትመት ሚዲያ",
    "Participation in a political debate on Agriculture and Rural Development Policy.": "በግብርናና ገጠር ልማት ፖሊሲ ላይ የተካሄደ የፖለቲካ ክርክር።",
    "Television Debate": "የቴሌቪዥን ክርክር",
    "Television interview concerning the Gurague Names (ሽመንዳ) book project and its cultural significance.": "ስለ 'ሽመንዳ' መጽሐፍና ስለባሕላዊ ፋይዳው የተደረገ የቴሌቪዥን ቃለ ምልልስ።",
    "Television Interview": "የቴሌቪዥን ቃለ ምልልስ",

    "Appointments & Professional Enquiries": "ቀጠሮና ሙያዊ ጥያቄዎች",
    "For appointments, please use the enquiry form below. Select the area relevant to your request and briefly describe it.": "ቀጠሮ ለመጠየቅ ከታች ያለውን የጥያቄ ቅጽ ይጠቀሙ። ከጥያቄዎ ጋር የሚዛመደውን ዘርፍ ይምረጡና ጥያቄዎን በአጭሩ ይግለጹ።",
    "Veterinary & Agriculture": "የእንስሳት ሕክምናና ግብርና",
    "Animal health, farm projects, and related matters.": "የእንስሳት ጤና እና ተዛማጅ ጉዳዮች።",
    "Professional Services": "ሙያዊ አገልግሎቶች",
    "Training, consultancy, project management, organizational development, and system design.": "ሥልጠና፣ የምክር አገልግሎት፣ የፕሮጀክት አስተዳደር፣ የድርጅት ልማትና የሥርዓት ዲዛይን።",
    "Media & Creative": "ሚዲያና ፈጠራ",
    "Media projects, interviews & branding.": "ሚዲያ፣ ቃለ መጠይቅና ተያያዥ።",
    "Culture & Research": "ባሕልና ጥናት",
    "Socio-cultural matters, research, and publications.": "ማኅበረሰባዊና ባሕላዊ ጉዳዮች፣ ጥናቶችና ሕትመቶች።",
    "Religious & Spiritual": "ሃይማኖታዊ",
    "Services, church events, and related invitations.": "የቤተ ክርስቲያን ዝግጅቶችና ተያያዥ።",
    "Public Speaking": "የመድረክ ንግግር",
    "Invitations to conferences, panel discussions, interviews, and public events.": "ለጉባኤዎች፣ ለውይይት መድረኮች፣ ለቃለ ምልልሶችና ለመሳሰሉት",
    "Send an Enquiry": "ይጠይቁ",
    "Area of Interest *": "የፍላጎት ዘርፍ *",
    "Select an area": "ዘርፍ ይምረጡ",
    "Other Matters": "ሌሎች ጉዳዮች",
    "Type of Request *": "የጥያቄ ዓይነት *",
    "Select request type": "የጥያቄ ዓይነት ይምረጡ",
    "Appointment / Consultation": "ቀጠሮ / ምክክር",
    "Professional Collaboration": "ሙያዊ ትብብር",
    "Speaking / Event Invitation": "የመድረክ ንግግር / የሁነት ግብዣ",
    "Interview / Media Invitation": "የቃለ ምልልስ / የሚዲያ ግብዣ",
    "Other Enquiry": "ሌላ ጥያቄ",
    "Preferred Date (if applicable)": "ተመራጭ ቀን (እንደሁኔታው)",
    "Describe Your Request *": "ጥያቄዎን ያብራሩ *",
    "Submit Enquiry →": "ይጠይቁ →",
    "Prefer Telegram?": "ቴሌግራምን ይመርጣሉ?",
    "Contact me on Telegram ↗": "በቴሌግራም ያግኙኝ ↗",

    "Cultural & Religious Contributions": "ባሕላዊና ሃይማኖታዊ ሱታፌ",
    "Iyasu has described long-standing service in the Ethiopian Orthodox Tewahedo Church as a deacon, together with interests in Ge’ez, Guragigna, and Amharic spiritual chant, preaching, liturgical traditions, and the composition of spiritual chants. His cultural interests also include the documentation of Gurague language, names, and traditional knowledge.": "በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን በዲቁና አገልግሎት፣ እንዲሁም በግዕዝ፣ በጉራጊኛና በአማርኛ መንፈሳዊ ዝማሬዎች፣ በስብከት፣ በመንፈሳዊ ዝማሬ ድርሰት ላይ ያላቸው ተሳትፎ። ይህም ማኅበረሰባዊ ዕሴቶችን፣ ስሞችና ባሕላዊ እውቀት መሰነድን ያካትታል።",
    "Languages": "ቋንቋዎች",
    "Amharic": "አማርኛ",
    "Guragic": "ጒራጊና",
    "English": "እንግሊዝኛ",
    "Ge’ez": "ግእዝ",

    "Individuals, institutions, and organizations are welcome to support initiatives that advance knowledge, cultural preservation, creativity, and community development.": "እውቀትን፣ ዕሴት ጥበቃን፣ ፈጠራንና ማኅበረሰባዊ ልማትን የሚያሳድጉ ተግባራትን ለመደገፍ ተጋብዘዋል።",
    "R & D": "ጥናትና ምርምር",
    "Support research, scholarly publications, and the development and sharing of knowledge.": "ጥናትና ምርምርን፣ ሕትመቶችን፣ የእውቀት ሽግግርን መደገፍ።",
    "Cultural Conservation": "ባሕላዊ ዕሴት ጥበቃ",
    "Contribute to documenting, preserving, and promoting societal heritage, language, traditions, and cultural knowledge.": "ቋንቋን፣ ወጎችንና ባሕላዊ ዕሴትን፣ ለመጠበቅና ለማስተዋወቅ።",
    "Media & Creative Projects": "የሚዲያና የፈጠራ ፕሮጀክቶች",
    "Supporting ሀ ሚዲያ | HaMedia and other initiatives through equipment, sponsorship, and partnerships.": "ሀ ሚዲያንና ሌሎች ተግባራትን በመሣሪያዎች፣ በስፖንሰርሺፕና በትብብር መደገፍ።",
    "Community & Educational": "ማኅበረሰባዊና ትምህርታዊ",
    "Encourage educational opportunities, knowledge sharing, and community engagement.": "የትምህርት ዕድሎችን፣ የእውቀት ልውውጥንና ማኅበረሰባዊ ተሳትፎን ማበረታታት።",
    "Ways to Contribute": "አስተዋጽኦ ለማድረግ የሚቻሉ መንገዶች",
    "Choose your preferred way to support:": "ድጋፍ ለማድረግ የሚመርጡትን መንገድ ይምረጡ።",
    "Financial contributions and project sponsorship.": "የፋይናንስ አስተዋጽኦና የፕሮጀክት ስፖንሰርሺፕ።",
    "Institutional partnerships and collaboration.": "ተቋማዊ ትብብርና አጋርነት።",
    "Equipment, materials, and other project resources.": "መሣሪያዎች፣ ግብዓቶችና ሌሎች የፕሮጀክት ሀብቶች።",
    "Sharing and promoting educational and cultural work.": "ትምህርታዊና ባሕላዊ ሥራዎችን ማሰራጨትና ማስተዋወቅ።",
    "Every contribution is appreciated. The purpose, intended use, and arrangements for project support can be discussed openly before any commitment is made.": "ሁሉም ዓይነት አስተዋጽኦ ይበረታታል። ማንኛውም ድጋፍ ከመደረጉ በፊት የፕሮጀክቱን ዓላማ፣ የድጋፉን አጠቃቀምና አፈጻጸም መወያየት ይቻላል።",
    "Discuss a Contribution →": "ስለድጋፍዎ ይወያዩ",

    "Contact & Online Presence": "ትይይዝ",
    "For professional, research, media, and collaboration inquiries, please get in touch by email or through the official channels below.": "ለለማንኛውም ጥያቄዎች፣ በኢሜይል ወይም ከታች በተጠቀሱትአማራጮች ያግኙኝ።",
    "Direct Contact": "ቀጥታ ግንኙነት",
    "Email": "ኢሜይል",
    "Connect Online": "መስመር ላይ ይገናኙ",
    "Official Facebook Page": "ይፋዊ የፌስቡክ ገጽ",
    "Professional Profile": "መታያ",

    "Personal and Professional Profile · Ethiopia": "የግልና ሙያዊ መገለጫ · ኢትዮጵያ",
    "Wisdom, professionalism, and inheritance.": "ጥበብ፣ ሙያዊ ክብርና ሽግግር።",
    "All rights reserved.": "መብቱ በሕግ የተጠበቀ ነው።",
    "© 2026 Iyasu Angani Dereja. All rights reserved.": "© 2026 Iyasu Angani Dereja. መብቱ በሕግ የተጠበቀ ነው።",
    "Back to Top ↑": "ወደ ላይ ተመለስ ↑"
  };

  const attributeTranslations = {
    placeholder: {
      "Enter your full name": "ሙሉ ስምዎን ያስገቡ",
      "Include country code": "የአገር መለያ ቁጥርን ያካትቱ",
      "Enter number of copies": "የሚፈልጉትን ብዛት ይጻፉ",
      "Enter your transaction reference": "የክፍያ ቁጥርዎን ያስገቡ",
      "Name of the person who made the payment": "ክፍያውን የፈጸመውን ሰው ስም ያስገቡ",
      "Country of delivery": "የመላኪያ አገር",
      "Street, house number, postal code, or other delivery details": "መንገድ፣ የቤት ቁጥር፣ የፖስታ መለያ ቁጥር ወይም ሌሎች የመላኪያ ዝርዝሮች",
      "Any other information about your order or delivery...": "ስለ ትዕዛዝዎ ወይም መላኪያው የሚጨምሩት ሌላ መረጃ...",
      "Optional": "እንደሁኔታው",
      "Please briefly describe your enquiry, proposed engagement, or appointment request...": "እባክዎ ጥያቄዎን፣ የትብብር ሀሳብዎን ወይም የቀጠሮ ጥያቄዎን በአጭሩ ይግለጹ።"
    },
    alt: {
      "Portrait of Iyasu Angani Dereja": "የኢያሱ አንጋኒ ደረጃ ምስል",
      "Cover of ሽመንዳ": "የሽመንዳ መጽሐፍ ሽፋን",
      "Telebirr": "ቴሌብር",
      "CBE": "የኢትዮጵያ ንግድ ባንክ",
      "Bank of Abyssinia": "አቢሲኒያ ባንክ",
      "Zemen Bank": "ዘመን ባንክ"
    },
    "aria-label": {
      "Select language": "ቋንቋ ይምረጡ",
      "Main navigation": "ዋና ማውጫ",
      "Iyasu Angani Dereja — Home": "ኢያሱ አንጋኒ ደረጃ — መነሻ ገጽ",
      "Open navigation menu": "የማውጫ ዝርዝሩን ይክፈቱ",
      "Close navigation menu": "የማውጫ ዝርዝሩን ይዝጉ"
    }
  };

  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const originalBlockHTML = new WeakMap();

  const normalize = value =>
    String(value).replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();

  let currentLanguage = "en";

  function isSkippedTextNode(node) {
    const parent = node.parentElement;
    if (!parent) return true;
    if (parent.closest("script, style, noscript, textarea, code, pre, .utility-language")) return true;
    if (parent.closest("#media article:first-of-type p")) return true;
    return false;
  }

  function translateTextNode(node, language) {
    if (isSkippedTextNode(node)) return;

    if (!originalText.has(node)) {
      originalText.set(node, node.nodeValue);
    }

    const original = originalText.get(node);

    if (language === "en") {
      node.nodeValue = original;
      return;
    }

    const key = normalize(original);

    if (!Object.prototype.hasOwnProperty.call(textTranslations, key)) {
      node.nodeValue = original;
      return;
    }

    const leading = (original.match(/^\s*/) || [""])[0];
    const trailing = (original.match(/\s*$/) || [""])[0];

    node.nodeValue = leading + textTranslations[key] + trailing;
  }

  function translateTextTree(root, language) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];

    while (walker.nextNode()) {
      nodes.push(walker.currentNode);
    }

    nodes.forEach(node => translateTextNode(node, language));
  }

  function translateAttributes(root, language) {
    const elements = [];

    if (root.nodeType === Node.ELEMENT_NODE) {
      elements.push(root);
    }

    if (root.querySelectorAll) {
      elements.push(...root.querySelectorAll("[placeholder], [alt], [aria-label]"));
    }

    elements.forEach(element => {
      Object.keys(attributeTranslations).forEach(attribute => {
        if (!element.hasAttribute(attribute)) return;

        let saved = originalAttributes.get(element);

        if (!saved) {
          saved = {};
          originalAttributes.set(element, saved);
        }

        if (!(attribute in saved)) {
          saved[attribute] = element.getAttribute(attribute);
        }

        const original = saved[attribute];
        const translated = attributeTranslations[attribute][normalize(original)];

        if (language === "am" && translated) {
          element.setAttribute(attribute, translated);
        } else {
          element.setAttribute(attribute, original);
        }
      });
    });
  }

  function translateSpecialBlocks(language) {
    const arhibuParagraph = document.querySelector("#media article:first-of-type p");

    if (!arhibuParagraph) return;

    if (!originalBlockHTML.has(arhibuParagraph)) {
      originalBlockHTML.set(arhibuParagraph, arhibuParagraph.innerHTML);
    }

    if (language === "am") {
      arhibuParagraph.textContent = "በአርሂቡ መጽሔት ላይ የቀረበ።";
    } else {
      arhibuParagraph.innerHTML = originalBlockHTML.get(arhibuParagraph);
    }
  }

  function setLanguage(language) {
    if (language !== "en" && language !== "am") return;

    currentLanguage = language;

    translateTextTree(document.body, language);
    translateAttributes(document.body, language);
    translateSpecialBlocks(language);

    document.documentElement.lang = language;

    document.title = language === "am"
      ? "ኢያሱ አንጋኒ ደረጃ | ሙያዊ መገለጫ"
      : "Iyasu Angani Dereja | Professional Profile";

    document.querySelectorAll(".language-choice[data-language]").forEach(button => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.language === language)
      );
    });

    try {
      localStorage.setItem("iyasu-site-language", language);
    } catch (error) {
      // Language switching still works when storage is unavailable.
    }
  }

  document.querySelectorAll(".language-choice[data-language]").forEach(button => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.language);
    });
  });

  const observer = new MutationObserver(records => {
    if (currentLanguage !== "am") return;

    records.forEach(record => {
      record.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
          translateTextNode(node, currentLanguage);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          translateTextTree(node, currentLanguage);
          translateAttributes(node, currentLanguage);
        }
      });
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  let initialLanguage = "en";

  try {
    const savedLanguage = localStorage.getItem("iyasu-site-language");

    if (savedLanguage === "en" || savedLanguage === "am") {
      initialLanguage = savedLanguage;
    }
  } catch (error) {
    // Default to English when storage is unavailable.
  }

  setLanguage(initialLanguage);
})();
