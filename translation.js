const translations = {
    gr: {
        HeaderTitle: "Το Αχρηστο Καταστημα",
        Company: "Εταιρεία",
        CompanyH: "Η Εταιρεία του Άχρηστου Καταστήματος",
        Company2: "Η Εταιρεία μας",
        Home: "Αρχική",
        Items: "Προϊόντα",
        ItemsH: "Άχρηστα Προϊόντα",
        Popular: "Τα πιο δημοφιλή αντικείμενα",
        Price: "Τιμή",
        Search: "Αναζήτηση άχρηστων αντικειμένων...",
        Copyright: "© 2026 Το Άχρηστο Κατάστημα από Ε. Καρβούνη, Κ. Πιλατέρης, Φ. Ταραμοπούλου, Χ. Τοκαμάνη",
        About1: "Το Άχρηστο Κατάστημα είναι το πιο πρωτότυπο online κατάστημα που προσφέρει μοναδικά, αστεία και απολύτως… άχρηστα προϊόντα που όμως εγγυημένα θα σου φτιάξουν τη διάθεση!",
        About2: "Στόχος μας είναι να συνδυάζουμε το χιούμορ με την τεχνολογία, δημιουργώντας μια διασκεδαστική εμπειρία χρήστη.",
        About3: "Η ομάδα μας αποτελείται από δημιουργικούς και παθιασμένους προγραμματιστές που αγαπούν το design, το web development και τις έξυπνες ιδέες.",
        About4: "Δουλεύουμε με όρεξη και φαντασία για να φέρουμε κάτι διαφορετικό στον κόσμο του διαδικτύου!",
	RolesTitle: "Η Ομάδα και οι Ρόλοι μας",
        Member1: "Ε. Καρβούνη: Backend API",
        Member2: "Κ. Πιλατέρης: Database Management",
        Member3: "Φ. Ταραμοπούλου: UI/UX Design & Frontend Development",
        Member4: "Χ. Τοκαμάνη: Integration & Dynamic Elements",
        Contact: "Επικοινωνία",
        Email: "Η Ομάδα του Άχρηστου Καταστήματος",
        Why: "Γιατί;",
        Price: "Τιμή"
    },
    en: {
        HeaderTitle: "The Useless Store",
        Company: "Company",
        CompanyH: "The Shopi-Why Company",
        Company2: "Our Company",
        Home: "Home",
        Items: "Items",
        ItemsH: "Useless Items",
        Popular: "Most popular items",
        Price: "Price",
        Search: "Search useless items...",
        Copyright: "© 2026 Shopi-Why by E. Karvouni, K. Pilateris, F. Taramopoulou, C. Tokamani",
        About1: "Shopi-Why is a unique online shop offering strange, funny and completely useless products that are guaranteed to make you smile!",
        About2: "Our goal is to combine humor with technology and create an enjoyable user experience.",
        About3: "Our team consists of creative and passionate developers who love design, web development, and innovative ideas.",
        About4: "We work with enthusiasm to bring something fresh and different to the web!",
	RolesTitle: "Our Team and Roles",
        Member1: "E. Karvouni: Backend API ",
        Member2: "K. Pilateris: Database Management",
        Member3: "F. Taramopoulou: UI/UX Design & Frontend Development",
        Member4: "C. Tokamani: Integration & Dynamic Elements",
        Contact: "Contact",
        Email: "The Shopi-Why Team",
        Why: "Why?",
        Price: "Price"
        
    }
};

function getLangFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get("lang") || "gr"; 
}

