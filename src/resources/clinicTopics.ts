// Each example uses fictional data. Keep manual advice separate from product actions.
type Scenario = {
  id: string;
  title: string;
  steps: [label: string, value: string, hindi: string][];
  questions: [kind: 'guide' | 'product', question: string, english: string, answer: string][];
};

export const clinicTopics: Partial<Record<string, Scenario[]>> = {
  'clinic-patient-record-management': [
    {
      id: 'family',
      title: 'Family appointments',
      steps: [
        ["Account","Asha","मोबाइल नंबर आशा का है। पहले पूछें कि मरीज़ कौन है।"],
        ["Member","Neha","बेटी के लिए परिवार की सूची में नेहा चुनें।"],
        ["Visit","Neha · 09","टोकन 09 पर नेहा का नाम जाँचें। आशा की पुरानी फ़ाइल अलग रहेगी।"],
      ],
      questions: [
        [
          'product',
          "Ek mobile number se family ke do members ki booking kaise karein?",
          "How can clinics book two family members on one phone number?",
          "Maan lijiye Asha aur Neha ek hi number use karti hain. Pehle Asha ke liye Self se booking karein. Doosri baar Neha ko Family se chunein. Dono ke naam aur tokens alag check karein.",
        ],
        [
          'product',
          "Family members ki visit history alag kaise rakhein?",
          "How can clinics keep family members' visit histories separate?",
          "Visit history kholne se pehle member selector mein naam dekhein. Asha se Neha par switch karne ke baad Neha ki visit date milayein. Naya note bhi usi member ki current visit mein likhein.",
        ],
        [
          'product',
          "Check-in par sahi family member kaise chunein?",
          "How can clinics select the correct family member at check-in?",
          "Patient se poochhein, “Aaj kiski consultation hai?” Booking par likhe member se naam milayein. Mismatch ho to check-in rok kar reception se sahi booking khulwayein.",
        ],
        [
          'product',
          "Parent ke account se bachche ki booking kaise karein?",
          "How can clinics book a child under a parent's account?",
          "Family booking available ho to parent ke account mein bachche ka profile chunein. Bachche ka naam aur age dekhkar token select karein. Self chunne par visit parent ki hogi.",
        ],
        [
          'product',
          "Appointment kis ke liye hai ye kaise confirm karein?",
          "How can clinics confirm who the appointment is for?",
          "Booking summary mein patient ka naam padhkar confirm karein. Agar call kisi relative ne kiya hai to caller ke naam ki jagah us vyakti ka naam hona chahiye jo doctor se milega.",
        ],
        [
          'product',
          "Account holder aur actual patient mein fark kaise pehchanein?",
          "How can clinics separate an account holder from the visiting patient?",
          "Account holder mobile se record kholta hai. Visit us member ki hoti hai jise booking mein chuna gaya tha. Jaise Asha ka number aur Neha ka token ho to history Neha ki dekhein.",
        ],
      ],
    },
    {
      id: 'registration',
      title: 'Patient registration',
      steps: [
        ["Search","Mobile","मौजूदा नंबर से पहले खाता खोजें।"],
        ["Match","P07","खाता मिला तो सही सदस्य चुनें। दोबारा पंजीकरण न करें।"],
        ["Walk-in","Token 12","नया टोकन उसी सदस्य की आज की विज़िट के लिए लें।"],
      ],
      questions: [
        [
          'product',
          "Booking ke waqt naya patient register kaise karein?",
          "How can clinics register a new patient during booking?",
          "Mobile se pehle existing account khojein. Sahi record na mile to new patient option se required details bharein. Booking par naya naam aur ID dikhne ke baad token chunein.",
        ],
        [
          'product',
          "Mobile number se purana patient kaise dhoondhein?",
          "How can clinics find a returning patient by mobile number?",
          "Registered mobile number se search karein. Account milne par poochhein ki visit Self ki hai ya family member ki. Sirf naam milta ho to doosre record ko select na karein.",
        ],
        [
          'product',
          "Consultation se pehle patient ID check kaise karein?",
          "How can clinics check a patient ID before consultation?",
          "Appointment ki registration ID ko patient record se milayein. Family account ho to member ka naam bhi dekhein. Dono match hone par hi consultation kholein.",
        ],
        [
          'product',
          "Walk-in booking ko purane record se kaise jodein?",
          "How can clinics link a walk-in booking to an existing record?",
          "Walk-in ka registered mobile ya patient ID khojein. Existing member select karke aaj ka counter token dekhein. Agar usi din ki booking pehle se hai to use check karein.",
        ],
        [
          'guide',
          "Registration form chhota kaise rakhein?",
          "How can clinics keep registration forms short?",
          "Reception ke liye ek chhoti list rakhein. Pehle screen par mandatory dikh rahe fields hi poochhein. Optional information baad mein lein. Case history doctor ke liye chhodein.",
        ],
        [
          'product',
          "Registration number ke bina booking kaise dhoondhein?",
          "How can clinics find a booking without a registration number?",
          "Reception mein registered mobile se account khojein. Sahi member milne par appointment date aur branch dekhein. Do milte-julte naam hon to patient se ek aur identifier confirm karayein.",
        ],
      ],
    },
  ],
  'digital-prescription-software': [
    {
      id: 'handover',
      title: 'Consultation workflow',
      steps: [
        ["Reception","Checked in","मरीज़ आ गया है। डॉक्टर अपनी सूची में उसकी बारी देख सकते हैं।"],
        ["Doctor","Rx saved","मुलाकात पूरी करके पर्चा सहेजें।"],
        ["Pro desk","To dispense","अधिकृत दवा काउंटर पर नाम और पर्चा मिलाकर दवा दें।"],
      ],
      questions: [
        [
          'product',
          "Patient aane par doctor ko kaise batayen?",
          "How can clinics notify the doctor when a patient arrives?",
          "Approved booking mein patient aur token milakar Check-in karein. Doctor apni queue mein arrived patient dekh sakte hain. Sirf approval se arrival record nahi hota.",
        ],
        [
          'product',
          "Reception se patient ko consultation ke liye kaise bhejein?",
          "How can clinics move a patient from reception to consultation?",
          "Reception check-in ke baad doctor waiting entry ko call karte hain. Patient saamne ho to naam milakar consultation start karein. Kisi aur ke token par notes na kholein.",
        ],
        [
          'product',
          "Consultation complete mark kaise karein?",
          "How can clinics mark a consultation as complete?",
          "Active visit mein patient, notes aur prescription review karein. Kaam poora hone par consultation complete karein aur queue mein status badla hua dekhein. Dawa aur payment ka status alag check karein.",
        ],
        [
          'product',
          "Doctor ka intezar kar rahe patients kaise pehchanein?",
          "How can clinics identify patients still waiting for the doctor?",
          "Queue mein checked-in entries dekhein. Jinki consultation abhi start nahi hui woh intezar mein hain. Already in consultation aur completed visits ko waiting count se bahar rakhein.",
        ],
        [
          'product',
          "Prescription dispensing counter tak kaise bhejein?",
          "How can clinics send a completed prescription to the dispensing desk?",
          "Doctor current visit ka prescription save karke consultation poori karein. Pro par authorised dispensing staff apni list mein wahi patient aur visit kholkar items check kar sakte hain.",
        ],
        [
          'product',
          "Dawai ka intezar kar rahe patients track kaise karein?",
          "How can clinics track patients waiting for medicine collection?",
          "Dispensing desk par processing ke liye bachi prescriptions ko processed entries se alag dekhein. Handover se pehle naam aur token milayein. Doctor ka kaam poora hone se dawa milna confirm nahi hota.",
        ],
        [
          'product',
          "Consultation ke baad pending bills check kaise karein?",
          "How can clinics check for pending bills after consultation?",
          "Visit ki bill summary kholein. Consultation aur medicine mein kitna paid hai aur kitna baaki, dono dekhein. Payment lene se pehle pichhli receipt milayein.",
        ],
      ],
    },
    {
      id: 'case-notes',
      title: 'Homeopathy case taking',
      steps: [
        ["Last visit","12 May","पुरानी तारीख का पर्चा और नोट्स पढ़ें।"],
        ["New notes","26 May","आज की बात मरीज़ के शब्दों में नई मुलाकात में लिखें।"],
        ["Timeline","2 visits","दोनों तारीखों की अलग प्रविष्टियाँ देखकर सही रिपोर्ट जाँचें।"],
      ],
      questions: [
        [
          'product',
          "Agli visit se pehle case notes taiyar kaise karein?",
          "How can clinics organise case notes before the next visit?",
          "Pichhli completed visit ke notes, prescription aur reports dekhein. Agli consultation ke draft mein sirf woh points likhein jo dobara poochhne hain. Purane notes ko nayi observation ki tarah copy na karein.",
        ],
        [
          'product',
          "Consultation mein pichhla prescription kaise kholein?",
          "How can clinics open the previous prescription during consultation?",
          "Patient ki visit timeline mein pichhli date chunein aur us visit ka prescription kholein. Member aur date milayein, khaaskar jab ek account se do log aaye hon.",
        ],
        [
          'product',
          "Patient ki main problem usi ke shabdon mein kaise likhein?",
          "How can clinics record a patient's main concern in their own words?",
          "Current visit ke complaint note mein patient ke exact words likhein, jaise “Mujhe dikkat shaam ko zyada mehsoos hoti hai.” Doctor ki observation alag rakhein.",
        ],
        [
          'product',
          "Consultation ki timeline kaise banayen?",
          "How can clinics keep a consultation timeline?",
          "Har consultation usi din ki visit mein save karein. Timeline mein do dates kholkar dekhein ki kaunse notes, documents aur prescription kis mulaqat ke hain.",
        ],
        [
          'product',
          "Sahi visit ke saath reports kaise jodein?",
          "How can clinics attach reports to the correct visit?",
          "Document jodne se pehle member aur visit ki date milayein. Report attach karne ke baad usi visit se dobara kholkar file ka naam aur report date check karein.",
        ],
        [
          'guide',
          "Naye patient ka case-taking form kaise banayen?",
          "How can clinics prepare a case-taking form for new patients?",
          "Ek worksheet par patient reference, visit date, patient ke shabd, pehle ke records aur doctor ke notes ke alag hisse rakhein. Agli visit par changes ke liye jagah chhodein.",
        ],
        [
          'product',
          "Adhoore consultation notes baad ke liye save kaise karein?",
          "How can clinics save incomplete consultation notes for later?",
          "Current consultation ka draft save karein. Dobara shuru karte waqt patient, visit aur latest saved notes milayein. Draft ko final prescription samajhkar counter par na bhejein.",
        ],
      ],
    },
  ],
  'clinic-appointment-management': [
    {
      id: 'slots',
      title: 'Appointment slot planning',
      steps: [
        ["Morning","Full","पहले शाखा और विज़िट का प्रकार चुनें। सुबह जगह न हो तो शाम देखें।"],
        ["Evening","06 available","शाम का टोकन 06 खाली है। अभी नाम भरने की ज़रूरत नहीं है।"],
        ["Booking","06 selected","सही मरीज़ चुनकर अनुरोध पूरा करें। सिर्फ देखने से टोकन नहीं मिलता।"],
      ],
      questions: [
        [
          'product',
          "Patient details bharne se pehle khali slots kaise dekhein?",
          "How can clinics find open slots before entering patient details?",
          "Pehle branch, treatment, visit type, date aur session chunein. Agar clinic mein token grid dikh rahi hai to khali number dekhne ke liye patient ka poora form bharna zaroori nahi. Booking ke liye sahi patient select karna hoga.",
        ],
        [
          'product',
          "Subah aur shaam ke slots kaise banayen?",
          "How can clinics plan morning and evening slots?",
          "Doctor ke schedule mein morning aur evening ke alag time blocks rakhein. Beech ka break chhodein. Booking view mein dono sessions ke pehle aur aakhri token check karein.",
        ],
        [
          'product',
          "Weekend appointments kaise sambhalein?",
          "How can clinics manage weekend appointments?",
          "Doctor ki working days list mein Saturday ya Sunday check karein. Us date ki leave ya special timing bhi dekhein. Patient ko wahi session offer karein jo booking grid mein available hai.",
        ],
      ],
    },
    {
      id: 'approval',
      title: 'Appointment confirmation',
      steps: [
        ["Request","Pending","ऑनलाइन अनुरोध आया है। शाखा और समय देखें।"],
        ["Review","Approved","बुकिंग मंज़ूर हुई है। मरीज़ अभी रास्ते में हो सकता है।"],
        ["Counter","Check-in","काउंटर पर आने के बाद ही उपस्थिति दर्ज करें।"],
      ],
      questions: [
        [
          'product',
          "Pending aur confirmed appointments alag kaise dekhein?",
          "How can clinics separate pending and confirmed appointments?",
          "Reception list mein Pending wali request par decision baaki hai. Approved ka matlab booking accept ho gayi hai. Patient counter par pahunchne ke baad hi Check-in karein.",
        ],
        [
          'product',
          "Online booking requests check kaise karein?",
          "How can clinics check online booking requests?",
          "Apni branch aur session ki pending requests kholein. Patient, visit type aur selected token milayein. Approval ke baad list mein naya status dekhein.",
        ],
        [
          'product',
          "Phone se booking approve kaise karein?",
          "How can clinics approve bookings from a phone?",
          "Phone par authorised reception login se pending entry kholein. Fee aur token review karein. Payment mila ho tabhi collection record karein. Approve ke baad status dobara dekhein.",
        ],
        [
          'guide',
          "Slot khali na ho to politely mana kaise karein?",
          "How can clinics decline an unavailable time politely?",
          "“Is session ke sabhi token bhar gaye hain. Kya main shaam ka session ya kal subah ki availability dekhoon?” Doosra time tabhi pakka batayein jab booking approve ho.",
        ],
        [
          'product',
          "Approval se pehle branch check kaise karein?",
          "How can clinics check the branch before approval?",
          "Login mein selected branch aur booking ki branch ka naam milayein. Agar patient doosri location par aana chahta hai to pehle wahan ki availability confirm karein.",
        ],
      ],
    },
    {
      id: 'reschedule',
      title: 'Appointment rescheduling',
      steps: [
        ["Original","Mon · 05","पहले पुरानी तारीख और टोकन मिलाएँ।"],
        ["Available","Tue · 08","समय बदलने की अनुमति हो तो मंगलवार का खाली टोकन चुनें।"],
        ["Updated","Tue · 08","बदलाव सहेजकर नई तारीख की पुष्टि करें। नई बुकिंग अलग से न बनाएं।"],
      ],
      questions: [
        [
          'product',
          "Booking agle din shift kaise karein?",
          "How can clinics move a booking to the next day?",
          "Eligible appointment mein Reschedule kholein. Kal ki date, session aur khali token chunein. Save karne ke baad updated date padhkar patient ko batayein aur purani list bhi check karein.",
        ],
        [
          'product',
          "Last minute cancellations kaise sambhalein?",
          "How can clinics handle last-minute cancellations?",
          "Patient se pehle poochhein ki time badalna hai ya visit cancel karni hai. Cancel karne par sahi booking ka status verify karein. Token dobara offer karne se pehle grid check karein.",
        ],
        [
          'product',
          "Cancellation ka reason note kaise karein?",
          "How can clinics record cancellation reasons?",
          "Cancellation ke waqt reason mein chhota sa operational note likhein, jaise “Patient requested a different day”. Private medical details na likhein. Save karke cancelled status dekhein.",
        ],
      ],
    },
  ],
  'best-software-for-small-clinics': [
    {
      id: 'solo-doctor',
      title: 'Solo doctor appointments',
      steps: [
        ["Case notes","Draft saved","बीच में बुकिंग लेनी हो तो पहले मौजूदा मरीज़ के नोट्स सहेजें।"],
        ["Booking","Token 08","बुकिंग की अनुमति हो तो अगले मरीज़ का टोकन चुनें।"],
        ["Resume","Visit 07","पहले मरीज़ का नाम मिलाकर उसी के नोट्स पर लौटें।"],
      ],
      questions: [
        [
          'product',
          "Consultations ke beech booking kaise lein?",
          "How can clinics take bookings between consultations?",
          "Doctor login mein booking access ho to current case ka draft save karein. Booking screen par agle patient ki request banayein. Case par lautne ke baad naam aur visit date milakar hi notes aage likhein.",
        ],
        [
          'guide',
          "Patient dekhte waqt calls kaise sambhalein?",
          "How can clinics handle calls while seeing patients?",
          "Routine appointment calls ke liye do consultations ke beech ek callback window rakhein. Recorded greeting ya notice mein waqt batayein. Urgent medical help ke liye clinic ka alag process clear rakhein.",
        ],
        [
          'guide',
          "Booking calls ka alag time kaise rakhein?",
          "How can clinics set separate hours for booking calls?",
          "Notice ka sample — “Booking calls subah 9–10 aur shaam 5–6 baje lete hain. Baaki samay portal se request bhej sakte hain.” Sirf wahi hours likhein jab koi phone utha sakta hai.",
        ],
        [
          'product',
          "Patients ko khud slot chunne kaise dein?",
          "How can clinics let patients choose their own slots?",
          "Patient portal par clinic aur visit type chunne ke baad available tokens dikhte hain. Patient apni pasand ka token lekar request bhej sakta hai. Final status My Appointments mein dekhein.",
        ],
        [
          'guide',
          "Case lete waqt interruptions kam kaise karein?",
          "How can clinics reduce interruptions during case taking?",
          "Case lene se pehle routine booking ka portal link aur callback timing saamne rakhein. Staff ke saath tay karein ki kaunsi baat turant doctor ko batani hai aur kaunsi break tak ruk sakti hai.",
        ],
      ],
    },
    {
      id: 'remote',
      title: 'Online consultation and phone notes',
      steps: [
        ["Agree","4 pm IST","पहले समय और फ़ोन करने वाला व्यक्ति तय करें।"],
        ["Phone","On Call","फ़ोन पर हुई मुलाकात का प्रकार चुनें। कॉल अलग से होती है।"],
        ["History","Notes saved","रिकॉर्ड में नोट्स रहते हैं। यह कॉल की रिकॉर्डिंग नहीं है।"],
      ],
      questions: [
        [
          'guide',
          "Online consultation ka time confirm kaise karein?",
          "How can clinics confirm an online consultation time?",
          "“Hamari phone consultation [date] ko [time] IST par hai. Clinic aapko agreed number par call karega. Kya yeh waqt theek hai?” Caller aur time zone pehle tay karein.",
        ],
        [
          'guide',
          "Video visit se pehle joining instructions kaise bhejein?",
          "How can clinics send joining instructions before a video visit?",
          "Agar clinic alag video service use karta hai to sirf intended patient ko private joining link, date, time aur connection fail hone par contact number bhejein. Link public group mein na daalein.",
        ],
        [
          'guide',
          "Beech mein ruki video consultation reschedule kaise karein?",
          "How can clinics reschedule an interrupted video consultation?",
          "Pehle agreed number par sampark karke poochhein ki visit resume karni hai ya naya time chahiye. Nayi date confirm karein aur external video service ka link alag se update karein.",
        ],
        [
          'product',
          "Online consultation visit history mein kaise jodein?",
          "How can clinics record an online consultation in the visit history?",
          "Phone par hui consultation ke liye doctor sahi visit mein On Call mode chunein aur notes save karein. History mein date milayein. Isse visit ka record banta hai, call ki audio ya video recording nahi.",
        ],
      ],
    },
    {
      id: 'roster',
      title: 'Multi-doctor scheduling checklist',
      steps: [
        ["Branch","Central","यह टीम के लिए हाथ से मिलाने की सूची है। पहले शाखा तय करें।"],
        ["Morning","Doctor A","सुबह की सूची केवल संबंधित डॉक्टर को दिखाएँ।"],
        ["Evening","Doctor B","शाम की बारी बदलने पर ज़िम्मेदार कर्मचारी सूची दोबारा जाँचे।"],
      ],
      questions: [
        [
          'guide',
          "Har doctor ko unki daily appointment list kaise dein?",
          "How can clinics share a daily appointment list with each doctor?",
          "Shift se pehle branch, doctor aur session ke hisaab se list milayein. Har doctor ko sirf unki authorised list dikhayein. Last-minute changes ka zimma ek staff member ko dein.",
        ],
      ],
    },
  ],
  'clinic-token-management': [
    {
      id: 'walk-in',
      title: 'OPD token management',
      steps: [
        ["Now serving","04","टोकन 04 की मुलाकात चल रही है।"],
        ["Skipped","05","आवाज़ देने पर जवाब न मिले तो पात्र टोकन को स्किप करें।"],
        ["Call next","06","अगले इंतज़ार कर रहे मरीज़ को बुलाएँ। लौटने पर 05 की स्थिति देखें।"],
      ],
      questions: [
        [
          'product',
          "Agla token number kaise dikhayen?",
          "How can clinics show the next token number?",
          "Live queue mein current token aur waiting list dekhein. Doctor ready hon tab Call Next chunein aur naya current token padhein. Token 04 ke baad zaroori nahi ki 05 hi waiting mein ho.",
        ],
        [
          'product',
          "Token miss karne wale patients ko kaise sambhalein?",
          "How can clinics handle patients who miss their token?",
          "Call par patient na mile to eligible queue entry ko Skip karein. Wapas aane par usi entry ka status dekhkar available reassign action use karein. Pehle se bani visit ko dobara book na karein.",
        ],
      ],
    },
  ],
  'clinic-follow-up-register': [
    {
      id: 'due',
      title: 'Follow-up appointments',
      steps: [
        ["Due today","5 patients","आज पाँच लोगों को वापस आना था।"],
        ["Checked in","3 of 5","नाम और विज़िट मिलाने पर उन्हीं पाँच में से तीन आए हैं।"],
        ["Consulted","2 of 3","दो की मुलाकात पूरी हुई है। एक अभी इंतज़ार में है।"],
      ],
      questions: [
        [
          'product',
          "Aaj ke follow-up patients ki list kaise nikalein?",
          "How can clinics find patients due for follow-up today?",
          "Follow-ups report ka access ho to apni branch aur aaj ki due date dekhein. Actual attendance ke liye isi patient, member aur visit ka check-in alag milayein. Consultation complete hona teesra status hai.",
        ],
        [
          'product',
          "Patient ke jaane se pehle agli visit book kaise karein?",
          "How can clinics book the next visit before checkout?",
          "Doctor ne follow-up suggest kiya ho to usi patient ki pichhli visit se follow-up chunein. Advised date ke aas-paas available token dekhein aur patient ko booking status batayein.",
        ],
        [
          'product',
          "Overdue follow-ups track kaise karein?",
          "How can clinics track overdue follow-ups?",
          "Overdue list mein guzar chuki due dates dekhein. Not Returned dekhte waqt us member ki baad ki visits bhi milayein. Sirf purani due date se patient ki attendance tay na karein.",
        ],
        [
          'product',
          "Pichhli consultation ki date kaise dekhein?",
          "How can clinics check the last consultation date?",
          "Member ki timeline mein sabse recent completed consultation kholein. Aane wali booking ya cancel hui appointment ki date ko last consultation na likhein.",
        ],
        [
          'product',
          "Follow-up ko pichhli visit se kaise jodein?",
          "How can clinics link a follow-up to the previous visit?",
          "Follow-up banate waqt us member ki doctor-advised pichhli appointment chunein. Agar do purani visits hain to date aur treatment milayein. Naye case ko purani visit se na jodein.",
        ],
        [
          'product',
          "Naye cases aur repeat visits alag kaise karein?",
          "How can clinics separate new cases from repeat visits?",
          "Visit type mein first consultation aur follow-up alag dekhein. Ek hi mobile par naye family member ki pehli visit ho sakti hai, bhale hi account purana ho.",
        ],
      ],
    },
    {
      id: 'reminders',
      title: 'Appointment reminders',
      steps: [
        ["Ask first","Consent","संदेश भेजने से पहले मरीज़ की सहमति लें।"],
        ["Message","Tomorrow","तारीख और सत्र बताएँ। बीमारी की जानकारी न भेजें।"],
        ["Cancelled","Stop","बुकिंग रद्द हो तो अपनी कॉल सूची भी बदलें। भेजा हुआ संदेश वापस नहीं आता।"],
      ],
      questions: [
        [
          'guide',
          "Chhota appointment reminder kaise likhein?",
          "How can clinics write a short appointment reminder?",
          "“Namaste, kal [date] ko [clinic] mein aapka [session] ka appointment hai. Samay badalna ho to reception se sampark karein.” Patient ki sahmati wale channel par hi bhejein.",
        ],
        [
          'guide',
          "Patient se reminder ki pasand kaise poochhein?",
          "How can clinics ask patients about reminder preferences?",
          "Poochhein, “Kya aapko appointment yaad dilane ke liye message chahiye? Kis number aur kis waqt?” Mana karne par bhi unki preference clinic ke record mein note karein.",
        ],
        [
          'guide',
          "Agle din ke liye patient ka aana confirm kaise karein?",
          "How can clinics confirm next-day attendance?",
          "Kal ki approved list dekhein. Sahmati wale patients se poochhein, “Kya aap kal apne session mein aa payenge?” Jawab ko confirmation note mein rakhein. Check-in kal aane par karein.",
        ],
        [
          'product',
          "Cancellation ke baad reminders band kaise karein?",
          "How can clinics stop reminders after cancellation?",
          "Reminder setup active ho to sahi appointment ko cancel karne par uske scheduled reminders bhi cancel hote hain. Pehle bheja hua message wapas nahi aata. Alag manual call list bhi update karein.",
        ],
      ],
    },
  ],
  'clinic-daily-collection': [
    {
      id: 'fees',
      title: 'Consultation fees',
      steps: [
        ["Bill","₹500","परामर्श का बिल पाँच सौ रुपये है। दवा का बिल अलग देखें।"],
        ["Collected","₹300","अभी तीन सौ रुपये मिले हैं। आज की वसूली में यही जोड़ें।"],
        ["Pending","₹200","दो सौ रुपये बाकी हैं। इन्हें छूट में न लिखें।"],
      ],
      questions: [
        [
          'product',
          "Aaj ki consultation fees ka total kaise nikalein?",
          "How can clinics track consultation fees collected today?",
          "Collection report ka access ho to aaj ki date aur branch chunein. Consultation ka received amount dekhein. ₹500 ka bill ho aur ₹300 mile hon to aaj ki collection mein ₹300 hi ginen.",
        ],
        [
          'product',
          "Consultation discount note kaise karein?",
          "How can clinics record a consultation discount?",
          "Bill mein approved discount aur reason darj karein. ₹500 mein ₹50 discount ho to payable ₹450 hai. Bachi hui unpaid amount ko discount mein na likhein.",
        ],
        [
          'product',
          "Consultation fees aur medicine charges alag kaise karein?",
          "How can clinics separate consultation fees from medicine charges?",
          "Consultation bill aur medication bill alag kholein. ₹400 consultation aur ₹150 medicine ka total ₹550 hai. Consultation collection mein dawa ke ₹150 na jodein.",
        ],
        [
          'product',
          "Pending consultation payments track kaise karein?",
          "How can clinics track pending consultation payments?",
          "Pending amount report ka access ho to patient ka bill kholein. Pichhli receipts milakar baaki amount lein. Payment record karne ke baad balance dobara check karein.",
        ],
      ],
    },
  ],
  'clinic-reception-staff': [
    {
      id: 'reception',
      title: 'Clinic reception management',
      steps: [
        ["Morning list","9 requests","सुबह अपनी शाखा और सत्र की सूची खोलें।"],
        ["Approved","7 tokens","सात बुकिंग मंज़ूर हैं। दो पर फैसला बाकी है।"],
        ["Arrived","4 check-ins","सात में से चार लोग आए हैं। बाकी तीन को अभी आया हुआ न गिनें।"],
      ],
      questions: [
        [
          'guide',
          "Bheed mein booking calls kaise uthayen?",
          "How can clinics answer appointment calls during rush hour?",
          "Rush mein pehle poochhein, “Kya main aapko 1 se 2 baje ke beech booking ke liye wapas call kar sakta hoon?” Haan mile to private callback list mein number, waqt aur zimmedar staff likhein. Slot abhi confirm na karein.",
        ],
        [
          'guide',
          "Naye receptionist ko training kaise dein?",
          "How can clinics train a new receptionist?",
          "Pehle kisi staff member ko patient ka role dein. Naya patient, purana patient aur ek family booking ka abhyas karayein. Har baar trainee se poochhein ki visit kis naam par bani aur ab uska status kya hai.",
        ],
        [
          'product',
          "Subah ki appointment list kaise banayen?",
          "How can clinics prepare the morning appointment list?",
          "Aaj ki date aur apni branch chunein. Pehle session ki list mein pending requests alag dekhein. Approved token wale patient ko tabhi check in karein jab woh counter par aa jaye.",
        ],
        [
          'product',
          "Aaj ka aakhri khali slot kaise dekhein?",
          "How can clinics check the day's last available slot?",
          "Aaj ka aakhri session kholein. Grid ke end se pehla selectable token dekhein. Patient ko session aur estimated time batayein. Token select karne se pehle availability dobara dekh lein.",
        ],
      ],
    },
    {
      id: 'phone',
      title: 'Clinic phone enquiries',
      steps: [
        ["Call received","11 am","बात लंबी हो तो वापस कॉल करने का समय पूछें।"],
        ["Callback","1 pm","तय समय पर बात करके पसंदीदा सत्र पूछें।"],
        ["Choice","Evening","खाली टोकन देखने के बाद ही बुकिंग की बात पक्की करें।"],
      ],
      questions: [
        [
          'guide',
          "Patient callback requests kaise sambhalein?",
          "How can clinics organise patient callback requests?",
          "Callback slip par agreed time, assigned staff aur result likhein. Jaise “1–2 pm · Riya · call baaki”. Baat hone par booked, declined ya retry time likhkar shift handover karein.",
        ],
        [
          'guide',
          "Patient ka pasandida time note kaise karein?",
          "How can clinics note a preferred appointment time?",
          "Poochhein, “Shaam ka session chahiye ya subah bhi chalega?” Private enquiry note mein pehli aur doosri pasand likhein. Preference ko reserved token na ginen.",
        ],
        [
          'guide',
          "Call par patient ke naam ki spelling confirm kaise karein?",
          "How can clinics confirm the spelling of a caller's name?",
          "Pehle caller se spelling bulwayein, phir dheere se dohrayein. “Aapne N-E-H-A bataya, sahi hai?” Same naam milne par doosre patients ki details padhkar na sunayein.",
        ],
        [
          'guide',
          "Phone par consultation fees kaise batayen?",
          "How can clinics explain consultation fees on a call?",
          "Clinic ki current fee list dekhkar bolein, “Is visit ki consultation fee ₹___ hai. Dawa ka charge alag ho sakta hai. Kya main available token dekhoon?” Fee poochhna booking approval nahi hai.",
        ],
        [
          'product',
          "Saare slots bharne par doosra time kaise dein?",
          "How can clinics offer another slot when fully booked?",
          "Current session full ho to usi branch aur visit type mein agla session kholein. Wahan bhi jagah na ho to agli date dekhein. Patient se naya din confirm karke hi request bhejein.",
        ],
      ],
    },
    {
      id: 'training',
      title: 'Clinic staff training',
      steps: [
        ["Practice","P01","अभ्यास के लिए काल्पनिक मरीज़ लें। असली रिकॉर्ड का उपयोग न करें।"],
        ["Check","Name differs","अगर पर्ची पर दूसरा नाम दिखे तो चेक-इन रोकें।"],
        ["Review","Member","सही सदस्य की पहचान के बाद ही अगला कदम लें।"],
      ],
      questions: [
        [
          'guide',
          "Dummy data se staff ko training kaise dein?",
          "How can clinics train staff without using real patient data?",
          "Alag practice setup ya paper mock-up mein P01 aur P02 jaise fictional records banayein. Trainee se ek booking aur ek cancellation karayein. Live clinic mein test patients na jodein.",
        ],
        [
          'guide',
          "Naye staff ko booking buttons ka kaam kaise samjhayen?",
          "How can clinics explain booking buttons to new staff?",
          "Sample screen par teen labels lagayein — Book se request, Approve se confirmation aur Check-in se arrival. Har click se pehle trainee se agla status bulwayein.",
        ],
        [
          'guide',
          "Live jaane se pehle booking test kaise karein?",
          "How can clinics test a booking before going live?",
          "Practice setup mein ek request bhejein. Reception par wahi member aur session dikhna chahiye. Approve aur check-in ke baad doctor ki waiting list mein wahi token milna chahiye.",
        ],
        [
          'guide',
          "Reception ki galtiyon ki checklist kaise banayen?",
          "How can clinics prepare a checklist for reception mistakes?",
          "Counter par paanch checks rakhein — naam, Self ya Family, branch, date aur token. Galti dikhne par pehle current status dekhein. Turant doosri booking banane se duplicate ho sakta hai.",
        ],
        [
          'guide',
          "Internet band hone par booking jaari kaise rakhein?",
          "How can clinics keep booking work going during an internet outage?",
          "Temporary numbered slips par minimum details likhein. Patient ko batayein ki slot confirm hona baaki hai. Internet aane par pehle existing list check karein, phir missing entries ek baar jodein.",
        ],
        [
          'guide',
          "Register band karne se pehle digital entries check kaise karein?",
          "How can clinics verify digital records before retiring the register?",
          "Teen sample dinon ki booked, cancelled aur arrived rows alag milayein. Har mismatch ka reason note karein. Shift owner se review karane ke baad hi paper par nayi entries band karein.",
        ],
      ],
    },
  ],
  'paperless-clinic-transition': [
    {
      id: 'register',
      title: 'Clinic appointment register',
      steps: [
        ["Diary","014 · P07","कागज़ की पर्ची पर क्रमांक और मरीज़ का संदर्भ देखें।"],
        ["Digital","P07 · 04","उसी दिन और सत्र में मरीज़ का टोकन मिलाएँ।"],
        ["Review","1 match","दोनों जगह एक ही मुलाकात दर्ज है। दोबारा बुकिंग न करें।"],
      ],
      questions: [
        [
          'guide',
          "Register aur software mein double entry kaise rokein?",
          "How can clinics avoid double entry in the register and software?",
          "Shift ki shuruaat mein ek main list tay karein. Agar digital entry ho gayi hai to diary mein poora form phir na bharein. Zaroorat ho to sirf booking reference aur check mark rakhein.",
        ],
        [
          'guide',
          "Digital bookings register se kaise milayen?",
          "How can clinics match digital bookings with the paper register?",
          "Ek hi branch, date aur session ki dono lists kholein. Har register row ko patient reference, member aur status se milayein. Total barabar ho tab bhi ek duplicate aur ek missing entry ho sakti hai.",
        ],
        [
          'guide',
          "Appointment register kaise banayen?",
          "How can clinics design an appointment register?",
          "Har booking ko ek row dein. Sample — 014 · 12 May · Morning · P07 · Token 4 · Pending. Approval ke baad isi row ka status badlein. Print ke liye appointment register tool mein session ki timing chunein.",
        ],
        [
          'guide',
          "Follow-up register ke columns kaise chunein?",
          "How can clinics choose columns for a follow-up register?",
          "Patient reference, pichhli visit, due date, actual arrival aur agla action alag columns mein rakhein. Patient nahi aaya ho to arrival khaali chhodein. Due date ko attendance na maanein.",
        ],
        [
          'product',
          "Purani booking entries jaldi kaise padhein?",
          "How can clinics read old appointment entries quickly?",
          "Patient ka account khojein aur sahi member chunein. Visit history mein purani tareekh kholkar dekhein ki sirf booking hui thi ya consultation bhi hua tha.",
        ],
        [
          'guide',
          "Paper diary ke saath digital booking test kaise karein?",
          "How can clinics test digital booking alongside a paper diary?",
          "Ek morning session pilot ke liye chunein. Ek vyakti entry kare aur doosra diary se token aur status milaye. Shift ke end mein differences suljhakar hi agla session jodein.",
        ],
        [
          'guide',
          "Register mein chhuti entries kaise pakdein?",
          "How can clinics check for missing register entries?",
          "Register numbers 014 aur 016 ke beech 015 missing ho to pehle cancellation aur doosre session ki list check karein. Purani entry milne se pehle nayi booking na banayein.",
        ],
        [
          'guide',
          "Diary se digital calendar par shift kaise karein?",
          "How can clinics switch from a diary to a digital calendar?",
          "Ek cutover date chunein. Us din ke baad ki diary bookings pehle milayein, phir nayi requests sirf digital list mein lein. Bachi hui mismatches ek assigned person ko dein.",
        ],
        [
          'guide',
          "Booking list ka backup kaise rakhein?",
          "How can clinics keep a backup booking list?",
          "Clinic ki approved secure storage mein minimum zaroori booking list ki dated copy rakhein. Access sirf authorised staff ko dein aur sample restore karke dekhein. Personal phone ki gallery mein copy na rakhein.",
        ],
      ],
    },
  ],
  'clinic-patient-portal': [
    {
      id: 'book',
      title: 'Online appointment booking',
      steps: [
        ["Clinic","Select","मरीज़ पोर्टल में अपनी क्लिनिक और सही सदस्य चुनें।"],
        ["Session","Evening","खाली टोकन चुनकर अनुरोध भेजें।"],
        ["My visits","Approved","मंज़ूरी की स्थिति और तारीख देखकर ही निकलें।"],
      ],
      questions: [
        [
          'product',
          "Homeopathy ki appointment online book kaise karein?",
          "How can patients book a homeopathy appointment online?",
          "Patient portal mein login karke apna active clinic chunein. Sahi member, treatment aur visit type dekhkar available token select karein. Request bhejne ke baad My Appointments dekhein.",
        ],
        [
          'product',
          "Consultation ke khali slots kaise dekhein?",
          "How can patients check available consultation times?",
          "Date aur session badalkar selectable tokens dekhein. Reserved token nahi chun sakte. Screen ka waqt estimate hai, isliye clinic jaane se pehle status bhi check karein.",
        ],
        [
          'product',
          "Booking hui ya nahi ye kaise confirm karein?",
          "How can patients confirm that a booking went through?",
          "My Appointments mein clinic aur visit date kholein. Pending ka matlab request pahunch gayi hai. Approved dikhe to booking accept ho gayi hai. Dobara request bhejne ki zaroorat nahi.",
        ],
        [
          'product',
          "Phone se appointment cancel kaise karein?",
          "How can patients cancel an appointment from a phone?",
          "My Appointments mein sahi naam aur date ki entry kholein. Cancel option available ho to reason dekar confirm karein. Status na badle ya option na mile to clinic se poochhein.",
        ],
        [
          'product',
          "Mummy papa ke liye appointment book kaise karein?",
          "How can patients book an appointment for a parent?",
          "Family option available ho to parent ki permission se unka profile chunein. Request bhejne se pehle dekhein ki visit unke naam par hai. Self chuna ho to booking aapke naam par hogi.",
        ],
      ],
    },
    {
      id: 'visit',
      title: 'Patient visit guide',
      steps: [
        ["Before","Token 03","क्लिनिक निकलने से पहले नाम और टोकन मिलाएँ।"],
        ["Bring","Reports","पुरानी रिपोर्ट तारीख के क्रम में रखें।"],
        ["After","Prescription","मुलाकात के बाद उसी तारीख का सहेजा हुआ पर्चा खोलें।"],
      ],
      questions: [
        [
          'guide',
          "Pehli homeopathy visit ki taiyari kaise karein?",
          "How can patients prepare for a first homeopathy visit?",
          "Pehli visit par booking reference, clinic ka address aur pehle ki reports saath rakhein. Jo baatein doctor se poochhni hain unki chhoti list bana lein.",
        ],
        [
          'product',
          "Ghar se nikalne se pehle token number kaise dekhein?",
          "How can patients check the token number before leaving home?",
          "My Appointments mein aaj ki approved visit kholein. Token ke saath branch, session aur patient ka naam bhi check karein. Purane screenshot ki jagah current entry dekhein.",
        ],
        [
          'product',
          "Phone par purana prescription kaise dekhein?",
          "How can patients access an old prescription on a phone?",
          "Portal mein sahi clinic aur family member chunein. Purani completed appointment ki date kholkar saved prescription dekhein. Na mile to clinic ko visit date batayein.",
        ],
        [
          'guide',
          "Consultation se pehle purani reports taiyar kaise karein?",
          "How can patients organise old reports before a consultation?",
          "Reports ko tareekh ke hisaab se rakhein aur sabse nayi report upar rakhein. Family ke doosre member ki files alag karein. Phone par files khul rahi hain ya nahi, ghar se check kar lein.",
        ],
      ],
    },
  ],
};
