import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import { MenuViewer } from "@/components/menu-viewer";
import { BOOKING_URL } from "@/lib/config";
import { FOOD, SET_MENUS, DRINKS, SPIRITS, WINES, MENU_FOOTNOTE, type MenuGroup } from "@/lib/menu-text";
import { sharePreview } from "@/lib/share";

const title = "Menu | Avalon Beach Restaurant | Elvina";
const description =
  "Elvina's summer coastal Mediterranean menu in Avalon Beach: sharing plates, $69 and $89 set menus, cocktails, spritzes and an eclectic wine list.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/menu" },
  ...sharePreview({
    title,
    description,
    path: "/menu",
    image: "menu.jpg",
    alt: "Shared plates on the table at Elvina, Avalon Beach",
  }),
};

function Group({ group }: { group: MenuGroup }) {
  return (
    <div>
      <div className="menu-cat-h">
        <h3>{group.title}</h3>
      </div>
      <div className="menu-list">
        {group.items.map((item) => (
          <div className="menu-item" key={item.name}>
            <div>
              <p className="name">{item.name}</p>
              {item.note && <p className="desc">{item.note}</p>}
            </div>
            {item.price && <span className="price">{item.price}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

const JUMP = [
  { id: "food", label: "Food" },
  { id: "set-menus", label: "Set menus" },
  { id: "drinks", label: "Cocktails & drinks" },
  { id: "wine", label: "Wine list" },
  { id: "downloads", label: "PDF menus" },
];

export default function MenuPage() {
  return (
    <>
      <Nav />
      <PageHeader
        eyebrow="The Menu"
        title="Coastal Mediterranean dining in Avalon Beach."
        description="Seasonal produce, generous sharing plates and thoughtfully selected wines. Our summer menu is below, with PDFs to download at the bottom."
      />

      <section className="menu-page">
        <div className="container">
          <nav className="menu-jump" aria-label="Menu sections">
            {JUMP.map((j) => (
              <a key={j.id} href={`#${j.id}`}>{j.label}</a>
            ))}
          </nav>

          <section id="food" className="menu-block">
            <div className="menu-section-head">
              <span className="eyebrow">Summer menu</span>
              <h2>Food</h2>
            </div>
            <div className="menu-cats">
              {FOOD.map((g) => <Group key={g.title} group={g} />)}
            </div>
          </section>

          <section id="set-menus" className="menu-block">
            <div className="menu-section-head">
              <span className="eyebrow">For the table</span>
              <h2>Set menus</h2>
            </div>
            <div className="menu-cats">
              {SET_MENUS.map((m) => (
                <div key={m.name} className="set-menu">
                  <div className="menu-cat-h">
                    <h3>{m.name}</h3>
                    <span className="count">{m.price}</span>
                  </div>
                  <p className="set-menu-min">{m.min}</p>
                  {m.items.map((course, i) => (
                    <ul key={i} className="set-menu-course">
                      {course.map((dish) => <li key={dish}>{dish}</li>)}
                    </ul>
                  ))}
                  <p className="desc set-menu-dessert">{m.dessert}</p>
                </div>
              ))}
            </div>
            <div className="menu-foot-actions">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-tan">
                Book a set menu
              </a>
              <a href="/functions" className="btn btn-dark">Functions &amp; groups</a>
            </div>
          </section>

          <section id="drinks" className="menu-block">
            <div className="menu-section-head">
              <span className="eyebrow">The bar</span>
              <h2>Cocktails &amp; drinks</h2>
            </div>
            <div className="menu-cats">
              {DRINKS.map((g) => <Group key={g.title} group={g} />)}
            </div>
            <h3 className="menu-sub-h">Spirits</h3>
            <div className="menu-cats menu-cats-3">
              {SPIRITS.map((g) => <Group key={g.title} group={g} />)}
            </div>
          </section>

          <section id="wine" className="menu-block">
            <div className="menu-section-head">
              <span className="eyebrow">Glass / carafe / bottle</span>
              <h2>Wine list</h2>
            </div>
            <div className="menu-cats">
              {WINES.map((g) => <Group key={g.title} group={g} />)}
            </div>
            <p className="menu-tags">n = natural · org = organic · v = vegan</p>
          </section>

          <section id="downloads" className="menu-block">
            <div className="menu-section-head">
              <span className="eyebrow">Print or save</span>
              <h2>PDF menus</h2>
            </div>
            <MenuViewer />
          </section>

          <p className="menu-dietaries">
            Please let us know of any dietary requirements when you book. {MENU_FOOTNOTE}
          </p>

          <div className="menu-foot-actions">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-tan btn-lg"
            >
              Book a Table
            </a>
            <a href="/whats-on" className="btn btn-dark btn-lg">What&apos;s On</a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
