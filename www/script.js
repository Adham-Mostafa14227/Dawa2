const NavElement = document.querySelector("nav");
const NavLinks = Array.from(document.querySelectorAll("nav .Link"));
const NavOffset = (NavElement ? NavElement.offsetHeight : 70);

const NavSections = NavLinks
    .map((Link) => {
        const Hash = Link.getAttribute("href");
        const Target = Hash && Hash.startsWith("#") ? document.querySelector(Hash) : null;
        return Target ? { Hash, Target } : null;
    })
    .filter(Boolean);

let AnimationFrameId = null;
let LockActiveUntil = 0;

function SetActiveNavLink(TargetHash) {
    NavLinks.forEach((Link) => {
        const IsActive = Link.getAttribute("href") === TargetHash;
        Link.classList.toggle("Active", IsActive);

        if (IsActive) {
            Link.setAttribute("aria-current", "page");
        } else {
            Link.removeAttribute("aria-current");
        }
    });
}

function SmoothScrollTo(TargetY, Duration = 50) {
    if (AnimationFrameId) {
        cancelAnimationFrame(AnimationFrameId);
    }

    const StartY = window.scrollY;
    const Distance = TargetY - StartY;
    const StartTime = performance.now();

    function Step(CurrentTime) {
        const Elapsed = CurrentTime - StartTime;
        const Progress = Math.min(Elapsed / Duration, 1);
        const Ease = 1 - Math.pow(1 - Progress, 3);

        window.scrollTo(0, StartY + Distance * Ease);

        if (Progress < 1) {
            AnimationFrameId = requestAnimationFrame(Step);
        } else {
            AnimationFrameId = null;
            LockActiveUntil = 0;
            SyncNavWithScroll();
        }
    }

    AnimationFrameId = requestAnimationFrame(Step);
}

function SyncNavWithScroll() {
    if (Date.now() < LockActiveUntil || NavSections.length === 0) {
        return;
    }

    const ReachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;

    if (ReachedBottom) {
        SetActiveNavLink(NavSections[NavSections.length - 1].Hash);
        return;
    }

    const ProbeY = window.scrollY + NavOffset + 120;
    let CurrentSection = NavSections[0];

    for (const Section of NavSections) {
        if (Section.Target.offsetTop <= ProbeY) {
            CurrentSection = Section;
        }
    }

    SetActiveNavLink(CurrentSection.Hash);
}

NavLinks.forEach((Link) => {
    Link.addEventListener("click", (Event) => {
        const TargetHash = Link.getAttribute("href");
        const Entry = NavSections.find((Item) => Item.Hash === TargetHash);

        if (!Entry) {
            return;
        }

        Event.preventDefault();
        SetActiveNavLink(TargetHash);
        LockActiveUntil = Date.now() + 750;

        const TargetY = Math.max(
            0,
            Entry.Target.getBoundingClientRect().top + window.scrollY - NavOffset
        );
        SmoothScrollTo(TargetY, 650);
    });
});

window.addEventListener("scroll", SyncNavWithScroll, { passive: true });
window.addEventListener("resize", SyncNavWithScroll, { passive: true });
SyncNavWithScroll();

const Pharmacies = [
    {
        Id: 1,
        Name: "صيدلية د / كيرلس حنا بدروس",
        Area: "شركة فريال، الامام علي، الحمراء الثانية، الفاتح",
        Phone: "01289980412",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 3.4,
        GoogleMapsLink: "https://maps.app.goo.gl/zS9jfbESqX8A7m7b8"
    },
    {
        Id: 2,
        Name: "صيدلية إبن سينا",
        Area: "الحمراء الاولى اسيوط قسم ثانٍ",
        Phone: "01121388832",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 4.0,
        GoogleMapsLink: "https://maps.app.goo.gl/57WmQCHe5jNfYBhH9"
    },
    {
        Id: 3,
        Name: "صيدليات كير - د/ ياسر فاروق",
        Area: "داخل محطة سكة حديد اسيوط حى غرب",
        Phone: "01140166261",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 2.0,
        GoogleMapsLink: "https://maps.app.goo.gl/TnAFbbR9YVHGbSps7"
    },
    {
        Id: 4,
        Name: "صيدلية البدوي",
        Area: " كورنيش النيل (الثورة)، الناصرية، الفاتح ",
        Phone: "0882328733",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 4.2,
        GoogleMapsLink: "https://maps.app.goo.gl/f7UyXftKoYpwF2sZ8"
    },
    {
        Id: 5,
        Name: "صيدلية.كوم",
        Area: "أمام مدرسة فيوتشر، شارع الجلاء",
        Phone: "01551563421",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 5.0,
        GoogleMapsLink: "https://maps.app.goo.gl/vtyZaVu1kHpqtRvB6"
    },
    {
        Id: 6,
        Name: "الأجزخانة الفخرية",
        Area: "أمام البنك الاهلي، شارع 23 يوليو، الحمراء الثانية",
        Phone: "01006200089",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 5.0,
        GoogleMapsLink: "https://maps.app.goo.gl/zjQ7W68ECTdg4TYK9"
    },
    {
        Id: 7,
        Name: "صيدليات مصر - المحطة",
        Area: " أسفل مستشفى الحكمة, ش المحطة, الحمراء الثانية",
        Phone: "0225476106",
        WhatsApp: "01004819110",
        Delivery: true,
        GoogleMapsRating: 3.6,
        GoogleMapsLink: "https://maps.app.goo.gl/kqtH5xsgBU1cSU6y9"
    },
    {
        Id: 8,
        Name: "صيدلية العزبي",
        Area: "برج الناحل، طريق يسري راغب، الحمراء الثانية",
        Phone: "01103903862",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 3.3,
        GoogleMapsLink: "https://maps.app.goo.gl/p8bnLMoKuWDFe9Pi8"
    },
    {
        Id: 9,
        Name: "صيدلية خليل",
        Area: " شارع الهلالي بالقرب من صالة A&Z",
        Phone: "01068085859",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 3.7,
        GoogleMapsLink: "https://maps.app.goo.gl/NETkMDTtZAru4TW68"
    },
    {
        Id: 10,
        Name: "صيدلية 19011",
        Area: "الحمراء الثانية، صيدناوي مول، أسيوط أول",
        Phone: "01000292507",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 3.9,
        GoogleMapsLink: "https://maps.app.goo.gl/XecDjekPAYCzSoUx9"
    },
    {
        Id: 11,
        Name: "صيدلية د/ داليا سعيد",
        Area: "شارع قاسم أمين، متفرع من شارع الجمهورية",
        Phone: "01273700059",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 4.5,
        GoogleMapsLink: "https://maps.app.goo.gl/iYGcWhizcNEH7pjVA"
    },
    {
        Id: 12,
        Name: "صيدلية عابدين",
        Area: "شارع الجمهورية، بجوار فودافون، الحمراء الثانية",
        Phone: "01099407408",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 4.3,
        GoogleMapsLink: "https://maps.app.goo.gl/32rpHrbY4WTspd1h8"
    },
    {
        Id: 13,
        Name: "صيدلية حياة",
        Area: "شارع الجمهورية، مول الوطنية، بجوار أورنج",
        Phone: "01554234949",
        WhatsApp: null,
        Delivery: false,
        GoogleMapsRating: 5.0,
        GoogleMapsLink: "https://maps.app.goo.gl/o5Ja7wySyLtkVzQc8"
    },
    {
        Id: 14,
        Name: "صيدلية د/ منال الريفى",
        Area: "شارع المكتبات، أبراج الزراعيين، البرج رقم 1",
        Phone: "0882080190",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 4.4,
        GoogleMapsLink: "https://maps.app.goo.gl/uJRnbVJn2qt2rNoZ6"
    },
    {
        Id: 15,
        Name: "صيدلية د/ سامح مراد",
        Area: "النميس - صلاح الدين الأيوبي، بجوار LC Waikiki",
        Phone: "01002288788",
        WhatsApp: "01002288788",
        Delivery: true,
        GoogleMapsRating: 4.5,
        GoogleMapsLink: "https://maps.app.goo.gl/TfNPqGP3tQR6GZ4g6"
    },
    {
        Id: 16,
        Name: "صيدلية خالد ابن الوليد",
        Area: "ممر أبراج المحطة، الحمراء الثانية",
        Phone: "01030656645",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 3.9,
        GoogleMapsLink: "https://maps.app.goo.gl/rSNTetwR8qpgTMqXA"
    },
    {
        Id: 17,
        Name: "صيدلية مارينا",
        Area: "شارع الجامعة القديمة",
        Phone: "01000058136",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 4.5,
        GoogleMapsLink: "https://maps.app.goo.gl/fBHefZDPWhxxo14e8"
    },
    {
        Id: 18,
        Name: "صيدلية د/ أسامة عبد البديع",
        Area: "أمام المعهد الأزهري، شارع محمود رشوان",
        Phone: "0882059891",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 5.0,
        GoogleMapsLink: "https://maps.app.goo.gl/gjpDswJmD68LsADT6"
    },
    {
        Id: 19,
        Name: "صيدلية خليل",
        Area: "شارع عمر بن الخطاب",
        Phone: "0882061366",
        WhatsApp: null,
        Delivery: true  ,
        GoogleMapsRating: 4.3,
        GoogleMapsLink: "https://maps.app.goo.gl/4zevcfy41R8g7diC6"
    },
    {
        Id: 20,
        Name: "صيدلية الإسعاف 24",
        Area: "خلف قصر الثقافة، ميدان البنوك",
        Phone: "01040131803",
        WhatsApp: null,
        Delivery: false,
        GoogleMapsRating: 4.3,
        GoogleMapsLink: "https://maps.app.goo.gl/4hU3uMEqT2t1sp2i9"
    },
    {
        Id: 21,
        Name: "صيدلية د/ أحمد صلاح",
        Area: "الحمراء الثانية، أسيوط قسم ثانٍ",
        Phone: "01127093423",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 1.5,
        GoogleMapsLink: "https://maps.app.goo.gl/GRMY1tC9AEE9sUAH8"
    },
    {
        Id: 22,
        Name: "صيدلية حسين حمدان",
        Area: "شارع جسر السلطان، الحمراء الثانية",
        Phone: "01097090414",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 5.0,
        GoogleMapsLink: "https://maps.app.goo.gl/4t8s1WbKyCDDhMJL7"
    },
    {
        Id: 23,
        Name: "صيدلية ماركو عاطف",
        Area: "تقسيم الخياط، شارع الجمهورية",
        Phone: "0882063780",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 4.4,
        GoogleMapsLink: "https://maps.app.goo.gl/z9ezEMq4AqrKyFLr7"
    },
    {
        Id: 24,
        Name: "صيدلية د/ إيهاب وهيب",
        Area: "شارع 26 يوليو، أسيوط قسم أول",
        Phone: "0882332508",
        WhatsApp: null,
        Delivery: true,
        GoogleMapsRating: 4.5,
        GoogleMapsLink: "https://maps.app.goo.gl/pkkxyVVgnPhgYgmB9"
    }
];

const PharmaciesGrid = document.getElementById("PharmaciesGrid");
const PharmaciesCount = document.getElementById("PharmaciesCount");
const PharmaciesEmpty = document.getElementById("PharmaciesEmpty");
const PharmacySearchForm = document.getElementById("PharmacySearchForm");
const PharmacySearchInput = document.getElementById("PharmacySearchInput");
const HeroFilterChips = document.querySelectorAll("#HeroFilterChips .HeroChip");

let CurrentFilter = "All";
let CurrentSearch = "";

const FilterKeywords = {
    YasriRagheb: ["يسري راغب"],
    Station: ["المحطة"],
    ElHelaly: ["الهلالي"],
    Feryal: ["فريال"]
};

function FormatWhatsAppUrl(WhatsAppNumber) {
    const CleanDigits = String(WhatsAppNumber).replace(/\D/g, "");
    const InternationalDigits = CleanDigits.startsWith("0")
        ? "2" + CleanDigits
        : CleanDigits;
    return `https://wa.me/${InternationalDigits}`;
}

function CreatePharmacyCard(Pharmacy) {
    const Card = document.createElement("article");
    Card.className = "PharmacyCard";
    Card.dataset.id = Pharmacy.Id;

    const Header = document.createElement("div");
    Header.className = "PharmacyCardHeader";

    const Title = document.createElement("h3");
    Title.className = "PharmacyName";
    Title.textContent = Pharmacy.Name;

    const DeliveryBadge = document.createElement("span");
    DeliveryBadge.className = Pharmacy.Delivery === true
        ? "PharmacyBadge DeliveryAvailable"
        : "PharmacyBadge DeliveryUnavailable";
    DeliveryBadge.textContent = Pharmacy.Delivery === true
        ? "توصيل منزلي متاح"
        : "توصيل منزلي غير متاح";

    Header.appendChild(Title);
    Header.appendChild(DeliveryBadge);

    const AreaRow = document.createElement("p");
    AreaRow.className = "PharmacyArea";

    const AreaIcon = document.createElement("i");
    AreaIcon.className = "fa-solid fa-location-dot";
    const AreaText = document.createElement("span");
    AreaText.textContent = Pharmacy.Area;

    AreaRow.appendChild(AreaIcon);
    AreaRow.appendChild(AreaText);

    const Actions = document.createElement("div");
    Actions.className = "PharmacyActions";

    if (Pharmacy.Phone) {
        const PhoneLink = document.createElement("a");
        PhoneLink.className = "PharmacyBtn PharmacyBtnPhone";
        PhoneLink.href = `tel:${Pharmacy.Phone}`;

        const PhoneIcon = document.createElement("i");
        PhoneIcon.className = "fa-solid fa-phone";
        const PhoneText = document.createElement("span");
        PhoneText.textContent = Pharmacy.Phone;

        PhoneLink.appendChild(PhoneIcon);
        PhoneLink.appendChild(PhoneText);
        Actions.appendChild(PhoneLink);
    } else {
        const NoPhone = document.createElement("span");
        NoPhone.className = "PharmacyBtn PharmacyBtnDisabled";
        NoPhone.textContent = "الهاتف غير متوفر";
        Actions.appendChild(NoPhone);
    }

    if (Pharmacy.WhatsApp) {
        const WhatsAppLink = document.createElement("a");
        WhatsAppLink.className = "PharmacyBtn PharmacyBtnWhatsApp";
        WhatsAppLink.href = FormatWhatsAppUrl(Pharmacy.WhatsApp);
        WhatsAppLink.target = "_blank";
        WhatsAppLink.rel = "noopener noreferrer";

        const WhatsAppIcon = document.createElement("i");
        WhatsAppIcon.className = "fa-brands fa-whatsapp";
        const WhatsAppText = document.createElement("span");
        WhatsAppText.textContent = "واتساب";

        WhatsAppLink.appendChild(WhatsAppIcon);
        WhatsAppLink.appendChild(WhatsAppText);
        Actions.appendChild(WhatsAppLink);
    }

    if (Pharmacy.GoogleMapsLink) {
        const MapLink = document.createElement("a");
        MapLink.className = "PharmacyBtn PharmacyBtnMap";
        MapLink.href = Pharmacy.GoogleMapsLink;
        MapLink.target = "_blank";
        MapLink.rel = "noopener noreferrer";

        const MapIcon = document.createElement("i");
        MapIcon.className = "fa-solid fa-map-location-dot";
        const MapText = document.createElement("span");
        MapText.textContent = "الخريطة";

        MapLink.appendChild(MapIcon);
        MapLink.appendChild(MapText);
        Actions.appendChild(MapLink);
    }

    Card.appendChild(Header);
    Card.appendChild(AreaRow);
    Card.appendChild(Actions);

    return Card;
}

function GetFilteredPharmacies() {
    const Query = CurrentSearch.trim().toLowerCase();

    return Pharmacies.filter((Pharmacy) => {
        const FullText = `${Pharmacy.Name} ${Pharmacy.Area}`.toLowerCase();
        const MatchesSearch = !Query || FullText.includes(Query);

        if (!MatchesSearch) {
            return false;
        }

        if (CurrentFilter === "All") {
            return true;
        }

        const Keywords = FilterKeywords[CurrentFilter] || [];
        return Keywords.some((Word) => FullText.includes(Word.toLowerCase()));
    });
}

function RenderPharmacies() {
    if (!PharmaciesGrid || !PharmaciesCount || !PharmaciesEmpty) {
        return;
    }

    const FilteredList = GetFilteredPharmacies();
    PharmaciesGrid.innerHTML = "";
    PharmaciesCount.textContent = String(FilteredList.length);

    if (FilteredList.length === 0) {
        PharmaciesEmpty.hidden = false;
        return;
    }

    PharmaciesEmpty.hidden = true;
    const Fragment = document.createDocumentFragment();

    FilteredList.forEach((Pharmacy) => {
        Fragment.appendChild(CreatePharmacyCard(Pharmacy));
    });

    PharmaciesGrid.appendChild(Fragment);
}

function SetActiveNavLink(TargetHash) {
    NavLinks.forEach((Link) => {
        const IsActive = Link.getAttribute("href") === TargetHash;
        Link.classList.toggle("Active", IsActive);
        if (IsActive) {
            Link.setAttribute("aria-current", "page");
        } else {
            Link.removeAttribute("aria-current");
        }
    });
}

NavLinks.forEach((Link) => {
    Link.addEventListener("click", () => {
        SetActiveNavLink(Link.getAttribute("href"));
    });
});

HeroFilterChips.forEach((Chip) => {
    Chip.addEventListener("click", () => {
        HeroFilterChips.forEach((Item) => Item.classList.remove("Active"));
        Chip.classList.add("Active");
        CurrentFilter = Chip.dataset.filter || "All";
        RenderPharmacies();
    });
});

if (PharmacySearchInput) {
    PharmacySearchInput.addEventListener("input", () => {
        CurrentSearch = PharmacySearchInput.value;
        RenderPharmacies();
    });
}

if (PharmacySearchForm) {
    PharmacySearchForm.addEventListener("submit", (Event) => {
        Event.preventDefault();
        CurrentSearch = PharmacySearchInput ? PharmacySearchInput.value : "";
        SetActiveNavLink("#Pharmacies");
        RenderPharmacies();

        const PharmaciesSection = document.getElementById("Pharmacies");
        if (PharmaciesSection) {
            PharmaciesSection.scrollIntoView({ behavior: "smooth" });
        }
    });
}

RenderPharmacies();