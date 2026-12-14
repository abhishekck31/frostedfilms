import ServiceLayout from "@/components/layout/ServiceLayout";
import { Metadata } from "next";
import Link from "next/link";

import { withSocial } from "@/lib/seo";
export const metadata: Metadata = withSocial({
  title: "Shop Window Graphics in Bangalore | Glass Branding, Shopfront Stickers & Window Vinyl",
  description: "Shop window graphics and glass branding in Bangalore: printed window vinyl, one-way vision, frosted logos, opening hours and sale graphics for shops, showrooms, salons and clinics. From ₹135/sq.ft.",
  alternates: { canonical: "/shop-window-graphics-bengaluru" },
});

export default function ShopWindowGraphicsPage() {
  const faqs = [
    {
      question: "What are shop window graphics?",
      answer: "They are printed or cut vinyl graphics applied to shop glass: logos, product images, offers, opening hours, contact details and decorative designs. They turn your glass into advertising that works 24 hours a day.",
    },
    {
      question: "How much do shop window graphics cost in Bangalore?",
      answer: "Printed window graphics start at ₹135 per sq.ft installed, including printing and fitting. One-way vision graphics start at ₹130 per sq.ft and simple cut-vinyl text and logos are priced by design. We give a written quote after seeing your glass and artwork.",
    },
    {
      question: "Can customers inside still see out through the graphics?",
      answer: "With one-way vision (perforated) film, yes. The print is visible from outside, and people inside can see out through tiny holes. It is ideal when you want to cover a full window without blocking the view.",
    },
    {
      question: "Do you design the graphics?",
      answer: "Yes. Our in-house designer can create artwork from your logo, product photos and offer details, or we can print your agency's files.",
    },
    {
      question: "How long do window graphics last?",
      answer: "Inside-mounted graphics last several years. Outside-mounted or sale graphics can be made with removable vinyl so you can change them every season without leaving glue on the glass.",
    },
    {
      question: "Can you install at night so we don't close the shop?",
      answer: "Yes. We regularly install before opening or after closing hours.",
    },
  ];

  return (
    <ServiceLayout
      title="Shop Window Graphics & Glass Branding in Bengaluru"
      description="Printed window vinyl, one-way vision, frosted logos and seasonal sale graphics for shops, showrooms, salons, clinics and restaurants."
      price="135"
      slug="shop-window-graphics-bengaluru"
      imagePath="/work/printed-shop-window-graphics-hbr-layout-bengaluru.jpg"
      imageAlt="Full-colour printed window graphics on a bridal makeup studio shopfront in HBR Layout, Bengaluru"
      faqs={faqs}
      content={
        <>
          <p>
            Your shop window is the cheapest advertising space you own. On a busy Bengaluru road, thousands of people walk or drive past it every day. <strong>Shop window graphics</strong> turn plain glass into a sign that tells people who you are, what you sell and why they should walk in, while you control how much of the inside they can see.
          </p>

          <h2>Types of Shopfront Glass Graphics</h2>
          <table>
            <thead>
              <tr><th>Type</th><th>Best for</th><th>From</th></tr>
            </thead>
            <tbody>
              <tr><td>Full-colour printed vinyl</td><td>Product images, offers, brand walls</td><td>₹135/sq.ft</td></tr>
              <tr><td><Link href="/one-way-vision-film-bengaluru">One-way vision</Link></td><td>Covering full windows while still seeing out</td><td>₹130/sq.ft</td></tr>
              <tr><td><Link href="/frosted-glass-printing-bengaluru">Printed frosted film</Link></td><td>Clinics, salons and offices needing privacy plus branding</td><td>₹135/sq.ft</td></tr>
              <tr><td><Link href="/frosted-glass-sticker-bengaluru">Frosted logo stickers</Link></td><td>Elegant logos and names on glass doors</td><td>₹100/sq.ft</td></tr>
              <tr><td>Cut vinyl text</td><td>Opening hours, phone numbers, services list</td><td>By design</td></tr>
              <tr><td><Link href="/radium-sticker-printing-bengaluru">Radium / reflective vinyl</Link></td><td>Visibility at night</td><td>By design</td></tr>
            </tbody>
          </table>

          <h2>What to Put on Your Shop Window</h2>
          <ul>
            <li><strong>Your name and logo</strong>, large enough to read from across the road</li>
            <li><strong>What you sell</strong> in three to five words. Passers-by decide in seconds.</li>
            <li><strong>Opening hours and phone number</strong> at eye level near the door</li>
            <li><strong>Payment and delivery logos</strong> such as UPI, Swiggy and Zomato for food businesses</li>
            <li><strong>Seasonal offers</strong> for Diwali, Ugadi, Christmas and end-of-season sales, on removable vinyl</li>
            <li><strong>Safety markings</strong> on glass doors. See <Link href="/glass-manifestation-film-bengaluru">glass manifestation</Link>.</li>
          </ul>

          <h2>Businesses We Work With</h2>
          <p>
            Retail shops, mobile and electronics stores, boutiques, salons and spas, clinics and diagnostic labs, pharmacies, bakeries and cafés, real-estate offices, coaching centres and showrooms. Much of our shopfront work is in Kammanahalli, Kalyan Nagar, Indiranagar, Koramangala, Jayanagar, HSR Layout, Marathahalli and Whitefield.
          </p>

          <h2>From Idea to Installed in Days</h2>
          <ol>
            <li>WhatsApp photos of your shopfront and your logo.</li>
            <li>We measure, design a mock-up on your actual window photo, and send it for approval.</li>
            <li>We print in-house on quality vinyl and install, usually outside business hours.</li>
          </ol>

          <p>
            Also need signage? See <Link href="/vinyl-printing-bengaluru">vinyl printing</Link>, <Link href="/vinyl-banner-printing-bengaluru">banner printing</Link> and <Link href="/vinyl-sticker-printing-bengaluru">sticker printing</Link>. Protect your glass with <Link href="/anti-graffiti-window-film-bengaluru">anti-graffiti film</Link>. More ideas in our <Link href="/blog/shop-window-graphics-ideas">shop window graphics ideas</Link> guide.
          </p>
        </>
      }
    />
  );
}
