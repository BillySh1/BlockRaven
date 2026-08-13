import AddressSearch from "@/components/home-page/address-search";
import RadarBackground from "@/components/home-page/radar-background";

export default function Home() {
  return (
    <main className="home">
      <RadarBackground />

      <div aria-hidden="true" className="home__vignette" />

      <section className="home__content">
        <div className="text home__brand">
          <span aria-hidden="true" className="home__mark" />
          Block Raven
        </div>

        <h1 className="title">Know the address before you trust it.</h1>

        <p className="subTitle home__subTitle">
          Address intelligence, identities, and risk signals in one profile.
        </p>

        <div className="home__search">
          <AddressSearch />
        </div>
      </section>
    </main>
  );
}
