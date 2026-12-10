import GroupExperienceGallery from "./GroupExperienceGallery";

export default function GroupExperienceSection() {
  return (
    <section className="services-group-experience" aria-labelledby="services-group-experience-title">
      <div className="services-group-experience__copy">
        <p>Celebrate together</p>
        <h2 id="services-group-experience-title">An elegant experience, <em>made for your group.</em></h2>
        <div className="services-group-experience__text">
          <p>At <strong>Menlona Nail Design</strong>, we are delighted to accommodate group reservations for corporate events, birthday celebrations, bridal parties, and other special occasions. For your added comfort and convenience, we are also pleased to offer in-home nail services.</p>
          <p>We kindly invite you to contact us in advance to arrange your preferred date and time, allowing us to thoughtfully prepare an elegant, relaxing, and memorable experience for you and your esteemed guests.</p>
        </div>
        <a href="/contact">
          Plan your group experience
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M14 7l5 5-5 5" /></svg>
        </a>
      </div>

      <GroupExperienceGallery />
    </section>
  );
}
