import Image from "next/image";

export default function BlogBanner() {
  return (
    <section>
      <div className="blog_details_banner banner">
        <div className="bg">
          <Image
            src="/images/others/blog-banner.jpg"
            width={1280}
            height={600}
            alt="blog-banner"
          />
          <div className="banner-wrapper">
            <div className="container">
              <div className="heading">
                <p>11 August 2026</p>
                <h1>How to Choose the Right Parts for Your Heavy Equipment</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
