(function () {
  var B = function (en, ms) { return { en: en, ms: ms }; };

  var U = {
    EA: "https://jtksm.mohr.gov.my/sites/default/files/2023-11/Akta%20Kerja%201955%20%28Akta%20265%29.pdf",
    EA18A: "https://jtksm.mohr.gov.my/sites/default/files/2023-03/1.%20Employment%20%28Amendment%29%20Act%20A1651%20BI%20%281%29.pdf",
    TERMREG: "https://jtksm.mohr.gov.my/sites/default/files/2023-03/8.%20EMPLOYMENT%20%28TERMINATION%20%26%20LAY%20OFF%20BENEFITS%29%20REGULATIONS%201980.pdf",
    TERMFAQ: "https://jtksm.mohr.gov.my/en/frequently-asked-questions/employees-retrenchment/how-termination-benefit-payment-calculated-and",
    PERKESO: "https://perkeso.gov.my/en/184-our-services/775-registration.html",
    LHDN: "https://www.hasil.gov.my/en/employers/",
    CP22: "https://www.hasil.gov.my/en/majikan/pemberitahuan-pekerja-baharu/",
    LHDNRESP: "https://www.hasil.gov.my/en/majikan/tanggungjawab-majikan/",
    GOVBIZ: "https://www.malaysia.gov.my/en/categories/entrepreneurship/managing-a-business",
    GOVEPF: "https://www.malaysia.gov.my/en/personas/young-workers/hak-dan-manfaat-pekerja/epf-contribution-as-employees-rights",
    MIDA: "https://www.mida.gov.my/setting-up-business/statutory-contributions/",
    KWSPLIAB: "https://www.kwsp.gov.my/en/member/savings/mandatory-contribution",
    MINWAGE: "https://www.thevibes.com/articles/news/128195/minimum-wage-hike-to-rm2000-from-june-2027-to-benefit-4-million-workers",
    NST: "https://www.nst.com.my/amp/news/nation/2026/10/1551498/2027-budget-minimum-wage-raised-rm2000-june"
  };
  var S = {
    EA: ["Employment Act 1955 (JTKSM)", U.EA],
    EA18A: ["Employment (Amendment) Act 2022, section 18A (JTKSM)", U.EA18A],
    TERMREG: ["Termination and Lay-Off Benefits Regulations 1980 (JTKSM)", U.TERMREG],
    TERMFAQ: ["Termination benefits FAQ (JTKSM)", U.TERMFAQ],
    PERKESO: ["Registration (PERKESO)", U.PERKESO],
    LHDN: ["Employer responsibilities (LHDN)", U.LHDN],
    CP22: ["Notification of new employees, CP22 (LHDN)", U.CP22],
    LHDNRESP: ["Employer responsibilities, forms and deadlines (LHDN)", U.LHDNRESP],
    GOVBIZ: ["Managing a business (malaysia.gov.my)", U.GOVBIZ],
    GOVEPF: ["EPF contribution rates (malaysia.gov.my)", U.GOVEPF],
    MIDA: ["Statutory contributions (MIDA)", U.MIDA],
    KWSPLIAB: ["Payments liable for EPF contribution (KWSP)", U.KWSPLIAB],
    MINWAGE: ["Minimum wage to RM2,000 from June 2027 (The Vibes)", U.MINWAGE],
    NST: ["Budget 2027, minimum wage raised (New Straits Times)", U.NST]
  };

  var ui = {
    heroTitle: B("Hiring your first staff? Relax, we will do it together.", "Nak ambil staff pertama? Relaks, kita buat sama-sama."),
    heroSub: B("Your first hire, minus the guesswork.", "Pekerja pertama anda, tanpa meneka."),
    searchPh: B("Search, e.g. EPF or notice", "Cari, cth. KWSP atau notis"),
    whatToDo: B("What do you need to do?", "Apa yang perlu anda buat?"),
    tasks: [
      { icon: "userPlus", to: "step-1", t: B("I'm about to hire", "Saya akan mengambil pekerja"), s: B("7-step checklist, from registration to payday", "Senarai semak 7 langkah, dari pendaftaran hingga hari gaji") },
      { icon: "calendar", to: "list-hired", t: B("I've hired someone", "Saya sudah mengambil pekerja"), s: B("Pay, probation, leave and records", "Gaji, tempoh percubaan, cuti dan rekod") },
      { icon: "door", to: "list-exit", t: B("Someone is absent or leaving", "Pekerja tidak hadir atau mahu berhenti"), s: B("Unpaid leave, notice and final pay", "Cuti tanpa gaji, notis dan gaji akhir") }
    ],
    stepsLabel: B("The 7 steps", "7 langkah"),
    bubble: B("Let us start with step 1!", "Jom, kita mula dari langkah 1!"),
    startTitle: B("Start here: 7 steps", "Mula di sini: 7 langkah"),
    startSub: B("From registering to first payday. About 15 minutes.", "Dari pendaftaran hingga hari gaji pertama. Kira-kira 15 minit."),
    jump: B("Already hired? Jump to:", "Sudah mengambil pekerja? Terus ke:"),
    calcTitle: B("Free payroll calculator: Calquro", "Kalkulator payroll percuma: Calquro"),
    calcSub: B("Unpaid leave, part-month pay, leave encashment. Malaysia and Singapore.", "Cuti tanpa gaji, gaji sebahagian bulan, encashment cuti. Malaysia dan Singapura."),
    quickTitle: B("Quick answers", "Jawapan pantas"),
    quick: [
      { to: "ref-contrib", t: B("Minimum wage", "Gaji minimum") },
      { to: "why-dayone", t: B("EPF from day one", "KWSP dari hari pertama") },
      { to: "ref-work", t: B("Working hours", "Waktu bekerja") },
      { to: "ref-leave", t: B("Notice period", "Tempoh notis") }
    ],
    comingTitle: B("Coming change", "Perubahan akan datang"),
    comingText: B("The minimum wage is due to rise from RM1,700 to RM2,000 from June 2027. Details for small businesses are still being finalised.", "Gaji minimum dijangka naik daripada RM1,700 kepada RM2,000 mulai Jun 2027. Butiran untuk perniagaan kecil masih dimuktamadkan."),
    comingLink: B("See the minimum wage", "Lihat gaji minimum"),
    browse: B("Browse everything", "Semua panduan"),
    types: {
      howto: { to: "list-howto", t: B("How-to guides", "Panduan langkah"), s: B("Do one task, step by step", "Buat satu tugas, langkah demi langkah") },
      ref: { to: "list-ref", t: B("Reference", "Rujukan"), s: B("Rates, hours, leave and deadlines", "Kadar, waktu, cuti dan tarikh akhir") },
      explain: { to: "list-explain", t: B("Explanations", "Penjelasan"), s: B("Why the rules work this way", "Mengapa peraturan ini wujud") },
      template: { to: "list-template", t: B("Templates", "Templat"), s: B("Offer letter and checklist", "Surat tawaran dan senarai semak") }
    },
    backHome: B("Home", "Utama"),
    allSteps: B("All steps", "Semua langkah"),
    step: B("Step {n} of {t}", "Langkah {n} daripada {t}"),
    back: B("Back", "Kembali"),
    next: B("Next: {x}", "Seterusnya: {x}"),
    nextDone: B("What next? Manage your staff", "Seterusnya: urus pekerja anda"),
    sources: B("Sources", "Sumber"),
    checked: B("Checked on {d}.", "Disemak pada {d}."),
    copyText: B("Copy as text", "Salin sebagai teks"),
    copied: B("Copied. You can paste it into WhatsApp or a note.", "Disalin. Anda boleh tampal ke WhatsApp atau nota."),
    copyFail: B("Could not copy. Select the text and copy it by hand.", "Tidak dapat menyalin. Pilih teks dan salin sendiri."),
    report: B("Report a mistake", "Lapor kesilapan"),
    reported: B("Copied a note with this page name. Send it to the person who shared this guide, and say what looks wrong.", "Nota dengan nama halaman ini telah disalin. Hantar kepada orang yang berkongsi panduan ini dan nyatakan apa yang tidak betul."),
    notAdvice: B("General guidance, not legal advice. Every rule links to its official source.", "Panduan umum, bukan nasihat guaman. Setiap peraturan dipautkan ke sumber rasminya."),
    translationNote: B("", "Terjemahan untuk kemudahan. Jika ada perbezaan, rujuk teks rasmi undang-undang."),
    scope: B("These rules apply in full to employees earning RM4,000 or less a month, and to manual workers.", "Peraturan ini terpakai sepenuhnya kepada pekerja bergaji RM4,000 sebulan atau kurang, dan pekerja manual."),
    noResults: B("No match. Try another word.", "Tiada padanan. Cuba perkataan lain."),
    example: B("Example", "Contoh"),
    mistake: B("Common mistake", "Kesilapan biasa"),
    know: B("Good to know", "Perlu tahu"),
    soon: B("Work it out with the free Calquro calculator", "Kira dengan kalkulator percuma Calquro"),
    copyLetter: B("Copy the letter", "Salin surat"),
    copyList: B("Copy the checklist", "Salin senarai semak"),
    letterTitle: B("Your letter", "Surat anda"),
    fillIn: B("Fill in the details", "Isi butiran"),
    templateNote: B("Template only. Change it to suit your business. Not legal advice.", "Templat sahaja. Ubah mengikut perniagaan anda. Bukan nasihat guaman.")
  };

  var pages = {};

  /* ---------- Tutorial: 7 steps ---------- */
  pages["step-1"] = {
    type: "step", n: 1,
    t: B("Get your business and budget ready", "Sediakan perniagaan dan bajet anda"),
    sum: B("SSM, bank account, minimum wage and the real cost of a hire", "SSM, akaun bank, gaji minimum dan kos sebenar mengambil pekerja"),
    intro: B("Check a few basics first, so your first payday goes smoothly.", "Semak beberapa perkara asas dahulu supaya hari gaji pertama anda lancar."),
    kw: "ssm budget minimum wage cost gaji minimum bajet",
    blocks: [
      { ul: B([
        "**Register your business with SSM.** EPF, PERKESO and LHDN ask for your business registration.",
        "**Open a business bank account.** Wages are normally paid into the employee's bank account.",
        "**Know the minimum wage.** It is RM1,700 a month today. See the {{ref-contrib|minimum wage table}} for the change due in June 2027.",
        "**Budget for more than the salary.** On top of wages you pay the employer share of EPF (13%), SOCSO (1.75%) and EIS (0.2%).",
        "**Decide the hours and the weekly rest day** before you advertise. Normal hours are at most 45 a week."
      ], [
        "**Daftarkan perniagaan anda dengan SSM.** KWSP, PERKESO dan LHDN meminta nombor pendaftaran perniagaan.",
        "**Buka akaun bank perniagaan.** Gaji biasanya dibayar terus ke akaun bank pekerja.",
        "**Ketahui gaji minimum.** Hari ini ia RM1,700 sebulan. Lihat {{ref-contrib|jadual gaji minimum}} untuk perubahan pada Jun 2027.",
        "**Bajet lebih daripada gaji.** Selain gaji, anda membayar bahagian majikan bagi KWSP (13%), PERKESO (1.75%) dan SIP (0.2%).",
        "**Tentukan waktu bekerja dan hari rehat mingguan** sebelum mengiklankan jawatan. Waktu kerja biasa paling banyak 45 jam seminggu."
      ]) },
      { note: { tone: "info", t: B("Rates change", "Kadar boleh berubah"), x: B("Each page shows when it was last checked. Confirm with the official source before you pay.", "Setiap halaman menunjukkan bila ia disemak. Sahkan dengan sumber rasmi sebelum anda membayar.") } }
    ],
    src: [S.GOVBIZ, S.MIDA, S.EA, S.MINWAGE]
  };

  pages["step-2"] = {
    type: "step", n: 2,
    t: B("Register as an employer", "Daftar sebagai majikan"),
    sum: B("EPF, PERKESO and LHDN, with deadlines", "KWSP, PERKESO dan LHDN, beserta tarikh akhir"),
    intro: B("You register with three agencies. Each one has its own deadline.", "Anda mendaftar dengan tiga agensi. Setiap satu ada tarikh akhir sendiri."),
    kw: "register employer epf kwsp perkeso socso eis lhdn e number daftar majikan",
    blocks: [
      { table: { head: B(["Agency", "What you register", "Deadline"], ["Agensi", "Apa yang didaftar", "Tarikh akhir"]), rows: [
        B(["EPF (KWSP)", "Employer account", "Within 7 days of hiring your first employee"], ["KWSP", "Akaun majikan", "Dalam 7 hari selepas mengambil pekerja pertama"]),
        B(["PERKESO", "SOCSO and EIS (SIP), employer and employee", "Within 30 days of hiring"], ["PERKESO", "SOCSO dan SIP, majikan dan pekerja", "Dalam 30 hari selepas mengambil pekerja"]),
        B(["LHDN (HASiL)", "Employer number, for tax", "As soon as you hire. You need it to report new employees"], ["LHDN (HASiL)", "Nombor majikan, untuk cukai", "Sebaik sahaja mengambil pekerja. Ia diperlukan untuk melaporkan pekerja baharu"])
      ] } },
      { p: B("Register online where you can: the KWSP employer account, the PERKESO ASSIST portal and LHDN e-Daftar on MyTax.", "Daftar dalam talian jika boleh: akaun majikan KWSP, portal ASSIST PERKESO dan e-Daftar LHDN di MyTax.") },
      { note: { tone: "info", t: B("In plain words", "Dalam bahasa mudah"), x: B("**EPF (KWSP)** is the retirement savings fund. **SOCSO (PERKESO)** covers work injury and invalidity. **EIS (SIP)** gives income support if an employee loses their job. **LHDN (HASiL)** is the tax authority.", "**KWSP** ialah dana simpanan persaraan. **PERKESO (SOCSO)** melindungi kemalangan kerja dan hilang upaya. **SIP (EIS)** memberi sokongan pendapatan jika pekerja hilang kerja. **LHDN (HASiL)** ialah pihak berkuasa cukai.") } },
      { note: { tone: "info", t: B("Good to know", "Perlu tahu"), x: B("If you employ 10 or more Malaysian staff, check whether you must also register with HRD Corp.", "Jika anda mengambil 10 pekerja Malaysia atau lebih, semak sama ada anda perlu mendaftar dengan HRD Corp juga.") } },
      { p: B("Need the detail? See {{how-register|how to register as an employer}}.", "Perlukan butiran? Lihat {{how-register|cara mendaftar sebagai majikan}}.") }
    ],
    src: [S.GOVBIZ, S.PERKESO, S.LHDN]
  };

  pages["step-3"] = {
    type: "step", n: 3,
    t: B("Write the offer letter", "Tulis surat tawaran"),
    sum: B("What to put in writing, and a template you can fill in", "Apa yang perlu ditulis, dan templat yang boleh anda isi"),
    intro: B("A written offer protects you and your staff. Keep it short, but cover these points.", "Surat tawaran bertulis melindungi anda dan pekerja. Ringkaskan, tetapi liputi perkara ini."),
    kw: "offer letter contract surat tawaran kontrak",
    blocks: [
      { checks: B([
        "Job title and start date",
        "Basic salary and any allowances",
        "Working hours and the weekly rest day",
        "Probation length and how it ends",
        "Leave and notice period",
        "That you will pay EPF, SOCSO and EIS from the first day"
      ], [
        "Jawatan dan tarikh mula",
        "Gaji pokok dan sebarang elaun",
        "Waktu bekerja dan hari rehat mingguan",
        "Tempoh percubaan dan bagaimana ia tamat",
        "Cuti dan tempoh notis",
        "Bahawa anda akan mencarum KWSP, PERKESO dan SIP dari hari pertama"
      ]) },
      { note: { tone: "warn", t: B("Common mistake", "Kesilapan biasa"), x: B("Writing that EPF, SOCSO and EIS start only after probation. They start on the first day of work. A signed letter cannot change that. See {{why-nowaiver|why}}.", "Menulis bahawa KWSP, PERKESO dan SIP bermula selepas tempoh percubaan sahaja. Ia bermula pada hari pertama bekerja. Surat yang ditandatangani tidak boleh mengubahnya. Lihat {{why-nowaiver|sebabnya}}.") } },
      { cta: { to: "tpl-offer", t: B("Fill in the offer letter template", "Isi templat surat tawaran") } }
    ],
    src: [S.EA, S.GOVEPF, S.MIDA]
  };

  pages["step-4"] = {
    type: "step", n: 4,
    t: B("Register your employee", "Daftarkan pekerja anda"),
    sum: B("EPF, PERKESO and the LHDN notice, before the first payday", "KWSP, PERKESO dan notis LHDN, sebelum hari gaji pertama"),
    intro: B("Do this before the first payday.", "Lakukan ini sebelum hari gaji pertama."),
    kw: "register employee cp22 mykad epf number daftar pekerja",
    blocks: [
      { ol: B([
        "**Collect the details.** A copy of the MyKad, the bank account number, and the EPF number and income tax number if the employee has them.",
        "**Register with EPF** through your employer account. If the employee is new to EPF, the account is created when you submit the first contribution.",
        "**Register with PERKESO** within 30 days of hiring. This covers SOCSO and EIS.",
        "**Report the employee to LHDN** with e-CP22 on MyTax within 30 days of the start date, if the employee is or is likely to be taxable. Since 1 September 2024, e-CP22 is the only way to submit."
      ], [
        "**Kumpulkan butiran.** Salinan MyKad, nombor akaun bank, serta nombor KWSP dan nombor cukai pendapatan jika pekerja ada.",
        "**Daftar dengan KWSP** melalui akaun majikan anda. Jika pekerja baharu kepada KWSP, akaun dibuka apabila anda menghantar caruman pertama.",
        "**Daftar dengan PERKESO** dalam 30 hari selepas mengambil pekerja. Ini meliputi SOCSO dan SIP.",
        "**Laporkan pekerja kepada LHDN** melalui e-CP22 di MyTax dalam 30 hari dari tarikh mula, jika pekerja itu atau mungkin dikenakan cukai. Sejak 1 September 2024, e-CP22 ialah satu-satunya cara penghantaran."
      ]) },
      { note: { tone: "info", t: B("Good to know", "Perlu tahu"), x: B("CP22 is for employees who are or are likely to be chargeable to tax. If your employee earns little, check the LHDN page to see whether it applies.", "CP22 untuk pekerja yang dikenakan cukai atau mungkin dikenakan cukai. Jika gaji pekerja anda rendah, semak laman LHDN sama ada ia terpakai.") } }
    ],
    src: [S.PERKESO, S.CP22, S.LHDNRESP]
  };

  pages["step-5"] = {
    type: "step", n: 5,
    t: B("Set up probation", "Tetapkan tempoh percubaan"),
    sum: B("Length, review and what staff still get during probation", "Tempoh, penilaian dan apa yang pekerja tetap dapat semasa percubaan"),
    intro: B("Probation is a trial period. The law does not set its length. Three to six months is common.", "Tempoh percubaan ialah tempoh cubaan. Undang-undang tidak menetapkan panjangnya. Tiga hingga enam bulan adalah biasa."),
    kw: "probation percubaan pengesahan confirm",
    blocks: [
      { ul: B([
        "Write the length and the review points in the offer letter.",
        "During probation the employee still gets the minimum wage, EPF, SOCSO and EIS, a weekly rest day, public holidays and sick leave.",
        "Review before probation ends. Decide in writing: confirm, extend (only if the contract allows it), or end employment with the notice you agreed.",
        "Keep short notes of each review."
      ], [
        "Tulis tempoh dan masa penilaian dalam surat tawaran.",
        "Semasa percubaan, pekerja masih mendapat gaji minimum, KWSP, PERKESO dan SIP, hari rehat mingguan, cuti umum dan cuti sakit.",
        "Buat penilaian sebelum percubaan tamat. Putuskan secara bertulis: sahkan jawatan, lanjutkan (hanya jika kontrak membenarkan), atau tamatkan pekerjaan dengan notis yang dipersetujui.",
        "Simpan nota ringkas bagi setiap penilaian."
      ]) },
      { p: B("More in {{how-probation|how to run probation}}.", "Lebih lanjut dalam {{how-probation|cara mengendalikan tempoh percubaan}}.") }
    ],
    src: [S.EA, S.MIDA]
  };

  pages["step-6"] = {
    type: "step", n: 6,
    t: B("Pay the first salary", "Bayar gaji pertama"),
    sum: B("Before, on and after payday: pay, payslip and contributions", "Sebelum, pada dan selepas hari gaji: gaji, slip gaji dan caruman"),
    intro: B("Pay on time, give a payslip and send the contributions.", "Bayar tepat pada masa, beri slip gaji dan hantar caruman."),
    kw: "first salary pay payday payslip deduction how to pay salary gaji pertama bayar gaji potongan slip gaji",
    blocks: [
      { h: B("Before payday: what to prepare", "Sebelum hari gaji: apa yang perlu disediakan") },
      { ol: B([
        "**Work out the wages.** Basic salary plus allowances. If the employee started mid-month, pay for the days from the start date. See {{how-absence|how the part-month is worked out}}.",
        "**Work out the employee's share** of EPF, SOCSO and EIS, to deduct from the pay.",
        "**Prepare the payslip.** Show the pay period, basic salary, allowances, overtime, each deduction and the net pay."
      ], [
        "**Kira upah.** Gaji pokok campur elaun. Jika pekerja mula di pertengahan bulan, bayar untuk hari dari tarikh mula. Lihat {{how-absence|cara kiraan sebahagian bulan}}.",
        "**Kira bahagian pekerja** bagi KWSP, PERKESO dan SIP, untuk dipotong daripada gaji.",
        "**Sediakan slip gaji.** Tunjukkan tempoh gaji, gaji pokok, elaun, kerja lebih masa, setiap potongan dan gaji bersih."
      ]) },
      { note: { tone: "info", t: B("In plain words", "Dalam bahasa mudah"), x: B("**EPF (KWSP)** is the retirement savings fund. **SOCSO (PERKESO)** covers work injury and invalidity. **EIS (SIP)** gives income support if an employee loses their job. You and the employee each pay a share every month.", "**KWSP** ialah dana simpanan persaraan. **PERKESO (SOCSO)** melindungi kemalangan kerja dan hilang upaya. **SIP (EIS)** memberi sokongan pendapatan jika pekerja hilang kerja. Anda dan pekerja masing-masing membayar satu bahagian setiap bulan.") } },
      { h: B("On payday: pay your employee", "Pada hari gaji: bayar pekerja") },
      { ul: B([
        "Pay the net amount into the employee's bank account no later than the 7th day after the last day of the wage period. The wage period cannot be longer than one month.",
        "Give the employee the payslip.",
        "Overtime, rest-day and public-holiday pay can be paid by the last day of the next wage period."
      ], [
        "Bayar jumlah bersih ke akaun bank pekerja tidak lewat daripada hari ke-7 selepas hari terakhir tempoh gaji. Tempoh gaji tidak boleh melebihi satu bulan.",
        "Beri slip gaji kepada pekerja.",
        "Bayaran kerja lebih masa, hari rehat dan cuti umum boleh dibayar menjelang hari terakhir tempoh gaji berikutnya."
      ]) },
      { h: B("What you may deduct", "Apa yang boleh dipotong") },
      { p: B("Only deductions the Employment Act allows. Fines and penalty deductions are not allowed, even if the employee agrees. The employee's share of EPF, SOCSO and EIS is deducted as required by those laws.", "Hanya potongan yang dibenarkan oleh Akta Kerja. Denda dan potongan hukuman tidak dibenarkan, walaupun pekerja bersetuju. Bahagian pekerja bagi KWSP, PERKESO dan SIP dipotong seperti dikehendaki oleh undang-undang tersebut.") },
      { h: B("After payday: contributions and deadlines", "Selepas hari gaji: caruman dan tarikh akhir") },
      { p: B("Pay the contributions (employee and employer shares) to EPF, PERKESO by the 15th of the next month. See the {{ref-contrib|rates}}.", "Bayar caruman (bahagian pekerja dan majikan) kepada KWSP dan PERKESO sebelum 15hb bulan berikutnya. Lihat {{ref-contrib|kadar}}.") },
      { soon: true },
      { h: B("Example", "Contoh") },
      { p: B("Basic salary RM1,700 plus a meal allowance of RM5 for each of 26 days worked is wages of RM1,830. EPF is worked out on RM1,830: about RM238 from you (13%) and about RM201 from the employee (11%). The exact amounts come from the official tables.", "Gaji pokok RM1,700 campur elaun makan RM5 bagi setiap 26 hari bekerja ialah upah RM1,830. KWSP dikira atas RM1,830: kira-kira RM238 daripada anda (13%) dan kira-kira RM201 daripada pekerja (11%). Jumlah tepat diambil daripada jadual rasmi.") },
      { p: B("See {{why-wages|why the allowance counts}}.", "Lihat {{why-wages|mengapa elaun dikira}}.") }
    ],
    src: [S.EA, S.MIDA, S.KWSPLIAB]
  };

  pages["step-7"] = {
    type: "step", n: 7,
    t: B("Keep records and plan ahead", "Simpan rekod dan rancang ke hadapan"),
    sum: B("Attendance, leave, payslips and the dates that come back every month", "Kehadiran, cuti, slip gaji dan tarikh yang berulang setiap bulan"),
    intro: B("Good records settle most disagreements before they start.", "Rekod yang baik menyelesaikan kebanyakan pertikaian sebelum ia bermula."),
    kw: "records deadlines calendar rekod tarikh akhir",
    blocks: [
      { ul: B([
        "Keep the signed offer letter, payslips, attendance and leave records, and proof of payment for contributions.",
        "Keep tax records for 7 years.",
        "Put the monthly dates in your calendar: salary by the 7th, contributions by the 15th.",
        "Check the rates every January and when the government announces changes. The minimum wage is due to change in June 2027."
      ], [
        "Simpan surat tawaran yang ditandatangani, slip gaji, rekod kehadiran dan cuti, serta bukti pembayaran caruman.",
        "Simpan rekod cukai selama 7 tahun.",
        "Letakkan tarikh bulanan dalam kalendar anda: gaji sebelum hari ke-7, caruman sebelum 15hb.",
        "Semak kadar setiap Januari dan apabila kerajaan mengumumkan perubahan. Gaji minimum dijangka berubah pada Jun 2027."
      ]) },
      { p: B("All the dates are on one page: {{ref-deadlines|deadlines}}.", "Semua tarikh ada di satu halaman: {{ref-deadlines|tarikh akhir}}.") }
    ],
    src: [S.LHDN, S.EA]
  };

  /* ---------- How-to ---------- */
  pages["how-register"] = {
    type: "howto",
    t: B("How to register as an employer", "Cara mendaftar sebagai majikan"),
    sum: B("What to prepare and where to register", "Apa yang perlu disediakan dan di mana untuk mendaftar"),
    intro: B("Start with SSM, then register with EPF, PERKESO and LHDN.", "Mulakan dengan SSM, kemudian daftar dengan KWSP, PERKESO dan LHDN."),
    kw: "register employer ssm epf perkeso lhdn hrd corp daftar majikan",
    blocks: [
      { h: B("Before you start", "Sebelum bermula") },
      { ul: B([
        "Your SSM business registration and the owner's or director's MyKad.",
        "A business bank account."
      ], [
        "Pendaftaran perniagaan SSM dan MyKad pemilik atau pengarah.",
        "Akaun bank perniagaan."
      ]) },
      { h: B("EPF (KWSP)", "KWSP") },
      { p: B("Register as an employer within 7 days from the date you become liable to contribute, which is when you employ your first employee. SSM-registered employers can apply online.", "Daftar sebagai majikan dalam 7 hari dari tarikh anda wajib mencarum, iaitu apabila anda mengambil pekerja pertama. Majikan berdaftar SSM boleh memohon dalam talian.") },
      { h: B("PERKESO (SOCSO and EIS)", "PERKESO (SOCSO dan SIP)") },
      { p: B("Register the employer and each employee within 30 days of hiring. One registration covers both SOCSO and EIS. Use the PERKESO ASSIST portal.", "Daftarkan majikan dan setiap pekerja dalam 30 hari selepas mengambil pekerja. Satu pendaftaran meliputi SOCSO dan SIP. Gunakan portal ASSIST PERKESO.") },
      { h: B("LHDN (HASiL)", "LHDN (HASiL)") },
      { p: B("Register for an employer number through e-Daftar on MyTax. Then report each new employee who is or is likely to be taxable with e-CP22 within 30 days of the start date.", "Daftar untuk nombor majikan melalui e-Daftar di MyTax. Kemudian laporkan setiap pekerja baharu yang dikenakan atau mungkin dikenakan cukai melalui e-CP22 dalam 30 hari dari tarikh mula.") },
      { h: B("HRD Corp", "HRD Corp") },
      { p: B("Employers with at least 10 Malaysian employees may have to register. Check the HRD Corp website for the sectors covered.", "Majikan dengan sekurang-kurangnya 10 pekerja Malaysia mungkin perlu mendaftar. Semak laman web HRD Corp untuk sektor yang diliputi.") },
      { note: { tone: "info", t: B("Good to know", "Perlu tahu"), x: B("The same duties apply whether you are a company, a sole proprietor or a partnership.", "Tugas yang sama terpakai sama ada anda syarikat, pemilik tunggal atau perkongsian.") } }
    ],
    src: [S.GOVBIZ, S.PERKESO, S.LHDN, S.CP22]
  };

  pages["how-probation"] = {
    type: "howto",
    t: B("How to run probation", "Cara mengendalikan tempoh percubaan"),
    sum: B("Set terms, review fairly and confirm in writing", "Tetapkan terma, nilai dengan adil dan sahkan secara bertulis"),
    intro: B("Probation is part of employment, not a gap before it.", "Tempoh percubaan ialah sebahagian daripada pekerjaan, bukan jurang sebelumnya."),
    kw: "probation percubaan confirm extend notice",
    blocks: [
      { h: B("Before it starts", "Sebelum bermula") },
      { ul: B([
        "Write the length, the review criteria and the notice in the offer letter. Three to six months is common, and the law sets no fixed length.",
        "Tell the employee how they will be assessed, for example attendance, conduct and quality of work."
      ], [
        "Tulis tempoh, kriteria penilaian dan notis dalam surat tawaran. Tiga hingga enam bulan adalah biasa, dan undang-undang tidak menetapkan tempoh tetap.",
        "Beritahu pekerja bagaimana mereka akan dinilai, contohnya kehadiran, tingkah laku dan mutu kerja."
      ]) },
      { h: B("During probation", "Semasa percubaan") },
      { ul: B([
        "The employee has the same legal rights as other staff: minimum wage, EPF, SOCSO and EIS from day one, a rest day, public holidays and sick leave.",
        "Give feedback early. Do not wait for the last week.",
        "Annual leave builds up from the first day. You can agree when it is taken."
      ], [
        "Pekerja mempunyai hak undang-undang yang sama seperti pekerja lain: gaji minimum, KWSP, PERKESO dan SIP dari hari pertama, hari rehat, cuti umum dan cuti sakit.",
        "Beri maklum balas awal. Jangan tunggu minggu terakhir.",
        "Cuti tahunan terkumpul sejak hari pertama. Anda boleh bersetuju bila ia diambil."
      ]) },
      { h: B("At the end", "Di penghujung") },
      { ul: B([
        "Decide before the date and tell the employee in writing: confirmed, extended, or employment ends.",
        "Extend only if the contract allows it, and say for how long.",
        "If the contract does not state a notice period, the Act's default applies: 4 weeks if the employee has worked for you for less than 2 years."
      ], [
        "Putuskan sebelum tarikh itu dan maklumkan pekerja secara bertulis: disahkan, dilanjutkan, atau pekerjaan tamat.",
        "Lanjutkan hanya jika kontrak membenarkan, dan nyatakan untuk berapa lama.",
        "Jika kontrak tidak menyatakan tempoh notis, lalai dalam Akta terpakai: 4 minggu jika pekerja bekerja dengan anda kurang daripada 2 tahun."
      ]) }
    ],
    src: [S.EA, S.MIDA]
  };

  pages["how-absence"] = {
    type: "howto",
    t: B("How to handle absence and unpaid leave", "Cara mengendalikan ketidakhadiran dan cuti tanpa gaji"),
    sum: B("The part-month formula, with an example", "Formula sebahagian bulan, dengan contoh"),
    intro: B("If an employee is absent without approved leave, you pay only for the days worked. You cannot fine them.", "Jika pekerja tidak hadir tanpa cuti yang diluluskan, anda hanya membayar untuk hari bekerja. Anda tidak boleh mendenda mereka."),
    kw: "absent unpaid leave no pay prorate part month new hire leaver tidak hadir cuti tanpa gaji prorate",
    blocks: [
      { ol: B([
        "**Check the kind of absence.** Approved annual leave, public holidays and sick leave with a certificate from a registered doctor are paid. Absence without approved leave is unpaid.",
        "**Use the Act's formula** for an incomplete month: monthly wages × days eligible in the wage period ÷ days in the wage period. It covers staff who start late, leave early or take unpaid leave.",
        "**Pay the result** and show it on the payslip.",
        "**Pay the meal allowance only for days attended**, if that is what you agreed.",
        "**Work out contributions** on the wages actually due for the month."
      ], [
        "**Semak jenis ketidakhadiran.** Cuti tahunan yang diluluskan, cuti umum dan cuti sakit dengan sijil doktor berdaftar dibayar. Ketidakhadiran tanpa cuti yang diluluskan tidak dibayar.",
        "**Guna formula Akta** untuk bulan tidak lengkap: gaji bulanan × bilangan hari layak dalam tempoh gaji ÷ bilangan hari dalam tempoh gaji. Ia meliputi pekerja yang mula lewat, berhenti awal atau mengambil cuti tanpa gaji.",
        "**Bayar hasilnya** dan tunjukkan pada slip gaji.",
        "**Bayar elaun makan hanya untuk hari hadir**, jika itu yang dipersetujui.",
        "**Kira caruman** atas upah yang sebenarnya kena dibayar bagi bulan itu."
      ]) },
      { h: B("Example", "Contoh") },
      { p: B("Basic salary RM1,700. A 31-day month. One unpaid day. Pay = RM1,700 × 30 ÷ 31 = **RM1,645.16**. The deduction is RM54.84.", "Gaji pokok RM1,700. Bulan 31 hari. Satu hari tanpa gaji. Gaji = RM1,700 × 30 ÷ 31 = **RM1,645.16**. Potongannya RM54.84.") },
      { note: { tone: "info", t: B("Good to know", "Perlu tahu"), x: B("The Act does not define which days count as days eligible. Counting calendar days is common. Say which method you use in the offer letter, so everyone knows in advance.", "Akta tidak mentakrifkan hari yang dikira sebagai hari layak. Mengira hari kalendar adalah biasa. Nyatakan kaedah yang anda guna dalam surat tawaran supaya semua orang tahu terlebih dahulu.") } },
      { soon: true }
    ],
    src: [S.EA18A, S.EA]
  };

  pages["how-leave"] = {
    type: "howto",
    t: B("How to manage leave", "Cara mengurus cuti"),
    sum: B("Rest day, public holidays, annual leave and sick leave", "Hari rehat, cuti umum, cuti tahunan dan cuti sakit"),
    intro: B("Know what you must give, and keep a simple record.", "Ketahui apa yang wajib anda beri, dan simpan rekod yang mudah."),
    kw: "leave annual sick public holiday rest day cuti tahunan cuti sakit cuti umum",
    blocks: [
      { ul: B([
        "**Rest day:** one whole day each week, set by you.",
        "**Public holidays:** 11 paid days a year, including National Day, Workers' Day and Malaysia Day.",
        "**Annual leave:** 8 days a year for under 2 years of service, 12 for 2 to under 5 years, 16 for 5 years or more. In the first year it builds up month by month.",
        "**Sick leave:** 14 days a year for under 2 years of service, with a certificate from a registered doctor. Hospitalisation leave is a separate 60 days."
      ], [
        "**Hari rehat:** satu hari penuh setiap minggu, ditetapkan oleh anda.",
        "**Cuti umum:** 11 hari bergaji setahun, termasuk Hari Kebangsaan, Hari Pekerja dan Hari Malaysia.",
        "**Cuti tahunan:** 8 hari setahun bagi kurang 2 tahun berkhidmat, 12 hari bagi 2 hingga kurang 5 tahun, 16 hari bagi 5 tahun atau lebih. Pada tahun pertama ia terkumpul bulan demi bulan.",
        "**Cuti sakit:** 14 hari setahun bagi kurang 2 tahun berkhidmat, dengan sijil doktor berdaftar. Cuti hospitalisasi ialah 60 hari berasingan."
      ]) },
      { h: B("In practice", "Dalam amalan") },
      { ul: B([
        "Ask staff to request annual leave in advance. You decide the dates, but you cannot refuse it altogether.",
        "Keep a simple leave record: name, dates, type of leave and who approved it.",
        "If an employee leaves, pay for annual leave that built up but was not taken, in proportion to the months worked."
      ], [
        "Minta pekerja memohon cuti tahunan lebih awal. Anda menentukan tarikh, tetapi anda tidak boleh menolaknya sepenuhnya.",
        "Simpan rekod cuti yang mudah: nama, tarikh, jenis cuti dan siapa yang meluluskan.",
        "Jika pekerja berhenti, bayar cuti tahunan yang terkumpul tetapi tidak diambil, mengikut kadar bulan yang diusahakan."
      ]) },
      { p: B("Full tables: {{ref-leave|leave and notice}}.", "Jadual penuh: {{ref-leave|cuti dan notis}}.") },
      { soon: true }
    ],
    src: [S.EA, S.MIDA]
  };

  pages["how-end"] = {
    type: "howto",
    t: B("How to end employment", "Cara menamatkan pekerjaan"),
    sum: B("Resignation, dismissal, notice, final pay and records", "Perletakan jawatan, pemberhentian, notis, gaji akhir dan rekod"),
    intro: B("Follow the notice in the contract, pay what is due on time and keep records.", "Ikut notis dalam kontrak, bayar yang kena dibayar tepat pada masa dan simpan rekod."),
    kw: "resign terminate dismiss notice final pay termination benefits berhenti notis gaji akhir",
    blocks: [
      { h: B("Resignation", "Perletakan jawatan") },
      { ul: B([
        "The employee gives written notice as the contract says. If the contract has no notice term, the Act sets 4 weeks for under 2 years of service, 6 weeks for 2 to under 5 years, and 8 weeks for 5 years or more.",
        "Either side can pay wages in place of notice."
      ], [
        "Pekerja memberi notis bertulis seperti dalam kontrak. Jika kontrak tiada terma notis, Akta menetapkan 4 minggu bagi kurang 2 tahun berkhidmat, 6 minggu bagi 2 hingga kurang 5 tahun, dan 8 minggu bagi 5 tahun atau lebih.",
        "Mana-mana pihak boleh membayar upah sebagai ganti notis."
      ]) },
      { h: B("Dismissal for misconduct", "Pemberhentian kerana salah laku") },
      { p: B("Hold a due inquiry first. Do not suspend without wages for longer than 2 weeks.", "Adakan siasatan sewajarnya dahulu. Jangan gantung tanpa gaji lebih daripada 2 minggu.") },
      { h: B("Ending employment for other reasons", "Menamatkan pekerjaan atas sebab lain") },
      { p: B("For example, if you must cut jobs. Give the notice due. An employee with at least 12 months of continuous service may be entitled to termination benefits: 10 days' wages per year of service (under 2 years), 15 days (2 to under 5 years) or 20 days (5 years or more). Pay it within 7 days of the last day and give a written calculation. It is not payable for dismissal for misconduct after an inquiry, or for voluntary resignation.", "Contohnya, jika anda terpaksa mengurangkan pekerja. Beri notis yang sepatutnya. Pekerja dengan sekurang-kurangnya 12 bulan perkhidmatan berterusan mungkin berhak mendapat faedah penamatan: upah 10 hari bagi setiap tahun berkhidmat (kurang 2 tahun), 15 hari (2 hingga kurang 5 tahun) atau 20 hari (5 tahun atau lebih). Bayar dalam 7 hari dari hari terakhir dan beri pengiraan bertulis. Ia tidak dibayar untuk pemberhentian kerana salah laku selepas siasatan, atau perletakan jawatan secara sukarela.") },
      { h: B("Final pay and records", "Gaji akhir dan rekod") },
      { ul: B([
        "Pay the wages due by the last day of work, and the month's contributions by the 15th of the next month.",
        "For a taxable employee, you may have to notify LHDN with CP22A at least 30 days before the last day. Check the LHDN page or ask your accountant.",
        "Keep the records, including the notice and the final payslip."
      ], [
        "Bayar upah yang kena dibayar menjelang hari terakhir bekerja, dan caruman bulan itu sebelum 15hb bulan berikutnya.",
        "Bagi pekerja yang dikenakan cukai, anda mungkin perlu memaklumkan LHDN melalui CP22A sekurang-kurangnya 30 hari sebelum hari terakhir. Semak laman LHDN atau tanya akauntan anda.",
        "Simpan rekod, termasuk notis dan slip gaji akhir."
      ]) },
      { note: { tone: "warn", t: B("Take advice for difficult cases", "Dapatkan nasihat untuk kes sukar"), x: B("This page is a short guide. For a dispute, a dismissal you are unsure about or a retrenchment, ask JTKSM or a lawyer.", "Halaman ini panduan ringkas. Untuk pertikaian, pemberhentian yang anda tidak pasti atau pengurangan pekerja, tanya JTKSM atau peguam.") } }
    ],
    src: [S.EA, S.TERMREG, S.TERMFAQ, S.LHDNRESP]
  };

  /* ---------- Reference ---------- */
  pages["ref-contrib"] = {
    type: "ref",
    t: B("Statutory contributions and minimum wage", "Caruman berkanun dan gaji minimum"),
    sum: B("EPF, SOCSO, EIS rates and the minimum wage", "Kadar KWSP, PERKESO, SIP dan gaji minimum"),
    intro: B("Standard rates for Malaysian citizens and permanent residents under 60.", "Kadar standard bagi warganegara Malaysia dan penduduk tetap di bawah umur 60 tahun."),
    kw: "epf socso eis rates minimum wage contribution kwsp perkeso sip kadar gaji minimum caruman",
    blocks: [
      { table: { head: B(["Scheme", "Employer", "Employee"], ["Skim", "Majikan", "Pekerja"]), rows: [
        B(["EPF (KWSP)", "13% if wages are RM5,000 or less, 12% above", "11%"], ["KWSP", "13% jika upah RM5,000 atau kurang, 12% jika lebih", "11%"]),
        B(["SOCSO (PERKESO)", "1.75%", "0.5%"], ["PERKESO", "1.75%", "0.5%"]),
        B(["EIS (SIP)", "0.2%", "0.2%"], ["SIP", "0.2%", "0.2%"])
      ] } },
      { ul: B([
        "EPF is taken from the Third Schedule wage bands, and the total is rounded up to the next ringgit.",
        "SOCSO and EIS follow PERKESO contribution tables, with a wage ceiling of RM6,000.",
        "Contributions are due by the 15th of the next month.",
        "Other ages and foreign workers follow different rules. Check the official tables."
      ], [
        "KWSP diambil daripada jalur upah Jadual Ketiga, dan jumlahnya dibundarkan ke ringgit seterusnya.",
        "SOCSO dan SIP mengikut jadual caruman PERKESO, dengan siling upah RM6,000.",
        "Caruman perlu dibayar sebelum 15hb bulan berikutnya.",
        "Umur lain dan pekerja asing mengikut peraturan berbeza. Semak jadual rasmi."
      ]) },
      { h: B("Minimum wage", "Gaji minimum") },
      { table: { head: B(["From", "Monthly minimum"], ["Mulai", "Minimum bulanan"]), rows: [
        B(["1 February 2025 (1 August 2025 for employers with fewer than 5 staff)", "RM1,700"], ["1 Februari 2025 (1 Ogos 2025 bagi majikan kurang 5 pekerja)", "RM1,700"]),
        B(["June 2027 (announced)", "RM2,000"], ["Jun 2027 (diumumkan)", "RM2,000"])
      ] } },
      { note: { tone: "warn", t: B("Coming change", "Perubahan akan datang"), x: B("The RM2,000 rate was announced in Budget 2027. Reports say smaller businesses will be exempted for a time, and the details are still being finalised. Confirm with the Ministry of Human Resources before June 2027.", "Kadar RM2,000 diumumkan dalam Bajet 2027. Laporan menyatakan perniagaan kecil akan dikecualikan buat sementara, dan butirannya masih dimuktamadkan. Sahkan dengan Kementerian Sumber Manusia sebelum Jun 2027.") } },
      { note: { tone: "info", t: B("Good to know", "Perlu tahu"), x: B("The minimum wage is a basic wage. Allowances such as a meal allowance do not count towards it.", "Gaji minimum ialah gaji pokok. Elaun seperti elaun makan tidak dikira terhadapnya.") } }
    ],
    src: [S.MIDA, S.GOVEPF, S.MINWAGE, S.NST]
  };

  pages["ref-work"] = {
    type: "ref",
    t: B("Working hours, rest days and overtime", "Waktu bekerja, hari rehat dan kerja lebih masa"),
    sum: B("The limits, with an example for a six-day week", "Had, dengan contoh untuk minggu enam hari"),
    intro: B("The Employment Act sets limits on hours. Check your schedule against them.", "Akta Kerja menetapkan had waktu bekerja. Semak jadual anda berdasarkan had ini."),
    kw: "hours overtime rest day public holiday six day week 45 hours waktu kerja lebih masa",
    blocks: [
      { table: { head: B(["Rule", "Limit"], ["Peraturan", "Had"]), rows: [
        B(["Normal hours a day", "8 hours"], ["Waktu biasa sehari", "8 jam"]),
        B(["Normal hours a week", "45 hours"], ["Waktu biasa seminggu", "45 jam"]),
        B(["Break", "At least 30 minutes after 5 hours of work in a row"], ["Rehat", "Sekurang-kurangnya 30 minit selepas 5 jam bekerja berterusan"]),
        B(["Spread of the working day", "No more than 10 hours"], ["Rentang hari bekerja", "Tidak lebih 10 jam"]),
        B(["Hours in a day, with overtime", "No more than 12 hours"], ["Jam sehari, termasuk lebih masa", "Tidak lebih 12 jam"]),
        B(["Rest day", "One whole day each week"], ["Hari rehat", "Satu hari penuh setiap minggu"]),
        B(["Paid public holidays", "11 a year"], ["Cuti umum bergaji", "11 setahun"])
      ] } },
      { h: B("Overtime pay", "Bayaran kerja lebih masa") },
      { table: { head: B(["When", "Rate of the hourly pay"], ["Bila", "Kadar daripada bayaran sejam"]), rows: [
        B(["Normal working day", "1.5 times"], ["Hari bekerja biasa", "1.5 kali"]),
        B(["Rest day", "2 times"], ["Hari rehat", "2 kali"]),
        B(["Public holiday", "3 times"], ["Cuti umum", "3 kali"])
      ] } },
      { h: B("Example", "Contoh") },
      { p: B("9:00 to 6:00 with a 1-hour break is 8 hours a day. Over 6 days that is 48 hours a week, so 3 hours are overtime. To stay within 45 hours, work 9:00 to 5:30 with a 1-hour break (7.5 hours × 6 days = 45).", "9:00 hingga 6:00 dengan rehat 1 jam ialah 8 jam sehari. Dalam 6 hari ia 48 jam seminggu, jadi 3 jam ialah lebih masa. Untuk kekal dalam 45 jam, bekerja 9:00 hingga 5:30 dengan rehat 1 jam (7.5 jam × 6 hari = 45).") },
      { scopeNote: true }
    ],
    src: [S.EA]
  };

  pages["ref-leave"] = {
    type: "ref",
    t: B("Leave, notice and termination benefits", "Cuti, notis dan faedah penamatan"),
    sum: B("Tables for annual leave, sick leave, notice and termination benefits", "Jadual cuti tahunan, cuti sakit, notis dan faedah penamatan"),
    intro: B("By length of service. These are legal minimums. You can give more.", "Mengikut tempoh perkhidmatan. Ini minimum undang-undang. Anda boleh memberi lebih."),
    kw: "leave annual sick notice termination benefits cuti tahunan cuti sakit notis faedah penamatan",
    blocks: [
      { table: { head: B(["Service", "Annual leave", "Sick leave", "Notice if the contract has none", "Termination benefit per year"], ["Perkhidmatan", "Cuti tahunan", "Cuti sakit", "Notis jika kontrak tiada", "Faedah penamatan setahun"]), rows: [
        B(["Under 2 years", "8 days", "14 days", "4 weeks", "10 days' wages"], ["Kurang 2 tahun", "8 hari", "14 hari", "4 minggu", "Upah 10 hari"]),
        B(["2 to under 5 years", "12 days", "18 days", "6 weeks", "15 days' wages"], ["2 hingga kurang 5 tahun", "12 hari", "18 hari", "6 minggu", "Upah 15 hari"]),
        B(["5 years or more", "16 days", "22 days", "8 weeks", "20 days' wages"], ["5 tahun atau lebih", "16 hari", "22 hari", "8 minggu", "Upah 20 hari"])
      ] } },
      { ul: B([
        "Hospitalisation leave: a further 60 days a year when a doctor certifies it.",
        "Annual leave in the first year builds up month by month.",
        "Termination benefits need at least 12 months of continuous service. They are not payable for dismissal for misconduct after an inquiry, or for voluntary resignation. Pay within 7 days of the last day, with a written calculation.",
        "Sick leave needs a certificate from a registered doctor."
      ], [
        "Cuti hospitalisasi: tambahan 60 hari setahun apabila disahkan doktor.",
        "Cuti tahunan pada tahun pertama terkumpul bulan demi bulan.",
        "Faedah penamatan memerlukan sekurang-kurangnya 12 bulan perkhidmatan berterusan. Ia tidak dibayar untuk pemberhentian kerana salah laku selepas siasatan, atau perletakan jawatan sukarela. Bayar dalam 7 hari dari hari terakhir, dengan pengiraan bertulis.",
        "Cuti sakit memerlukan sijil doktor berdaftar."
      ]) },
      { scopeNote: true }
    ],
    src: [S.EA, S.TERMREG, S.TERMFAQ]
  };

  pages["ref-deadlines"] = {
    type: "ref",
    t: B("Deadlines", "Tarikh akhir"),
    sum: B("Every date in one table", "Semua tarikh dalam satu jadual"),
    intro: B("From the first hire to the last day of work.", "Dari pengambilan pertama hingga hari terakhir bekerja."),
    kw: "deadline dates when due tarikh akhir",
    blocks: [
      { table: { head: B(["When", "What"], ["Bila", "Apa"]), rows: [
        B(["Within 7 days of your first hire", "Register as an employer with EPF"], ["Dalam 7 hari selepas pengambilan pertama", "Daftar sebagai majikan dengan KWSP"]),
        B(["Within 30 days of hiring", "Register employer and employee with PERKESO (SOCSO and EIS)"], ["Dalam 30 hari selepas mengambil pekerja", "Daftar majikan dan pekerja dengan PERKESO (SOCSO dan SIP)"]),
        B(["Within 30 days of the start date", "Report a taxable new employee to LHDN with e-CP22"], ["Dalam 30 hari dari tarikh mula", "Laporkan pekerja baharu yang dikenakan cukai kepada LHDN melalui e-CP22"]),
        B(["Before the first payday", "Register the employee with EPF"], ["Sebelum hari gaji pertama", "Daftar pekerja dengan KWSP"]),
        B(["By the 7th day after the month ends", "Pay the salary"], ["Menjelang hari ke-7 selepas bulan berakhir", "Bayar gaji"]),
        B(["By the 15th of the next month", "Pay EPF, SOCSO and EIS"], ["Menjelang 15hb bulan berikutnya", "Bayar KWSP, PERKESO dan SIP"]),
        B(["By the last day of the next wage period", "Pay overtime, rest-day and public-holiday pay"], ["Menjelang hari terakhir tempoh gaji berikutnya", "Bayar kerja lebih masa, hari rehat dan cuti umum"]),
        B(["On the last day of work, when notice is given", "Pay the wages due"], ["Pada hari terakhir bekerja, apabila notis diberi", "Bayar upah yang kena dibayar"]),
        B(["Within 7 days of the last day", "Pay termination benefits, if due"], ["Dalam 7 hari dari hari terakhir", "Bayar faedah penamatan, jika perlu"]),
        B(["At least 30 days before the last day", "Notify LHDN with CP22A for a taxable employee"], ["Sekurang-kurangnya 30 hari sebelum hari terakhir", "Maklumkan LHDN melalui CP22A bagi pekerja yang dikenakan cukai"])
      ] } }
    ],
    src: [S.GOVBIZ, S.PERKESO, S.LHDNRESP, S.EA, S.TERMREG]
  };

  /* ---------- Explanations ---------- */
  pages["why-dayone"] = {
    type: "explain",
    t: B("Why EPF, SOCSO and EIS start on day one", "Mengapa KWSP, PERKESO dan SIP bermula pada hari pertama"),
    sum: B("Probation is not a gap in employment", "Tempoh percubaan bukan jurang dalam pekerjaan"),
    intro: B("Many small employers believe contributions can wait until the employee is confirmed. They cannot.", "Ramai majikan kecil percaya caruman boleh ditangguh sehingga pekerja disahkan. Ia tidak boleh."),
    kw: "day one probation epf socso eis hari pertama percubaan",
    blocks: [
      { p: B("The law ties contributions to being an employee, not to being confirmed. A person on probation is already an employee under a contract of service. The schemes apply from the first day of employment.", "Undang-undang mengaitkan caruman dengan status sebagai pekerja, bukan dengan pengesahan jawatan. Seseorang dalam tempoh percubaan sudah menjadi pekerja di bawah kontrak perkhidmatan. Skim-skim ini terpakai dari hari pertama bekerja.") },
      { h: B("What it protects", "Apa yang dilindungi") },
      { ul: B([
        "**EPF:** the employee's retirement savings start to grow from the first month.",
        "**SOCSO:** cover for an injury or illness caused by work.",
        "**EIS:** the record of contributions that helps the employee claim support if they lose their job."
      ], [
        "**KWSP:** simpanan persaraan pekerja mula bertambah dari bulan pertama.",
        "**PERKESO:** perlindungan jika berlaku kecederaan atau penyakit akibat kerja.",
        "**SIP:** rekod caruman yang membantu pekerja menuntut sokongan jika kehilangan pekerjaan."
      ]) },
      { h: B("What it means for you", "Apa maksudnya untuk anda") },
      { p: B("If you start late, you may owe arrears and penalties, and the employee loses cover for the months in between. The cost during probation is the same as after it: it is part of the cost of the hire.", "Jika anda bermula lewat, anda mungkin berhutang tunggakan dan penalti, dan pekerja kehilangan perlindungan bagi bulan-bulan itu. Kosnya semasa percubaan sama seperti selepasnya: ia sebahagian daripada kos pengambilan pekerja.") },
      { p: B("See also {{why-nowaiver|why a written agreement cannot change this}}.", "Lihat juga {{why-nowaiver|mengapa perjanjian bertulis tidak boleh mengubah ini}}.") }
    ],
    src: [S.MIDA, S.GOVEPF, S.PERKESO]
  };

  pages["why-wages"] = {
    type: "explain",
    t: B("What counts as wages", "Apa yang dikira sebagai upah"),
    sum: B("Why a meal allowance is part of the contribution base", "Mengapa elaun makan termasuk dalam asas caruman"),
    intro: B("Contributions are worked out on wages, which is more than the basic salary.", "Caruman dikira atas upah, iaitu lebih daripada gaji pokok."),
    kw: "wages allowance meal allowance overtime base upah elaun makan",
    blocks: [
      { ul: B([
        "**EPF:** basic salary, bonuses, commissions and allowances, including a meal allowance. Overtime pay is left out.",
        "**SOCSO and EIS:** almost every kind of pay counts, and SOCSO includes overtime.",
        "**Minimum wage:** it applies to the basic wage. Allowances do not count towards it."
      ], [
        "**KWSP:** gaji pokok, bonus, komisen dan elaun, termasuk elaun makan. Bayaran lebih masa tidak termasuk.",
        "**PERKESO dan SIP:** hampir semua jenis bayaran dikira, dan PERKESO termasuk kerja lebih masa.",
        "**Gaji minimum:** ia terpakai kepada gaji pokok. Elaun tidak dikira terhadapnya."
      ]) },
      { h: B("Example", "Contoh") },
      { p: B("A basic salary of RM1,700 plus RM130 in meal allowance for the month is wages of RM1,830 for EPF. The meal allowance does not help you reach the minimum wage, but it does add to the contributions.", "Gaji pokok RM1,700 campur elaun makan RM130 sebulan ialah upah RM1,830 bagi KWSP. Elaun makan tidak membantu anda mencapai gaji minimum, tetapi ia menambah caruman.") },
      { note: { tone: "info", t: B("Good to know", "Perlu tahu"), x: B("Because a meal allowance changes with attendance, contributions are worked out each month on the wages actually due.", "Oleh kerana elaun makan berubah mengikut kehadiran, caruman dikira setiap bulan atas upah yang sebenarnya kena dibayar.") } }
    ],
    src: [S.KWSPLIAB, S.MIDA]
  };

  pages["why-payroll"] = {
    type: "explain",
    t: B("When do you need a payroll system?", "Bila anda perlu sistem payroll?"),
    sum: B("A spreadsheet is fine, until it is not", "Spreadsheet memang cukup, sehingga tidak lagi"),
    intro: B("A spreadsheet works for a small team. Here is how to tell when it stops being enough.", "Spreadsheet sesuai untuk pasukan kecil. Ini cara untuk tahu bila ia tidak lagi mencukupi."),
    kw: "payroll system software spreadsheet excel sistem payroll perisian",
    blocks: [
      { h: B("A spreadsheet is enough when", "Spreadsheet cukup apabila") },
      { ul: B([
        "You pay one or a few employees.",
        "The pay is the same every month.",
        "You can check the EPF, SOCSO and EIS amounts and meet the deadlines without rushing."
      ], [
        "Anda membayar seorang atau beberapa orang pekerja.",
        "Gaji sama setiap bulan.",
        "Anda boleh menyemak jumlah KWSP, PERKESO dan SIP dan menepati tarikh akhir tanpa tergesa-gesa."
      ]) },
      { h: B("Think about a payroll system when", "Fikirkan sistem payroll apabila") },
      { ul: B([
        "The pay changes every month, for example with overtime, unpaid leave or allowances.",
        "You miss the deadline for paying salary (the 7th) or contributions (the 15th).",
        "Payslips and contributions take more of your time than running the business.",
        "You find mistakes in the sheet after you have paid."
      ], [
        "Gaji berubah setiap bulan, contohnya dengan kerja lebih masa, cuti tanpa gaji atau elaun.",
        "Anda terlepas tarikh akhir membayar gaji (hari ke-7) atau caruman (hari ke-15).",
        "Slip gaji dan caruman mengambil lebih banyak masa daripada menjalankan perniagaan.",
        "Anda menjumpai kesilapan dalam lembaran selepas anda membayar."
      ]) },
      { h: B("What a payroll system usually does", "Apa yang biasanya dilakukan sistem payroll") },
      { ul: B([
        "Works out the pay and the deductions.",
        "Makes the payslips.",
        "Shows the contribution amounts for EPF, SOCSO and EIS.",
        "Keeps the records in one place."
      ], [
        "Mengira gaji dan potongan.",
        "Menyediakan slip gaji.",
        "Menunjukkan jumlah caruman KWSP, PERKESO dan SIP.",
        "Menyimpan rekod di satu tempat."
      ]) },
      { note: { tone: "info", t: B("Good to know", "Baik anda tahu"), x: B("A system does the sums. You are still the employer, so the deadlines and the duty to pay correctly stay with you. Check the amounts against the {{ref-contrib|rates}}.", "Sistem membuat pengiraan. Anda tetap majikan, jadi tarikh akhir dan tanggungjawab membayar dengan betul kekal pada anda. Semak jumlah dengan {{ref-contrib|kadar}}.") } },
      { soon: true }
    ],
    src: [S.EA, S.MIDA]
  };

  pages["why-nowaiver"] = {
    type: "explain",
    t: B("Why a signed agreement cannot waive the law", "Mengapa perjanjian bertandatangan tidak boleh mengetepikan undang-undang"),
    sum: B("What you can and cannot agree with your staff", "Apa yang boleh dan tidak boleh dipersetujui dengan pekerja"),
    intro: B("An employee may sign an offer that gives up a legal right. The law still applies.", "Pekerja mungkin menandatangani tawaran yang melepaskan hak undang-undang. Undang-undang tetap terpakai."),
    kw: "waive agreement contract void deduction fine perjanjian kontrak denda",
    blocks: [
      { ul: B([
        "A term in a contract of service that is less favourable than the Employment Act is void to that extent. The Act's rule takes its place.",
        "Deductions from wages must fall within what the Act allows. The parties cannot waive this.",
        "EPF, SOCSO and EIS are required by their own laws. Neither you nor the employee can opt out."
      ], [
        "Terma dalam kontrak perkhidmatan yang kurang baik daripada Akta Kerja adalah terbatal setakat itu. Peraturan Akta mengambil tempatnya.",
        "Potongan daripada upah mesti berada dalam apa yang dibenarkan oleh Akta. Pihak-pihak tidak boleh mengetepikannya.",
        "KWSP, PERKESO dan SIP diwajibkan oleh undang-undang masing-masing. Anda mahupun pekerja tidak boleh memilih keluar."
      ]) },
      { h: B("What you can agree", "Apa yang boleh dipersetujui") },
      { ul: B([
        "Terms that are better for the employee than the minimum, such as a higher salary, more leave or a meal allowance.",
        "Things the law leaves open, such as the probation length, the review criteria and the notice during probation."
      ], [
        "Terma yang lebih baik untuk pekerja daripada minimum, seperti gaji lebih tinggi, lebih banyak cuti atau elaun makan.",
        "Perkara yang dibiarkan terbuka oleh undang-undang, seperti tempoh percubaan, kriteria penilaian dan notis semasa percubaan."
      ]) },
      { note: { tone: "warn", t: B("Common mistake", "Kesilapan biasa"), x: B("An offer letter that says contributions start after probation. Even if the employee signs it, the contributions are still owed from the first day.", "Surat tawaran yang menyatakan caruman bermula selepas percubaan. Walaupun pekerja menandatanganinya, caruman tetap terhutang dari hari pertama.") } }
    ],
    src: [S.EA, S.MIDA]
  };

  /* ---------- Templates ---------- */
  pages["tpl-offer"] = {
    type: "template",
    t: B("Offer letter template", "Templat surat tawaran"),
    sum: B("Fill in the details and copy the letter", "Isi butiran dan salin surat"),
    intro: B("Fill in the details. The letter updates as you type. The defaults suit a six-day week of 45 hours.", "Isi butiran. Surat dikemas kini semasa anda menaip. Nilai lalai sesuai untuk minggu enam hari 45 jam."),
    kw: "offer letter template surat tawaran templat",
    blocks: [{ offerForm: true }],
    src: [S.EA, S.EA18A]
  };

  pages["tpl-checklist"] = {
    type: "template",
    t: B("First hire checklist", "Senarai semak pengambilan pertama"),
    sum: B("The seven steps and their deadlines", "Tujuh langkah dan tarikh akhirnya"),
    intro: B("Tick each item as you go.", "Tanda setiap perkara apabila siap."),
    kw: "checklist first hire senarai semak",
    blocks: [{ checklist: [
      { id: "c1", to: "step-1", t: B("Register the business with SSM and open a bank account", "Daftar perniagaan dengan SSM dan buka akaun bank"), d: B("Before you hire", "Sebelum mengambil pekerja") },
      { id: "c2", to: "step-2", t: B("Register as an employer: EPF, PERKESO, LHDN", "Daftar sebagai majikan: KWSP, PERKESO, LHDN"), d: B("EPF within 7 days, PERKESO within 30 days", "KWSP dalam 7 hari, PERKESO dalam 30 hari") },
      { id: "c3", to: "step-3", t: B("Give the written offer letter", "Beri surat tawaran bertulis"), d: B("Before the start date", "Sebelum tarikh mula") },
      { id: "c4", to: "step-4", t: B("Register the employee with EPF and PERKESO, and report to LHDN", "Daftar pekerja dengan KWSP dan PERKESO, dan lapor kepada LHDN"), d: B("Before the first payday, CP22 within 30 days", "Sebelum hari gaji pertama, CP22 dalam 30 hari") },
      { id: "c5", to: "step-5", t: B("Set probation terms and a review date", "Tetapkan terma percubaan dan tarikh penilaian"), d: B("Put the date in your calendar", "Letakkan tarikh dalam kalendar anda") },
      { id: "c6", to: "step-6", t: B("Pay salary, give a payslip, pay contributions", "Bayar gaji, beri slip gaji, bayar caruman"), d: B("Salary by the 7th, contributions by the 15th", "Gaji sebelum hari ke-7, caruman sebelum 15hb") },
      { id: "c7", to: "step-7", t: B("Keep records and watch for rate changes", "Simpan rekod dan awasi perubahan kadar"), d: B("Every month", "Setiap bulan") }
    ] }],
    src: [S.GOVBIZ, S.PERKESO, S.LHDN, S.EA]
  };

  var lists = {
    "list-hired": { t: B("I've hired someone", "Saya sudah mengambil pekerja"), intro: B("Pay, probation, leave and records.", "Gaji, tempoh percubaan, cuti dan rekod."), items: ["how-probation", "step-6", "how-leave", "ref-work", "ref-contrib", "ref-deadlines"], type: "task" },
    "list-exit": { t: B("Someone is absent or leaving", "Pekerja tidak hadir atau mahu berhenti"), intro: B("Unpaid leave, notice and final pay.", "Cuti tanpa gaji, notis dan gaji akhir."), items: ["how-absence", "how-end", "ref-leave", "ref-deadlines"], type: "task" },
    "list-howto": { t: ui.types.howto.t, intro: ui.types.howto.s, items: ["how-register", "how-probation", "step-6", "how-absence", "how-leave", "how-end"], type: "howto" },
    "list-ref": { t: ui.types.ref.t, intro: ui.types.ref.s, items: ["ref-contrib", "ref-work", "ref-leave", "ref-deadlines"], type: "ref" },
    "list-explain": { t: ui.types.explain.t, intro: ui.types.explain.s, items: ["why-dayone", "why-wages", "why-payroll", "why-nowaiver"], type: "explain" },
    "list-template": { t: ui.types.template.t, intro: ui.types.template.s, items: ["tpl-offer", "tpl-checklist"], type: "template" }
  };

  window.FHM = { checked: B("18 December 2026", "18 Disember 2026"), ui: ui, pages: pages, lists: lists };
})();
