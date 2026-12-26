// TODO (backend baad mein add karenge): Abhi catalogue data hardcoded hai.
// Backend APIs abhi comment ki hui hain — jab backend ready ho, yahan se
// data hata kar API se lena hai:
//   // const res = await api.get('/products');
//   // const res = await api.get('/categories');
// Tab tak neeche wala hardcoded data hi website par dikhega. Price jaan-bujh
// kar nahi dikhaya gaya hai kyunki rate daily change hota hai — customer
// WhatsApp par enquiry karke us din ka rate lega.

export interface CatalogueProduct {
    id: string;
    name: string;
    tagline: string;
    image: string;
    specs: string[];
    highlight?: string;
    whatsappText: string;
}

export const WHATSAPP_NUMBER = "917777099930";

export const catalogueProducts: CatalogueProduct[] = [
    {
        id: "bopp-tape",
        name: "BOPP Tape",
        tagline: "Strong sealing tape for cartons and dispatch packing",
        image:
            "https://images.pexels.com/photos/9594430/pexels-photo-9594430.jpeg?auto=compress&cs=tinysrgb&w=1200",
        specs: [
            'Width: 2" & 3"',
            "Length: 60-300 metres",
            "Thickness: 38-55 micron",
            "Bulk orders welcome",
        ],
        whatsappText:
            "Hello D D Tec, muje BOPP tape ki enquiry karni hai. Size aur quantity main batata hu, aaj ka rate bata dijiye.",
    },
    {
        id: "stretch-film",
        name: "Stretch Film",
        tagline: "Wrapper film for pallets, furniture, doors and machinery dispatch",
        image:
            "https://images.pexels.com/photos/10834810/pexels-photo-10834810.jpeg?auto=compress&cs=tinysrgb&w=1200",
        specs: [
            'Width: 4", 6", 8", 12" & 18"',
            "Thickness: 23 & 52 micron",
            "Transparent & black",
            "Bulk orders welcome",
        ],
        whatsappText:
            "Hello D D Tec, muje stretch film ki enquiry karni hai. Size aur quantity main batata hu, aaj ka rate bata dijiye.",
    },
    {
        id: "customized-printed-tape",
        name: "Customized Printed BOPP Tape",
        tagline: "Your brand name and logo printed on every carton you send",
        image:
            "https://images.pexels.com/photos/6169182/pexels-photo-6169182.jpeg?auto=compress&cs=tinysrgb&w=1200",
        specs: [
            "Printing: single, 2 or 3 colours",
            '2" = 72 pcs/box, 3" = 48 pcs/box',
            "Roll length: 35-300 metres",
            "Lead time: 1 week+",
        ],
        highlight: "MOQ: Just 1 Box",
        whatsappText:
            "Hello D D Tec, muje customized printed BOPP tape ki enquiry karni hai (MOQ 1 box). Design aur size main bhejta hu, rate bata dijiye.",
    },
];

export function whatsappLink(product: CatalogueProduct): string {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(product.whatsappText)}`;
}
