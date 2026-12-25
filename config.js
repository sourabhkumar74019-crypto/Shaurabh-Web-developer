/* =====================================================
   EDIT THIS FILE ONLY (config.js). Nothing else needs touching.
   Empty ("") fields hide themselves automatically.
   ===================================================== */
const CONFIG = {
  name: "Shaurabh Kumar",
  phone: "+91 83768 91847",
  whatsapp: "918376891847",       // country code + number, no + or spaces
  email: "sourabhkumar74019@gmail.com",
  upi: "sourabh725890@ybl",        // your UPI ID
  upiName: "SHAURABH KUMAR",      // name shown in the UPI app
  paylink: "",                    // PayPal.me / Wise link for international clients
  instagram: "https://www.instagram.com/shaurabh6833",
  x: "https://x.com/BAZYOUTUBER1",
  linkedin: "https://www.linkedin.com/in/shaurabh-k-66411a273",
  aiAssistant: {
    enabled: true,
    botName: "Shaurabh's AI Assistant",
    greeting: "Hi! I can help you pick the right website or automation plan, explore live demos, or connect you with Shaurabh on WhatsApp.",
    endpoint: "/api/chat"
  },
  /* ---------- PLANS: change a price, feature or commission here and it updates everywhere on the site ---------- */
  plans: [
    { name:"Basic", price:"₹15,000", unit:"starting", commission:"15%", cta:"Choose Basic",
      for:"Ready-made one-page site",
      features:[
        "One-page HTML website (pick any demo above)",
        "Your name, logo, colours and photos",
        "WhatsApp enquiry button and form",
        "Mobile responsive",
        "Delivered in 2-3 days",
        "3 days of free fixes"
      ]},
    { name:"Standard", price:"₹40,000", unit:"starting", commission:"20%", pop:true, cta:"Choose Standard",
      for:"Multi-page business website",
      features:[
        "Everything in Basic",
        "HTML, CSS and JavaScript, up to 5 pages",
        "Custom layout, booking form or price calculator",
        "Google SEO and Search Console setup",
        "Domain and hosting setup",
        "Delivered in 5-7 days",
        "7 days of free edits"
      ]},
    { name:"Premium", price:"₹1,50,000", unit:"starting", commission:"25%", cta:"Choose Premium",
      for:"Website with backend and admin panel",
      features:[
        "Everything in Standard",
        "HTML, CSS, JavaScript plus a normal backend and database",
        "Admin panel to manage bookings, enquiries and content",
        "Email / WhatsApp notification on every new booking",
        "Delivered in 10-14 days",
        "30 days of free support"
      ]},
    { name:"Ultra", price:"₹3,00,000+", unit:"starting", commission:"30%", cta:"Get a quote",
      for:"Fully custom business system",
      features:[
        "Everything in Premium",
        "Advanced backend built around your exact workflow",
        "Fully custom design and features: online payments, login, dashboards, integrations",
        "Anything extra you want, scoped and agreed before we start",
        "Priority support on WhatsApp",
        "90 days of free support"
      ]}
  ],
  commissionRange: "15-30%",
  automationFrom: "₹3,000",
  /* ---------- ALL WEBSITE TYPES (project-wise) ---------- */
  websiteTypes: [
    {name:"Basic / static business site",         price:"₹15,000 - ₹40,000",      note:"Local business, 5-10 pages"},
    {name:"WordPress website",                    price:"₹25,000 - ₹80,000",      note:"Easy to edit, lead generation"},
    {name:"Shopify store",                        price:"₹30,000 - ₹1,00,000",    note:"D2C brands and online stores"},
    {name:"WooCommerce / eCommerce",              price:"₹50,000 - ₹2,00,000",    note:"Stores that need more customisation"},
    {name:"Corporate website",                    price:"₹80,000 - ₹2,50,000",    note:"Multi-page, brand-heavy, integrations"},
    {name:"Custom website (React / Node / Laravel)", price:"₹1,50,000 - ₹5,00,000", note:"Built from scratch for your needs"},
    {name:"Web app / portal / SaaS",              price:"₹3,00,000 - ₹10,00,000+", note:"Dashboards, logins, APIs"}
  ],
  /* ---------- AUTOMATION (project-wise) ---------- */
  automation: [
    {name:"Simple automation",                    price:"₹3,000 - ₹10,000",       note:"Form to Google Sheet, email or WhatsApp alerts"},
    {name:"Zapier / Make / n8n workflows",        price:"₹8,000 - ₹30,000",       note:"Connect 3-5 apps"},
    {name:"WhatsApp / Telegram bot",              price:"₹10,000 - ₹40,000",      note:"Auto replies, bookings, FAQs"},
    {name:"Web scraping / data extraction",       price:"₹5,000 - ₹25,000",       note:"Data collected into Sheets or Excel"},
    {name:"CRM / lead automation",                price:"₹15,000 - ₹60,000",      note:"Leads captured, assigned and followed up"},
    {name:"Python / custom scripts",              price:"₹5,000 - ₹40,000",       note:"Made for one specific task"},
    {name:"Invoice / reporting automation",       price:"₹10,000 - ₹35,000",      note:"Invoices and reports sent on their own"},
    {name:"AI chatbot / AI workflow",             price:"₹20,000 - ₹1,00,000+",   note:"Chatbots trained on your business"}
  ],
  /* ---------- WEBSITE + AUTOMATION COMBOS ---------- */
  combos: [
    {name:"Starter combo",  price:"₹25,000",     unit:"starting", text:"5-page website with a contact form that sends every enquiry to Google Sheet and email."},
    {name:"Business combo", price:"₹60,000",     unit:"starting", text:"WordPress website with WhatsApp lead alerts and basic SEO."},
    {name:"Premium combo",  price:"₹1,50,000+",  unit:"starting", text:"Custom website or online store with CRM and automation workflows."}
  ],
  /* ---------- ADD-ONS (billed separately) ---------- */
  addons: [
    {name:"Domain registration",     price:"₹800 - ₹2,500 / year",     note:"Registered in your name"},
    {name:"Shared hosting",          price:"₹3,000 - ₹8,000 / year",   note:"For small and medium sites"},
    {name:"SSL certificate",         price:"₹2,500 - ₹10,000 / year",  note:"Often free with hosting; setup is charged"},
    {name:"SEO setup",               price:"₹10,000 - ₹50,000",        note:"On-page SEO and Search Console"},
    {name:"Content writing",         price:"₹5,000 - ₹30,000",         note:"Or ₹500 - ₹1,500 per page"}
  ],
  /* ---------- MONTHLY CARE ---------- */
  care: [
    {name:"Basic care",    price:"₹1,000 / month", text:"Backups, security updates and small text changes."},
    {name:"Standard care", price:"₹3,000 / month", text:"Everything in Basic plus speed checks, plugin updates and monthly changes.", pop:true},
    {name:"Premium care",  price:"₹5,000 / month", text:"Everything in Standard plus priority support and ongoing improvements."}
  ],
  otherRates: [
    {name:"Hourly rate (extra work)",              price:"₹800 - ₹2,500 / hour"}
  ],
  heroWords: ["more customers", "more bookings", "more enquiries", "less manual work"],
  services: ["Hotels", "Clinics", "Salons", "Coaching Centres", "Cafes", "Gyms", "Real Estate", "E-commerce", "Business Automation", "WhatsApp Bots"],
  demos: [
    {icon:"🏥", cat:"Healthcare",  name:"DocCare Clinic",    desc:"Doctor profiles, appointment booking and services.",     url:"https://doccare-clinic.vercel.app",               img:"demo-doccare.jpg", c:"#f8dcc4"},
    {icon:"🏨", cat:"Hospitality", name:"StayHaven Hotel",   desc:"Rooms, offers, price calculator and WhatsApp booking.",  url:"https://stayhaven-hotel.vercel.app",              img:"demo-stayhaven.jpg", c:"#f4dda7"},
    {icon:"💇", cat:"Beauty",      name:"GlowUp Salon",      desc:"Services, pricing, gallery and booking.",                url:"https://glowup-salon-seven.vercel.app",           img:"demo-glowup.jpg", c:"#f6cfd0"},
    {icon:"🎓", cat:"Education",   name:"EduPrime Coaching", desc:"Courses, batches, results and enquiry form.",            url:"https://eduprime-coaching.vercel.app",            img:"demo-eduprime.jpg", c:"#d9e4c8"},
    {icon:"🏢", cat:"Real estate", name:"LuxEstate Portal",  desc:"Property listings, filters and enquiry.",                url:"https://luxestate-property-portal.vercel.app",    img:"demo-luxestate.jpg", c:"#d5dfe6"},
    {icon:"☕", cat:"Food",        name:"Bake & Brew Cafe",  desc:"Menu, specials and table reservations.",                 url:"https://bake-and-brew-cafe.vercel.app",           img:"demo-bakebrew.jpg", c:"#ead5c1"},
    {icon:"💪", cat:"Fitness",     name:"FitPulse Gym",      desc:"Plans, trainers, class timings and joining form.",       url:"https://fitpulse-gym-fitness-portal.vercel.app",  img:"demo-fitpulse.jpg", c:"#f1d3b8"}
  ]
};
